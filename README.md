# Crops Care

An Expo app for screening crop health from photos, reviewing likely disease matches,
and exploring practical field guides for 12 major crops.

## What the app does

- Captures or selects a crop photo and sends it to the Crops Care screening service, which uses Gemini vision.
- Constrains the model to the app's shared catalog of 12 crops and 53 healthy or disease guides.
- Returns a likely match, a calibrated certainty estimate, visible evidence, and up to two
  lookalikes to compare.
- Opens the matching disease guide with signs, causes, management, and prevention.
- Stores up to 30 recent scans on the device with AsyncStorage.
- Includes searchable crop guides, reference photo galleries, a pinch-to-zoom viewer,
  scan history, and a help and safety page.
- Uses a safe-area-aware light theme with adaptive card grids, stacked photo actions,
  and 44-point touch targets across iOS and Android phones and tablets.

The crops currently covered are rice, wheat, corn, barley, sorghum, pearl millet, soybean,
groundnut, cotton, sugarcane, potato, and tomato.

Rice, wheat, and corn use the project's original illustrations. The nine additional crops
use openly licensed Wikimedia Commons photographs; authors, licenses, and source links are
recorded in [src/assets/images/crops/CREDITS.md](src/assets/images/crops/CREDITS.md) and in
the app's Help & Safety page.

Prediction is a screening aid, not a confirmed diagnosis. The confidence value is the
model's calibrated estimate from visible evidence and has not been laboratory validated.

## Stack

- Expo SDK 58 / React Native 0.88 / React 19
- TypeScript
- Expo Image Picker, Expo Image Manipulator, and Expo Linear Gradient
- Expo Vector Icons and AsyncStorage
- React Navigation native stack
- React Native Web + React DOM for the browser version
- Axios for requests to the Crops Care screening service
- Expo Router API service (`services/predict-api`) deployed with EAS Hosting
- EAS Build for signed App Store and Google Play artifacts

## Run it

Use Node.js 22 LTS or another version supported by Expo SDK 58. Node 25 is not in the
SDK's supported range.

```bash
npm install
npx expo start
```

Scan the terminal QR code with Expo Go, or press `i` for the iOS simulator.

The app calls the production screening service at `https://crops-care-api.expo.app` by
default. To run against a local backend instead:

```bash
cd services/predict-api
npm install
cp .env.example .env   # add your Gemini key to GEMINI_API_KEY
npx expo start --web --port 8082
```

Then put `EXPO_PUBLIC_PREDICT_API_URL=http://localhost:8082` in the project-root `.env`
and restart Expo. On a physical phone, use your computer's LAN address instead of
`localhost`.

To create and install a native development build on a connected iPhone:

```bash
npx expo run:ios --device "iPhone"
```

The iOS bundle identifier (`com.cropdetecion`) and Apple team (`N7YD3LXZ4T`) are
configured in `app.json` and the generated native projects. The native `ios/` and
`android/` folders are generated with `npx expo prebuild`; regenerate them carefully after
changing native configuration such as permissions or the app icon.

### Release builds for the stores

Production artifacts are built and signed in the cloud with EAS:

```bash
eas build --platform android --profile production
eas build --platform ios --profile production
```

The production Android profile outputs an App Bundle (`.aab`) signed with the EAS-managed
Android upload keystore. The iOS profile outputs an App Store `.ipa` signed with the team's
Apple Distribution certificate and App Store provisioning profile.

Current signed artifacts are in `builds/release/`:

- `CropsCare-v1.0.0-android-v3.aab` (versionCode 3)
- `CropsCare-v1.0.0-ios-build2.ipa` (build 2)

An earlier debug-signed APK remains quarantined under `builds/_deprecated/`. Do not
distribute it: it was built before the Gemini key moved server-side and contains that key.

### Web version

Run the same app in a browser:

```bash
npm run web
```

Expo prints the local URL (usually `http://localhost:8081`) and opens it. The layout is
responsive: desktop browsers get the centered wide layout, while narrow windows match
the phone layout. On desktop the scan screen uses the file picker; on phones with a
camera, the **Take photo** button is also shown.

On the web, the current screen is reflected in the URL, so refresh, deep links (for
example `/guides/corn-common-rust`), and the browser Back/Forward buttons work. Scan
history is saved in browser storage with a compact thumbnail for each result.

To produce a static web bundle:

```bash
npm run web:build
```

The bundle is written to `dist/`. Host it with a single-page-app fallback to
`index.html` so routes such as `/guides/corn-common-rust` work on refresh; the
`npm run web` dev server already handles them.

## Quality checks

```bash
npm run typecheck
npm run typecheck:api
npx expo-doctor
```

`expo-doctor` reports one advisory because the project commits native `ios/` and
`android/` folders while keeping Expo config in `app.json`. The native config is kept in
sync manually (export compliance, permissions, icons), so this is expected for this
project.

## Public website and screening service

The production EAS Hosting project at https://crops-care-api.expo.app serves both the public
website and the screening API:

- `/` — responsive Crops Care landing page with product overview, app previews, screening
  workflow, safety note, and support entry points
- `/privacy` — public privacy policy
- `/support` — support page and FAQ
- `POST /api/predict` — photo screening endpoint used by the mobile app

Website source lives in `services/predict-api/`:

- `app/index.tsx` — landing page
- `app/privacy.tsx`, `app/support.tsx` — legal and support pages
- `components/SiteChrome.tsx` — shared header, footer, buttons, and brand components
- `app/+html.tsx` — shared HTML metadata, favicon, and global styles
- `assets/` — optimized app screenshots and icon used on the website

### Custom domain (`cropscare.com`)

The requested production address `https://cropscare.com` is not yet connected. As of
December 27, 2026:

- `cropscare.com` is not owned by this project. WHOIS shows it registered through
  NameBright/TurnCommerce and listed for sale by HugeDomains; `https://cropscare.com`
  redirects to HugeDomains.
- EAS Hosting custom domains require a paid Expo plan. Account `rehancheemaa` is currently
  on the Free plan.

Once domain ownership is available and the Expo account is on a paid plan, complete these
steps:

1. In the Expo dashboard, open the `crops-care-api` project → **Hosting** → **Settings** →
   **Custom domain**, and enter `cropscare.com`.
2. Add the DNS records shown by Expo at the domain's DNS provider (normally a Verification
   TXT record, an SSL CNAME record, and an apex A record to `172.66.0.241`). Press
   **Refresh** until all checks are green.
3. Verify `https://cropscare.com/`, `/privacy`, `/support`, and `/api/predict` work while the
   existing `crops-care-api.expo.app` deployment remains available.
4. Update the mobile API base URL from `https://crops-care-api.expo.app` to
   `https://cropscare.com` in the root `.env`, `src/api/config.ts`, and the store listing
   references, then rebuild the mobile app before the old URL is retired.

## Screening API

The mobile client in `src/api/gemini.ts` sends the downscaled JPEG to
`https://crops-care-api.expo.app/api/predict`. The server-side service in
`services/predict-api/` validates the request, calls Google Gemini with the shared
53-guide catalog, and returns the constrained result. The Gemini key is never bundled
into the app.

- Client config: `src/api/config.ts` (`EXPO_PUBLIC_PREDICT_API_URL`, public)
- Server request/catalog logic: `services/predict-api/lib/prediction.ts`
- API route: `services/predict-api/app/api/predict+api.ts`
- Public privacy policy: https://crops-care-api.expo.app/privacy
- Public support page: https://crops-care-api.expo.app/support

For local development, set `GEMINI_API_KEY` in `services/predict-api/.env`. For the
deployed service, the variable is stored in the EAS `production` environment with
`sensitive` visibility (EAS Hosting deploys need the CLI to be able to include sensitive
variables in the deployment manifest; `secret` variables are limited to EAS Build).

```bash
cd services/predict-api
npx expo export --platform web
eas deploy --prod --environment production --non-interactive
```

If the production alias does not switch immediately after a deploy, promote the returned
deployment identifier explicitly:

```bash
eas deploy:alias --prod --id <deployment-id> --non-interactive
```

The older Flask helper remains in `src/api/Api.tsx` for reference, but the prediction
screen uses `src/api/gemini.ts`.

## Store release kit

Everything needed for the store listings is in `store/`:

- `store/listing.md` — App Store and Google Play listing copy, categories, and review notes
- `store/privacy-and-data-safety.md` — App Privacy and Data Safety answers
- `store/submission-checklist.md` — completed work, exact blockers, and remaining steps
- `store/appstore/` — 1024px icon plus 6.9" iPhone and 13" iPad screenshots
- `store/play/` — 512px icon, 1024×500 feature graphic, and phone screenshots

Both signed binaries are ready. Both store submissions are complete and awaiting review:

- **Apple App Store Connect:** Apple ID `6852714138`, version `1.0.0` (build `2`) — `WAITING_FOR_REVIEW`.
- **Google Play Console:** production release `3 (1.0.0)` — `Changes in review`, full rollout configured.

See `store/submission-checklist.md` for the complete submission record and IDs.

## Project layout

```text
App.tsx                    Expo app root
index.js                   Expo entry point
app.json                   Expo configuration, permissions, and project IDs
eas.json                   EAS build and submit profiles
assets/icon.png            Branded app icon
src/Navigation/            Native stack and typed route names
src/components/            Shared buttons, headers, guides, and image viewer
src/data/crops.ts          Single source of truth for crops, labels, and disease content
src/theme/                 Design tokens and responsive layout hook
src/app/                   App screens, scan history context, and galleries
src/api/                   Screening API client and public configuration
src/assets/images/         Bundled crop and disease images
services/predict-api/      Server-side Gemini screening API and public policy pages
store/                     Store listings, screenshots, icons, and compliance notes
builds/release/            Signed AAB and IPA artifacts (ignored by Git)
ios/                       Generated iOS native project
android/                   Generated Android native project
```

## Security note

The Gemini API key lives only in `services/predict-api/.env` locally and in the EAS
Hosting environment for production; do not put it in an `EXPO_PUBLIC_*` variable or in
the mobile app. An earlier debug-signed APK bundled the old key and has been quarantined in
`builds/_deprecated/`. The key was rotated on December 27, 2026: the original
`Crop API Key` was deleted in Google AI Studio, the replacement is stored only in
`services/predict-api/.env` locally and in the EAS `production` environment, and the
backend was redeployed and verified. Never place `GEMINI_API_KEY` in an `EXPO_PUBLIC_*`
variable or in the mobile app.
