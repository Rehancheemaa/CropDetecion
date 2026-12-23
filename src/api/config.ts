// Gemini (Google AI Studio) configuration.
//
// Create a local .env file containing:
//   EXPO_PUBLIC_GEMINI_API_KEY=your_google_ai_studio_key
//
// Expo exposes EXPO_PUBLIC_* values to the app at build time. Do not commit your real
// .env file. For production, move Gemini requests to a backend so the key never ships
// inside the app binary.
export const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? '';

// Any vision-capable Gemini model works. If the API complains that the model was not
// found, list what your key can use with:
//   curl "https://generativelanguage.googleapis.com/v1beta/models" -H "x-goog-api-key: $EXPO_PUBLIC_GEMINI_API_KEY"
export const GEMINI_MODEL = 'gemini-3.5-flash-lite';

// Newer Gemini models regularly answer 503 "experiencing high demand" during spikes, so
// predictions fall through to these in order instead of failing.
export const GEMINI_FALLBACK_MODELS = ['gemini-3.1-flash-lite'];
