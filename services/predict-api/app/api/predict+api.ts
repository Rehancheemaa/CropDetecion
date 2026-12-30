import { predictFromImage, PredictionError } from '../../lib/prediction';

const MAX_BODY_BYTES = 9 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
]);

// The endpoint is intentionally unauthenticated and returns only a screening result.
// CORS keeps the browser build of the same app working; native apps are unaffected.
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...CORS_HEADERS,
    },
  });
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(): Promise<Response> {
  return json({ service: 'crops-care-predict', status: 'ok' });
}

export async function POST(request: Request): Promise<Response> {
  try {
    const declaredLength = Number(request.headers.get('content-length') || 0);
    if (declaredLength > MAX_BODY_BYTES) {
      return json({ error: 'The photo is too large. Choose a photo smaller than 6 MB.' }, 413);
    }

    let body: { base64?: unknown; mimeType?: unknown };
    try {
      body = (await request.json()) as { base64?: unknown; mimeType?: unknown };
    } catch {
      return json({ error: 'Send a JSON body containing base64 and mimeType.' }, 400);
    }

    const base64 = typeof body.base64 === 'string' ? body.base64.trim() : '';
    const mimeType = typeof body.mimeType === 'string' ? body.mimeType.toLowerCase().trim() : '';

    if (!base64 || base64.length > MAX_BODY_BYTES) {
      return json({ error: 'The photo is missing or too large. Choose a photo smaller than 6 MB.' }, 413);
    }
    if (!ALLOWED_MIME_TYPES.has(mimeType)) {
      return json({ error: 'Use a JPEG, PNG, WebP, HEIC, or HEIF photo.' }, 415);
    }
    if (!/^[A-Za-z0-9+/]+={0,2}$/.test(base64)) {
      return json({ error: 'The photo data is not valid base64.' }, 400);
    }

    const prediction = await predictFromImage({ base64, mimeType });
    return json(prediction);
  } catch (error) {
    if (error instanceof PredictionError) {
      if (error.status === 429) {
        return json({ error: 'The screening service is busy. Please try again in a minute.' }, 429);
      }
      if (error.status === 504) {
        return json({ error: 'The screening service timed out. Please try again.' }, 504);
      }
      if (error.status === 503) {
        return json({ error: 'The screening service is temporarily unavailable.' }, 503);
      }
      return json({ error: 'The screening service is temporarily unavailable.' }, 502);
    }
    return json({ error: 'The screening service is temporarily unavailable.' }, 500);
  }
}
