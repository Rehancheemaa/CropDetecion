# Crops Care — privacy and data-safety answers

Use these answers for the Apple App Privacy questionnaire and the Google Play Data Safety form.
They match the public policy at https://crops-care-api.expo.app/privacy and the deployed app.

## What the app sends off the device

- A user-selected crop photo, downscaled and re-encoded as JPEG on the device, is sent over HTTPS to the Crops Care screening service (`https://crops-care-api.expo.app/api/predict`).
- The screening service forwards the photo to Google Gemini (Generative Language API) to obtain a catalog-constrained screening result.
- The screening service does not write the photo or result to a database.
- The returned result (label, confidence estimate, visible evidence, lookalikes) and a small image thumbnail are stored locally on the device for scan history. Users can clear this at any time from **Scan history → Clear history**, or by uninstalling the app.
- The service has no user accounts, login, advertising, analytics SDKs, or cross-app tracking.

## Apple App Privacy

- **Data used to track you:** None.
- **Data linked to you:** None.
- **Data not linked to you:**
  - **Photos or Videos** — collected for **App Functionality**. The photo is optional and is provided only when the user chooses to run a scan.
- **Tracking:** No.
- **Third-party advertising:** No.
- **Analytics:** No.
- **Account creation:** None.

Apple defines “collect” as transmitting data off the device. Crops Care sends the chosen photo to its service and to Google Gemini, so the conservative and transparent answer is to declare **Photos or Videos** for App Functionality even though the app does not retain it server-side. Google’s processing of API requests is governed by its applicable API terms and privacy policy, which are referenced in the app’s privacy policy.

## Google Play Data Safety

- **Does your app collect or share any of the required user data types?** Yes.
- **Data type:** Photos and videos.
  - **Collected:** Yes.
  - **Shared:** Yes — with Google as a service provider for AI processing to deliver the requested screening result.
  - **Processed ephemerally:** No (conservative answer because Google may process/retain requests under its API terms).
  - **Purpose:** App functionality.
  - **Optional:** Yes — the user chooses whether to select or capture a photo.
  - **Linked to the user:** No — there is no account or identifier linking the photo to a person.
  - **Encrypted in transit:** Yes (HTTPS/TLS).
- **All other data categories:** Not collected or shared (no location, personal info, financial info, health/fitness, messages, contacts, calendar, audio, files, app activity, browsing history, device IDs, crash logs, or diagnostics).
- **Data deletion:** The developer does not retain server-side photos or results. Local scan history can be deleted in the app (**Scan history → Clear history**) or by uninstalling the app. There are no accounts to delete. Privacy questions can be sent to rehancheemaa@gmail.com.
- **Ads / tracking:** No advertising and no cross-app tracking.
- **Children:** Not directed to children under 13; target audience is 13+.

### Keep these answers aligned if behavior changes

If Google Gemini processing terms, server logging/retention, analytics, crash reporting, accounts, or ads are added later, update the privacy policy, App Store privacy label, Play Data Safety form, and `ios/CropsCare/PrivacyInfo.xcprivacy` together.

## Platform permissions

### iOS (`Info.plist`)

- `NSCameraUsageDescription` — to photograph crop leaves for screening.
- `NSPhotoLibraryUsageDescription` — to choose a crop leaf photo for screening.
- No microphone, location, contacts, tracking, or advertising permission is requested.
- `ITSAppUsesNonExemptEncryption` is `false`; the app uses only standard HTTPS/TLS.

### Android (`AndroidManifest.xml`, merged release build)

- `INTERNET` — HTTPS request to the screening service.
- `CAMERA` — optional camera capture through Expo Image Picker.
- `READ_EXTERNAL_STORAGE` / `WRITE_EXTERNAL_STORAGE` — limited to `maxSdkVersion=32` by Expo Image Picker for older Android versions.
- `VIBRATE` — bundled by React Native/Expo platform libraries.
- `SYSTEM_ALERT_WINDOW` and `RECORD_AUDIO` are explicitly blocked and were verified absent from the merged release manifest.

## Public policy and support URLs

- Privacy policy: https://crops-care-api.expo.app/privacy
- Support: https://crops-care-api.expo.app/support
- Service home: https://crops-care-api.expo.app/
