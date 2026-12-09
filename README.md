# Commercial Flooring Landing Page

Next.js (App Router) + TypeScript + Tailwind v4. Google Ads landing page at `/commercial-flooring`.

## Edit content
Every client fact, placeholder, image and copy line lives in [`site.config.ts`](site.config.ts).
Empty values hide their UI (warranty, Google reviews link). `null` images show a gray "PHOTO NEEDED" box.

Before launch, fill in: `dirNumber`, `gtmId`, `siteUrl`, `googleReviewsUrl`, `commercialWarranty`, images, real reviews — then set `noindex: false`.

## Images
Put pre-optimized AVIF/WebP files in `public/images/commercial/` (hero < 200 KB, others < 150 KB) and reference them in `site.config.ts` with width/height/alt.

## Leads
`POST /api/leads` validates, checks a honeypot, saves to Supabase `leads` and emails via Resend.
1. Run `supabase/migrations/001_leads.sql` in your Supabase SQL editor.
2. Copy `.env.example` → `.env.local` and set the same variables in Vercel.

## Tracking (dataLayer)
- `phone_click` / `quote_click` with `location`, from any element with `data-track`
- `lead_form_submit` with `facility_type`
- Conversion page: `/commercial-flooring/thank-you`

## Run
```
npm install
npm run dev
npm run build && npm start
```
