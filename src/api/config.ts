// Public base URL for the Crops Care screening service. The Gemini API key lives only
// on that server; it is never bundled into the mobile app.
//
// Local development:
//   cd services/predict-api && npx expo start --web --port 8082
//   EXPO_PUBLIC_PREDICT_API_URL=http://localhost:8082
export const DEFAULT_PREDICT_API_URL = 'https://crops-care-api.expo.app';

export const PREDICT_API_URL = (
  process.env.EXPO_PUBLIC_PREDICT_API_URL?.trim() || DEFAULT_PREDICT_API_URL
).replace(/\/+$/, '');

export const PRIVACY_POLICY_URL = `${PREDICT_API_URL}/privacy`;
