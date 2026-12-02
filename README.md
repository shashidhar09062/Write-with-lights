# WRITE WITH LIGHT PHOTOGRAPHY

Premium photography website for **WRITE WITH LIGHT PHOTOGRAPHY** — a Vijayapura, Karnataka studio and academy founded by **Girish Payani**.

Built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · next/image**.

## Business information

- Business: WRITE WITH LIGHT PHOTOGRAPHY
- Founder: Girish Payani
- Location: Vijayapura, Karnataka, India
- Instagram: https://www.instagram.com/write_with_light_/
- WhatsApp: +91 82087 16150 (`https://wa.me/918208716150`)

## Commands

```bash
npm install
npm run dev     # development → http://localhost:3000
npm run build   # production build
npm run start   # production → http://localhost:3000
```

Quality checks:

```bash
npx tsc --noEmit
npx eslint .
npm run build
node scripts/verify-site.mjs   # requires the production server on :3000
```

## Design system

- **Surfaces:** near-black charcoal `#0d0b0a`, warm espresso `#241a15`, soft parchment `#eee4d3`.
- **Text:** warm ivory `#f4eee2`, muted sand `#a89a88`, espresso ink on light surfaces.
- **Accents:** champagne gold `#b9955a` / `#d9bb84`, antique bronze `#8c6a45` / `#6d4f30`, restrained burgundy `#5b2632`.
- **Type:** Fraunces editorial serif headlines, Inter sans-serif body.
- **Composition:** full-bleed photography, asymmetric grids, hairline dividers, controlled negative space, no decorative gradients or repeated card templates.
- Reduced-motion support, visible focus states and semantic landmarks are included.

## Routes

`/`, `/studio`, `/studio/{weddings,pre-weddings,portraits,fashion,events}`, `/portfolio`, `/portfolio/{weddings,pre-weddings,portraits,fashion,events}`, `/academy`, `/academy/courses`, `/academy/courses/[slug]`, `/about`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, plus `robots.txt`, `sitemap.xml` and a custom 404.

## Photography manifest

`src/data/photos.ts` is the canonical manifest. Each record contains identifier, original location, public path, subject, dimensions, aspect ratio, orientation, file size, category, intended placement and selection status. File statistics are generated into `src/data/image-stats.ts`; originals in `photos/` are never modified.

| Category | Source folder | Included photographs |
| --- | --- | --- |
| Weddings | `weddings/` | 12 |
| Pre-weddings | `pre-weddings/` | 11 |
| Portraits | `portraits/` | 16 |
| Fashion | `fashion/` | 13 |
| Events | `events/` | 1 |
| Founder | `founder/` | 5 |
| Academy illustrations | `academy/` | 3 |

- **68 original files** discovered; **61 usable records** included; **53 client photographs** in the public portfolio.
- **7 originals excluded**: six byte-identical WhatsApp export duplicates, plus one wedding file byte-identical to the supplied Events photograph (kept once in Events only, so no image is repeated across categories). All excluded files remain untouched in `photos/` and are documented in `EXCLUDED_ORIGINALS`.
- Featured selections: hero `pre-weddings/IMG_2998.JPG.jpeg`; selected work `weddings/IMG_3177.JPG.jpeg`, `pre-weddings/IMG_2996.JPG.jpeg`, `portraits/EB39FB7B-…JPG.jpeg`; founder `founder/WhatsApp Image 2026-11-21 at 6.05.34 PM (2).jpeg`.

## Academy

The three supplied AI-generated images are used only as labelled educational illustrations. No generated person is presented as a real student, instructor or testimonial. Fees, durations, schedules, certification and placement claims are intentionally omitted pending confirmation.

## Enquiries

The contact form validates input, shows a review step and opens a prefilled WhatsApp message. Nothing is stored in a database or sent automatically.

## Verification

- `npx tsc --noEmit` — passed
- `npx eslint .` — passed, 0 errors
- `npm run build` — passed, 31 static pages
- `node scripts/verify-site.mjs` — 75/75 browser checks passed, including all five viewport widths, gallery counts, lightbox keyboard and swipe, contact/WhatsApp flow and image loading
- Screenshots: `reports/screenshots/`; contact sheets: `reports/contact-sheets/`

## Notes

No authentication, database, payments, LMS, admin area or deployment is configured. Final course details, service boundaries and any future testimonials require business confirmation before publication.
