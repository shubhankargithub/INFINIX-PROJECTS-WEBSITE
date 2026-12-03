# Infinix Projects Website

A seven-route Next.js website for the Infinix Projects commercial portfolio in Bengaluru.

**Status: local implementation complete — not deployed.** Project imagery is under rights review and is deliberately withheld from production renders. See [ASSET-MANIFEST.md](ASSET-MANIFEST.md) and [IMPLEMENTATION-REPORT.md](IMPLEMENTATION-REPORT.md).

## Stack

- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS with a custom dark architectural design system
- Framer Motion for reveals, menu and lightbox transitions
- `next/image` + `sharp` derivatives (WebP/AVIF)
- No database; enquiries are delivered by webhook or Resend when configured

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Portfolio introduction |
| `/projects` | Three-project portfolio index |
| `/projects/infinix-square` | Infinix Square project page |
| `/projects/infinix-pearl` | Infinix Pearl project page |
| `/projects/infinix-palladium` | Infinix Palladium project page |
| `/about` | Practice / approach |
| `/contact` | Direct channels, enquiry form, process |

Also included: `not-found`, `error`, `loading`, `sitemap.xml`, `robots.txt` and an SVG icon.

## Local development

```bash
npm install
npm run dev
```

The app uses `http://localhost:3000` by default. Production verification in this repository was run on port `3100` to avoid colliding with another local project.

```bash
npm run build
npm run start -- -p 3100
```

## Environment

Copy `.env.example` to `.env.local` and set only what you need.

| Variable | Effect |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical public origin used by metadata, sitemap and robots. Set this before deployment. |
| `ENQUIRY_WEBHOOK_URL` | Enables the enquiry form and POSTs each valid enquiry as JSON. |
| `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` | Enables email delivery through Resend instead of a webhook. |
| `SHOW_HOLD_ASSETS` | Development override. Do **not** set this to `true` in a public deployment until imagery identity and commercial rights are confirmed. |

Without a delivery configuration the API returns `503 not_configured`, and the contact form renders disabled with an explicit explanation — it never fakes a successful submission.

## Verification

```bash
npm run typecheck
npm run lint
npm run verify:assets
npm run build

# With a production server running on http://localhost:3100:
npm run test:e2e
npm run capture

# Spawns its own production instance + local webhook receiver:
npm run test:form
```

`tools/e2e.mjs` checks all routes at desktop and mobile widths, HTTP status, canonical/meta tags, horizontal overflow, console/page errors, the gallery lightbox, the mobile menu, internal links, sitemap/robots, all 24 image derivatives and production HOLD gating.

`tools/form-test.mjs` proves validation blocks invalid submissions, a configured form delivers exactly one request, the success state appears, and no console errors occur.

Latest evidence:

- `review/build-output.txt`
- `review/e2e-report.json`
- `review/form-test-report.json`

## Media policy

All current project photographs and renderings are **HOLD** assets: identity and/or written commercial permission is not confirmed. In production the site renders inline illustrative placeholders instead of those files. Originals remain under `_source/originals`; canonical derivatives are under `public/assets`; `tools/verify.mjs` confirms there are no duplicate binaries or unresolved manifest references.

Do not publish the project imagery, and do not set `SHOW_HOLD_ASSETS=true` publicly, until the client confirms which property each image depicts and provides written commercial permission.

## Pending client inputs

- Confirmed company/legal name, contact email, phone, office address and hours
- Verified project facts: dimensions, occupancy, amenities, specifications and availability claims
- Written image identity + commercial permission for all 12 source images
- Final public domain for `NEXT_PUBLIC_SITE_URL`
- Delivery destination/credentials for the enquiry webhook or Resend
