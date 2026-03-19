# Annos Beauty Website

First-draft replacement site for Annos Beauty, built in the canonical `annos-beauty-website` workspace with Next.js and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Notes

- Design system source of truth: `.ingenium/design-language.md`
- Intake and assumptions: `.ingenium/website-build-request.json` and `.ingenium/build-assumptions.md`
- Booking CTA uses the current Phorest link from the live site
- Portal form submit route is available at `POST /api/portal-form-submit`
- Legacy compatibility route remains available at `POST /api/contact`
- Portal tracking loads `ingenium-tracker.js` when the required portal env vars are configured

## Environment

Copy `.env.example` to `.env.local` and fill in values as needed for production wiring.

Portal integration requires:

- `NEXT_PUBLIC_PORTAL_SUPABASE_URL`
- `PORTAL_SUPABASE_SERVICE_ROLE_KEY`
- `PORTAL_ORGANISATION_ID`
- `PORTAL_SITE_ID`
- `PORTAL_DEFAULT_FORM_SLUG`
- `PORTAL_APP_URL`
- `NEXT_PUBLIC_PORTAL_TRACKING_ENDPOINT`
- `NEXT_PUBLIC_PORTAL_SITE_ID`
