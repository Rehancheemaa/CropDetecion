# Crops Care 1.0.0 — store submission checklist

## Completed

- [x] Expo SDK 58 project typechecks: app and API service.
- [x] Gemini API key removed from the mobile bundle and moved to the server-side `services/predict-api` service.
- [x] Screening API deployed at https://crops-care-api.expo.app with HTTPS, input limits, CORS, and sanitized errors.
- [x] Privacy policy: https://crops-care-api.expo.app/privacy
- [x] Support page: https://crops-care-api.expo.app/support
- [x] Public landing page redesigned and redeployed December 27, 2026 (responsive hero, features, workflow, app previews, safety section, support/legal pages, favicon, and SEO metadata).
- [ ] Custom domain `https://cropscare.com` is **not yet connected**: the domain is listed for sale by HugeDomains and is not owned by this project; EAS Hosting custom domains also require a paid Expo plan (account is currently on Free). The `crops-care-api.expo.app` URLs above remain live and are the URLs used in the submitted store listings.
- [x] `ITSAppUsesNonExemptEncryption=false` set in `ios/CropsCare/Info.plist`.
- [x] `SYSTEM_ALERT_WINDOW` and `RECORD_AUDIO` blocked on Android.
- [x] App Store distribution certificate + App Store provisioning profile created on EAS for team `N7YD3LXZ4T`.
- [x] Apple App ID / bundle identifier `com.cropdetecion` registered.
- [x] Android upload keystore created/managed on EAS and used to sign the release AAB.
- [x] Store listing copy written (`store/listing.md`).
- [x] Privacy / data-safety questionnaire answers documented (`store/privacy-and-data-safety.md`).
- [x] App Store screenshots generated: 6.9" iPhone (1320×2868) and 13" iPad (2064×2752), 6 screens each (including a live scan-result capture).
- [x] Google Play screenshots generated (1080×1920, 6 screens), 512×512 icon, and 1024×500 feature graphic.
- [x] Signed Android App Bundle built and verified:
  - Build ID: `b6efdc3e-14d7-4851-a3e6-112ab5768f7e`
  - Version: `1.0.0` (versionCode `3`)
  - File: `builds/release/CropsCare-v1.0.0-android-v3.aab`
  - SHA-256: `8263fdcb5b783aca9a998704b7f6a0bebd67b6fb3681b0d4fdaee96b567f2c62`
  - Verified: no `SYSTEM_ALERT_WINDOW`, no `RECORD_AUDIO`, no embedded Gemini API key.
- [x] Signed iOS App Store IPA built and verified:
  - Build ID: `2a62f0a6-08a2-4928-9f53-0775db30e4a7`
  - Version: `1.0.0` (build `2`)
  - File: `builds/release/CropsCare-v1.0.0-ios-build2.ipa`
  - SHA-256: `5aa1512794ed95e2f348e07f1c62b85825a8b54427d00828fa03b05724cd58bf`
  - Signing: iPhone Distribution, team `N7YD3LXZ4T`; profile type App Store; `get-task-allow=false`; `codesign --verify --deep --strict` passes.
  - Verified: `ITSAppUsesNonExemptEncryption=false`, camera/photo usage strings present, no embedded Gemini API key.

## Submitted — awaiting store review

_Last verified: December 27, 2026._

### Apple App Store Connect — submitted

- [x] App record created: **Crops Care** (`com.cropdetecion`)
- [x] Apple App ID: `6852714138`
- [x] SKU: `crops-care-001`
- [x] Version `1.0.0` (build `2`) attached; build processing state `VALID`
- [x] App Privacy published: Photos or Videos — Data Not Linked to You — App Functionality — no tracking
- [x] Listing copy, keywords, support URL, marketing URL, privacy policy URL, categories (Education / Utilities), and 4+ age rating configured
- [x] 6 iPhone screenshots and 6 iPad screenshots uploaded (`COMPLETE`)
- [x] Price set to Free; available in 174 countries/regions (China mainland excluded to avoid China security-assessment/AIGC filing requirements)
- [x] App Review information and notes completed
- [x] **Submitted to App Review** — status: `WAITING_FOR_REVIEW`
  - Review submission ID: `0f1860f7-e96f-4942-944f-b17879b36535`
  - Submitted: `2026-12-27T11:36:13Z`
  - Release setting: automatically release after approval

### Google Play Console — submitted for review

- [x] App record created: **Crops Care** (`com.cropdetecion`)
- [x] Developer account ID: `7007491174695525202`
- [x] Play app ID: `4975525523528656260`
- [x] Store listing complete: app name, short/full description, 512×512 icon, 1024×500 feature graphic, and 6 phone screenshots (1080×1920)
- [x] Privacy policy, sign-in details (no login required), ads (none), content rating (IARC — Everyone/PEGI 3/Rated for 3+), target audience (13+), data safety (Photos collected/shared for app functionality, encrypted in transit), government/financial/health declarations, advertising-ID declaration (none), Education category, and contact details all saved
- [x] Production release `3 (1.0.0)` created with signed AAB (`versionCode 3`, target SDK 36, min SDK 24)
- [x] Production availability set to 177 countries/regions
- [x] Production release notes added
- [x] **Submitted for review** — status: **Changes in review**; full rollout configured after approval
  - Production track ID: `4698953268290425090`
- [x] Internal testing completed after production submission: existing tester list selected and internal release `3 (1.0.0)` published — **Available to internal testers**
- Closed testing was not required for this account because production submission was accepted directly; production remains **Changes in review**.

### Next steps

- Monitor email/App Store Connect and Play Console for approval or reviewer questions.
- Both releases are configured to go live automatically after approval (Apple: automatic release after approval; Play: full rollout on approval).
- If Apple or Google requests changes, update the listing/binary and resubmit.

