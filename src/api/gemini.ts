// Crop disease prediction backed by the Gemini API instead of the Flask/ngrok server.
//
// The old backend returned a Keras softmax label plus a confidence. Gemini gives us a
// label, a confidence, and the visible symptoms that justify it, so the response shape
// the screens already use is preserved.

import axios from 'axios';
import { GEMINI_API_KEY, GEMINI_MODEL, GEMINI_FALLBACK_MODELS } from './config';
import { ALL_GUIDES } from '../data/crops';

export interface PredictionResponse {
  predicted_class: string;
  confidence: number;
  symptoms: string;
  /** Other catalog labels the model considered plausible, best first. */
  differential: string[];
}

export interface LeafImage {
  base64: string;
  mimeType: string;
}

// One catalog drives the UI, the model constraints, and the guide opened after a result.
const CLASS_NAMES = ALL_GUIDES.map((guide) => guide.modelLabel);
const ALLOWED_LABELS = [...CLASS_NAMES, 'Unknown'];

const CATALOG_FOR_MODEL = ALL_GUIDES.map(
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
7. \`symptoms\` must describe only visible features that support the choice and mention important image limitations. Do not invent lesions or laboratory facts.
8. \`differential\` lists up to two other catalog labels that are plausible from this photo, best alternative first. Return an empty array when none is plausible.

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
          (label: unknown): label is string =>
            typeof label === 'string' &&
            CLASS_NAMES.includes(label) &&
            label !== predictedClass,
        )
        .slice(0, 2)
    : [];

  return {
    predicted_class: predictedClass,
    confidence: predictedClass === 'Unknown' ? Math.min(confidence, 39) : confidence,
    symptoms: String(parsed.symptoms ?? ''),
    differential: Array.from(new Set(differential)),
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
        // Constrain output to the shared catalog and keep repeated photos deterministic.
        generationConfig: {
          temperature: 0,
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
        },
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
