# Crops Care API & public website

Expo Router server project for the Crops Care website and photo-screening endpoint.

## Routes

| Route | Purpose |
| --- | --- |
| `GET /` | Responsive Crops Care landing page |
| `GET /privacy` | Public privacy policy |
| `GET /support` | Public support page and FAQ |
| `GET /api/predict` | Service health check |
| `POST /api/predict` | Crop photo screening with Gemini |

The website uses the same brand palette and real app screenshots as the mobile app. Shared
header/footer/button components are in `components/SiteChrome.tsx`; the landing page is
`app/index.tsx`. Global metadata and the favicon are configured in `app/+html.tsx` and
`public/favicon.png`.

## Local development

Use Node.js 22.

```bash
npm install
cp .env.example .env   # add GEMINI_API_KEY for screening
npm start              # http://localhost:8081
```

Quality checks:

```bash
npm run typecheck
npx expo export --platform web
npx expo serve dist --port 8090
```

## Production deployment

Production is hosted on EAS Hosting at https://crops-care-api.expo.app.

```bash
eas env:set production --name GEMINI_API_KEY --value '<key>' --visibility sensitive --non-interactive
npm run typecheck
npx expo export --platform web
eas deploy --prod --environment production --non-interactive --json
```

If the alias does not switch immediately, promote the returned deployment ID:

```bash
eas deploy:alias --prod --id <deployment-id> --non-interactive
```

## Custom domain

`https://cropscare.com` is **not connected yet** because:

1. The domain is currently registered to NameBright/TurnCommerce and listed for sale by
   HugeDomains; it must be purchased or transferred before DNS can be configured.
2. EAS Hosting custom domains are a premium feature and the `rehancheemaa` account is on the
   Free plan.

After those prerequisites are met, add `cropscare.com` under Expo dashboard → project
`crops-care-api` → Hosting → Settings → Custom domain, then add the verification TXT, SSL
CNAME, and apex A (`172.66.0.241`) records at the DNS provider. The existing
`crops-care-api.expo.app` address and API routes stay live during the switch.

When the custom domain is verified, update the mobile client URL in the root `.env` and
`src/api/config.ts`, plus the docs/store listing references, and rebuild the app.
