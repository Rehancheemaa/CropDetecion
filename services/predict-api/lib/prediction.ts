import catalog from '../catalog.json';

export interface LeafImage {
  base64: string;
  mimeType: string;
}

export interface PredictionResponse {
  predicted_class: string;
  confidence: number;
  symptoms: string;
  differential: string[];
}

type CatalogEntry = {
  modelLabel: string;
  name: string;
  category: string;
  symptoms: string;
};

const GUIDES = catalog as CatalogEntry[];
const CLASS_NAMES = GUIDES.map((guide) => guide.modelLabel);
const ALLOWED_LABELS = [...CLASS_NAMES, 'Unknown'];
const DEFAULT_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'];

const CATALOG_FOR_MODEL = GUIDES.map(
  (guide) =>
    `${guide.modelLabel} | ${guide.name} | ${guide.category} | Typical visible signs: ${guide.symptoms}`,
).join('\n');

const PROMPT = `You are a careful crop-disease screening assistant. You receive one photograph of a crop or plant part and must suggest the most likely entry from a fixed catalog. You cannot run a laboratory test, so never present a result as confirmed.

CATALOG (label | condition | group | typical visible signs):
${CATALOG_FOR_MODEL}

Decision rules:
1. Choose exactly one catalog label that best matches the visible evidence, or "Unknown".
2. Base the decision only on what can be seen in the leaf, fruit, stem, head, or whole plant. Do not guess a disease just from photo quality or a common regional problem.
3. Compare lookalikes deliberately. For example, rusts have raised powdery pustules; bacterial spots may look angular or water-soaked; viral curling differs from herbicide injury; nutrient deficiency and mechanical damage can mimic disease.
4. Use a Healthy label only when the visible plant part looks vigorous and consistent with the healthy reference, with no convincing disease signs. A blurry or distant photo does not prove health.
5. Use "Unknown" when the crop is outside the catalog, no crop tissue is visible, the image is too blurred or dark, or visible signs do not support a catalog entry with reasonable confidence.
6. Confidence is a calibrated certainty score for the visible evidence, not the probability that the plant truly has the disease. Use 90-100 only for unmistakable textbook signs with no close lookalike; 70-89 for characteristic signs that are clearly visible; 40-69 when features are limited or a lookalike remains plausible; 1-39 when very uncertain; 0 for Unknown. Avoid overconfidence on a single photo.
7. the symptoms field must describe only visible features that support the choice and mention important image limitations. Do not invent lesions or laboratory facts.
8. the differential field lists up to two other catalog labels that are plausible from this photo, best alternative first. Return an empty array when none is plausible.

Return JSON only with exactly these fields:
{
  "predicted_class": "one allowed label or Unknown",
  "confidence": 0,
  "symptoms": "short evidence-based explanation",
  "differential": ["up to two other catalog labels"]
}`;

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    predicted_class: { type: 'STRING', enum: ALLOWED_LABELS },
    confidence: { type: 'INTEGER', minimum: 0, maximum: 100 },
    symptoms: { type: 'STRING' },
    differential: {
      type: 'ARRAY',
      items: { type: 'STRING', enum: CLASS_NAMES },
      maxItems: 2,
    },
  },
  required: ['predicted_class', 'confidence', 'symptoms', 'differential'],
  propertyOrdering: ['predicted_class', 'confidence', 'symptoms', 'differential'],
};

export class PredictionError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = 'PredictionError';
  }
}

function parseJsonResponse(text: string): PredictionResponse {
  let cleaned = text.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  if (!cleaned.startsWith('{')) {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) cleaned = cleaned.slice(start, end + 1);
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(cleaned) as Record<string, unknown>;
  } catch {
    throw new PredictionError('The screening service returned an unreadable result.', 502);
  }

  const rawConfidence = Number(parsed.confidence);
  const confidence = Number.isFinite(rawConfidence)
    ? Math.min(Math.max(rawConfidence, 0), 100)
    : 0;
  const predictedClass = ALLOWED_LABELS.includes(String(parsed.predicted_class))
    ? String(parsed.predicted_class)
    : 'Unknown';
  const differential = Array.isArray(parsed.differential)
    ? parsed.differential
        .filter(
          (label): label is string =>
            typeof label === 'string' &&
            CLASS_NAMES.includes(label) &&
            label !== predictedClass,
        )
        .slice(0, 2)
    : [];

  return {
    predicted_class: predictedClass,
    confidence: predictedClass === 'Unknown' ? Math.min(confidence, 39) : confidence,
    symptoms: String(parsed.symptoms ?? '').slice(0, 1200),
    differential: Array.from(new Set(differential)),
  };
}

async function requestPrediction(
  apiKey: string,
  model: string,
  image: LeafImage,
): Promise<PredictionResponse> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 120_000);

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: PROMPT },
                { inline_data: { mime_type: image.mimeType, data: image.base64 } },
              ],
            },
          ],
          generationConfig: {
            temperature: 0,
            responseMimeType: 'application/json',
            responseSchema: RESPONSE_SCHEMA,
          },
        }),
        signal: controller.signal,
      },
    );

    const data = (await response.json().catch(() => null)) as any;
    if (!response.ok) {
      const reason = data?.error?.message || `Gemini returned HTTP ${response.status}.`;
      throw new PredictionError(reason, response.status === 429 ? 429 : 502);
    }

    const parts = data?.candidates?.[0]?.content?.parts ?? [];
    const text = parts
      .filter((part: any) => part?.thought !== true)
      .map((part: any) => part?.text ?? '')
      .join('')
      .trim();
    if (!text) {
      const blocked = data?.promptFeedback?.blockReason;
      throw new PredictionError(
        blocked ? `The image could not be screened (${blocked}).` : 'The screening service returned no result.',
        502,
      );
    }

    return parseJsonResponse(text);
  } catch (error) {
    if (error instanceof PredictionError) throw error;
    if (error instanceof Error && error.name === 'AbortError') {
      throw new PredictionError('The screening service timed out. Please try again.', 504);
    }
    throw new PredictionError('The screening service is temporarily unavailable.', 502);
  } finally {
    clearTimeout(timer);
  }
}

export async function predictFromImage(image: LeafImage): Promise<PredictionResponse> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) throw new PredictionError('The screening service is not configured.', 503);

  const models = [
    process.env.GEMINI_MODEL?.trim() || DEFAULT_MODELS[0],
    ...(process.env.GEMINI_FALLBACK_MODEL?.trim()
      ? [process.env.GEMINI_FALLBACK_MODEL.trim()]
      : [DEFAULT_MODELS[1]]),
  ];

  let lastError: PredictionError | undefined;
  for (const model of Array.from(new Set(models))) {
    try {
      return await requestPrediction(apiKey, model, image);
    } catch (error) {
      const failure = error as PredictionError;
      lastError = failure;
      if (failure.status === 429 || failure.status === 503) continue;
      throw failure;
    }
  }
  throw lastError ?? new PredictionError('The screening service is temporarily unavailable.', 502);
}
