# TURF RUN — Public Website & Legal Portal

Static/edge-rendered public website for the **Turf Run** Android app (`com.aditya.turfrun`), built with Next.js App Router, TypeScript, and Tailwind CSS.

## Routes

- `/` — Brand overview, closed-loop territory preview, RPG tiers, and legal navigation
- `/privacy` — Privacy Policy aligned with `FOREGROUND_SERVICE_LOCATION`, Firebase, Safe Zones, AES-256-GCM local encryption, and retention limits
- `/terms` — Terms & Conditions covering eligibility (13+), territory/decay mechanics (48h–72h), anti-cheat rules (15.0 m/s ceiling), and outdoor safety
- `/support` — Categorized FAQ, bug report template, and `#delete-account` web deletion request portal
- Legacy redirects: `/privacy.html` -> `/privacy`, `/terms.html` -> `/terms`, `/delete-account` & `/delete-account.html` -> `/support#delete-account`

## Local Development & Checks

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

## Deploying to Vercel

1. Deployed from standalone repository `https://github.com/Aditya004004/turf-run-website` (or import `web service/` as Root Directory from the `Turf_Run` monorepo).
2. Deploy with default Next.js build settings (`npm run build`).
3. Set `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables to the live domain (`https://turf-run-website.vercel.app`, no trailing slash) so canonical URLs, OpenGraph metadata, `robots.txt`, and `sitemap.xml` match production.
