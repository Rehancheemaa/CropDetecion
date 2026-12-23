// Crop disease prediction backed by the Gemini API instead of the Flask/ngrok server.
//
// The old backend returned a Keras softmax label plus a confidence. Gemini gives us a
// label, a confidence, and the visible symptoms that justify it, so the response shape
// the screens already use is preserved.

import axios from 'axios';
import { GEMINI_API_KEY, GEMINI_MODEL, GEMINI_FALLBACK_MODELS } from './config';

export interface PredictionResponse {
  predicted_class: string;
  confidence: number;
  symptoms: string;
}

export interface LeafImage {
  base64: string;
  mimeType: string;
}

// The exact label set the trained CNN used, so results stay comparable with the old
// backend and with the per-disease screens in the app.
const CLASS_NAMES = [
  'Corn___Blight',
  'Corn___Common_Rust',
  'Corn___Gray_Leaf_Spot',
  'Corn___Healthy',
  'Rice___Brown_Spot',
  'Rice___Healthy',
  'Rice___Leaf_Blast',
  'Wheat___Brown_Rust',
  'Wheat___Healthy',
  'Wheat___Yellow_Rust',
];

const PROMPT = `You are a plant pathologist examining a photograph of a crop leaf.

Classify the leaf into exactly one of these labels:
${CLASS_NAMES.join(', ')}

Reply with JSON only, no markdown fences, in this shape:
{"predicted_class": "<one of the labels above>", "confidence": <number between 0 and 100>, "symptoms": "<one or two sentences describing the visible symptoms you based the answer on>"}

Use "Unknown" as predicted_class if the image is not a rice, wheat, or corn leaf.`;

function parseJsonResponse(text: string): PredictionResponse {
  // Models occasionally wrap JSON in ```json fences despite the instruction not to.
  let cleaned = text.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();

  // Or they add a sentence around it, so fall back to the outermost JSON object.
  if (!cleaned.startsWith('{')) {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) {
      cleaned = cleaned.slice(start, end + 1);
    }
  }

  let parsed: any;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error(`Could not read the model response as JSON: ${text.slice(0, 120)}`);
  }

  const confidence = Number(parsed.confidence);

  return {
    predicted_class: String(parsed.predicted_class ?? 'Unknown'),
    confidence: Number.isFinite(confidence) ? confidence : 0,
    symptoms: String(parsed.symptoms ?? ''),
  };
}

async function requestPrediction(
  model: string,
  base64: string,
  mimeType: string,
): Promise<PredictionResponse> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  try {
    const response = await axios.post(
      url,
      {
        contents: [
          {
            parts: [{ text: PROMPT }, { inline_data: { mime_type: mimeType, data: base64 } }],
          },
        ],
        // Ask for JSON directly and keep it deterministic for repeated photos.
        generationConfig: { temperature: 0, responseMimeType: 'application/json' },
      },
      {
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GEMINI_API_KEY },
        timeout: 120000,
      },
    );

    // Newer Gemini models "think" before answering, and those thoughts arrive as parts
    // flagged thought: true. Keep only the answer, or the extra prose breaks JSON.parse.
    const parts = response.data?.candidates?.[0]?.content?.parts ?? [];
    const text = parts
      .filter((part: any) => part?.thought !== true)
      .map((part: any) => part?.text ?? '')
      .join('')
      .trim();

    if (!text) {
      const blocked = response.data?.promptFeedback?.blockReason;
      throw new Error(blocked ? `Request blocked: ${blocked}` : 'Empty response from Gemini.');
    }

    return parseJsonResponse(text);
  } catch (error: any) {
    // Surface the API's own message (invalid key, model retired, quota) and keep the HTTP
    // status so the caller can decide whether another model is worth trying.
    const apiMessage = error?.response?.data?.error?.message;
    const wrapped: any = new Error(apiMessage ?? error?.message ?? 'Gemini request failed.');
    wrapped.status = error?.response?.status;
    throw wrapped;
  }
}

export const predict = async ({ base64, mimeType }: LeafImage): Promise<PredictionResponse> => {
  if (!GEMINI_API_KEY.trim()) {
    throw new Error('No Gemini API key set. Add EXPO_PUBLIC_GEMINI_API_KEY to your local .env file.');
  }

  let lastError: any;

  for (const model of [GEMINI_MODEL, ...GEMINI_FALLBACK_MODELS]) {
    try {
      return await requestPrediction(model, base64, mimeType);
    } catch (error: any) {
      lastError = error;
      // 503 means the model is overloaded and 429 means we are rate limited. Both are worth
      // retrying against a different model; anything else (bad key, retired model) is not.
      if (error?.status === 503 || error?.status === 429) {
        continue;
      }
      throw error;
    }
  }

  throw lastError ?? new Error('Gemini request failed.');
};
