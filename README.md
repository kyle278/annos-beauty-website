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
- Lead capture route is available at `POST /api/contact`

## Environment

Copy `.env.example` to `.env.local` and fill in values as needed for production wiring.
