// Client for the Crops Care screening service in services/predict-api.
//
// The service holds the Gemini key and constrains the model to the same catalog used by
// the UI. Keeping the model call server-side prevents the API key from being extracted
// from the app binary and lets us enforce photo size and MIME checks before forwarding.

import axios from 'axios';
import { PREDICT_API_URL } from './config';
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

const CLASS_NAMES = ALL_GUIDES.map((guide) => guide.modelLabel);
const ALLOWED_LABELS = [...CLASS_NAMES, 'Unknown'];

function parsePrediction(value: unknown): PredictionResponse {
  const parsed = (value && typeof value === 'object' ? value : {}) as Record<string, unknown>;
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

export const predict = async ({ base64, mimeType }: LeafImage): Promise<PredictionResponse> => {
  if (!base64 || !mimeType) {
    throw new Error('Choose a crop photo first.');
  }

  try {
    const response = await axios.post(
      `${PREDICT_API_URL}/api/predict`,
      { base64, mimeType },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 130000,
      },
    );
    return parsePrediction(response.data);
  } catch (error: any) {
    const status = error?.response?.status;
    const serverMessage =
      typeof error?.response?.data?.error === 'string' ? error.response.data.error.trim() : '';

    if (serverMessage) {
      throw new Error(serverMessage);
    }
    if (status === 413) {
      throw new Error('The photo is too large. Choose a smaller photo and try again.');
    }
    if (status === 429) {
      throw new Error('The screening service is busy. Please try again in a minute.');
    }
    if (status === 504 || error?.code === 'ECONNABORTED') {
      throw new Error('The screening service timed out. Please try again.');
    }
    throw new Error('Could not reach the screening service. Check your connection and try again.');
  }
};
