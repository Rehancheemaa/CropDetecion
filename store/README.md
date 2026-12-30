# Crops Care store kit

This folder contains the release assets and copy needed to finish publishing Crops Care 1.0.0.

| Path | Purpose |
| --- | --- |
| `listing.md` | App Store and Google Play listing copy, categories, review notes |
| `privacy-and-data-safety.md` | Apple App Privacy and Google Play Data Safety answers |
| `submission-checklist.md` | What is finished, what is blocked, and exact remaining steps |
| `appstore/icon-1024x1024.png` | Opaque 1024×1024 App Store icon |
| `appstore/screenshots/iphone/` | 6 screenshots at 1320×2868 (6.9" iPhone) |
| `appstore/screenshots/ipad/` | 6 screenshots at 2064×2752 (13" iPad) |
| `play/icon-512x512.png` | Google Play 512×512 icon |
| `play/feature-graphic-1024x500.png` | Google Play feature graphic |
| `play/screenshots/phone/` | 6 screenshots at 1080×1920 |
| `build-graphics.py` | Regenerates Play graphics and organizes screenshots |

The raw browser captures are in `store/screenshots/raw/` and can be regenerated from the web build with headless Chrome.

## Submission status (December 27, 2026)

- **Apple App Store Connect:** App ID `6852714138`, version `1.0.0` (build `2`) — **submitted, Waiting for Review**.
- **Google Play Console:** Play app ID `4975525523528656260`, production release `3 (1.0.0)` — **Changes in review**, full rollout after approval; internal testing release `3 (1.0.0)` is **Available to internal testers**.
- **Gemini key rotation:** completed; old key deleted and backend redeployed.
- China mainland availability is disabled on iOS to avoid China security-assessment and AIGC filing requirements.
