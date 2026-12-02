# Implementation & Verification Report

Project: `/home/eazyway/projects/write-with-light`
Date: 22 November 2026

## 1. Existing problems fixed

- Header and footer were not rendered by the root layout; they are now global.
- Replaced the thin black-and-yellow visual identity with a layered editorial system: large photography, asymmetric compositions, hairline dividers, negative space and tonal variation.
- Removed repetitive card templates and repeated illustration grids on the Academy and course catalogue.
- Replaced the generated founder placeholder with the real supplied founder photograph.
- Converted the contact page from a floating form plus duplicate CTA into a two-column editorial layout with direct contact details.
- Removed a repeated full-bleed image from the wedding studio page.
- Added a brand introduction, a dedicated Instagram section and accurate counts to every gallery.
- Eliminated a cross-category duplicate: the sole Events image is byte-identical to a wedding file, so only one canonical record is published (in Events).
- Standardised category identifiers and folder mapping, and expanded the manifest to include dimensions, aspect ratio, orientation, file size, subject, placement and selection status.

## 2. Design system and colour palette

| Token | Hex | Use |
| --- | --- | --- |
| Ink / primary background | `#0d0b0a` | Cinematic dark sections, hero, header |
| Espresso | `#241a15` | Secondary dark surfaces, buttons, text on paper |
| Parchment | `#eee4d3` | Light editorial surface for introductions and learning sections |
| Ivory | `#f4eee2` | Primary text on dark surfaces |
| Mist | `#a89a88` | Secondary text |
| Champagne gold | `#b9955a` / `#d9bb84` | Accent, active states, small rules |
| Antique bronze | `#8c6a45` / `#6d4f30` | Accent on light surfaces, dividers |
| Burgundy | `#5b2632` | Restrained enquiry CTA band |

Typography: Fraunces (editorial serif) for headlines, Inter for body. Motion is subtle and disabled under `prefers-reduced-motion`.

## 3. Pages redesigned

Home, Studio landing, all five studio service pages, Portfolio landing, all five portfolio categories, Academy landing, Academy course catalogue, course detail pages, About, Contact, Privacy Policy, Terms and Conditions, custom 404. Header, footer, hero carousel, service rows, masonry galleries, lightbox, enquiry form and WhatsApp CTAs were also rebuilt or refined.

## 4. Routes implemented

`/`, `/studio`, `/studio/weddings`, `/studio/pre-weddings`, `/studio/portraits`, `/studio/fashion`, `/studio/events`, `/portfolio`, `/portfolio/weddings`, `/portfolio/pre-weddings`, `/portfolio/portraits`, `/portfolio/fashion`, `/portfolio/events`, `/academy`, `/academy/courses`, `/academy/courses/[slug]`, `/about`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, `robots.txt`, `sitemap.xml`, custom 404. All listed routes return HTTP 200 (404 page intentionally returns its custom content).

## 5. Photograph inventory

- **Total original files discovered:** 68 (weddings 16, pre-weddings 14, portraits 16, fashion 13, founder 5, events 1, academy 3).
- **Usable photographs included:** 61 manifest records.
- **Public portfolio photographs:** 53 client photographs (no repeated sources).

| Category | Included |
| --- | --- |
| Weddings | 12 |
| Pre-weddings | 11 |
| Portraits | 16 |
| Fashion | 13 |
| Events | 1 |
| Founder | 5 |
| Academy illustrations | 3 |

## 6. Featured image selection

- Cinematic hero: `pre-weddings/IMG_2998.JPG.jpeg` (plus three distinct featured slides).
- Selected work / featured collections: `weddings/IMG_3177.JPG.jpeg`, `pre-weddings/IMG_2996.JPG.jpeg`, `portraits/EB39FB7B-5B5E-4C39-B27B-31BA2D962EBA.JPG.jpeg`.
- Founder: `founder/WhatsApp Image 2026-11-21 at 6.05.34 PM (2).jpeg`.
- Academy panels use the supplied illustrations, explicitly captioned as illustrations.

## 7. Excluded photographs and reasons

All seven excluded originals remain untouched in `photos/` and are recorded in `EXCLUDED_ORIGINALS` in `src/data/photos.ts`.

| Original | Reason |
| --- | --- |
| `photos/weddings/IMG_2684.JPG (1).jpeg` | Byte-identical export duplicate |
| `photos/weddings/IMG_2689.JPG (1).jpeg` | Byte-identical export duplicate |
| `photos/weddings/IMG_3176.JPG (1).jpeg` | Byte-identical export duplicate |
| `photos/pre-weddings/IMG_2193.JPG (1).jpeg` | Byte-identical export duplicate |
| `photos/pre-weddings/IMG_3001.JPG (1).jpeg` | Byte-identical export duplicate of the wedding original |
| `photos/pre-weddings/IMG_3007.JPG (1).jpeg` | Byte-identical export duplicate |
| `photos/weddings/IMG_2689.JPG.jpeg` | Byte-identical to the supplied Events photograph; retained once in Events only |

MD5 checks confirmed the byte-identical relationships. No broken or missing image references were found.

## 8. Portfolio functionality

Full masonry galleries per category with accurate counts, category filter, lazy loading, full-size lightbox, previous/next controls, keyboard arrows, Escape, mobile swipe and accessible descriptions. The landing explorer shows 53 unique photographs; filters narrow correctly (e.g. 53 → 13 for Fashion). All category pages show only their own images.

## 9. Academy functionality

Distinct visual identity with a typographic course index, six course detail pages, learning outcomes, curriculum previews, practical information and FAQ. The three supplied AI illustrations appear once each with explicit “Illustration —” captions. No generated person is presented as a real student, instructor or testimonial; no fees, durations, schedules, accreditation or placement claims are fabricated.

## 10. Founder implementation

The main founder section and About page use genuine photographs from `photos/founder/`. Only verified information is published: name, role, brand and location. No awards, years of experience or invented biography.

## 11. WhatsApp and Instagram

WhatsApp number `918208716150` used across all CTAs. The enquiry form validates five fields, presents a review step, then opens a prefilled encoded WhatsApp message; no data is saved. Instagram `https://www.instagram.com/write_with_light_/` appears in navigation/footer, a dedicated homepage section, contact details and the global CTA.

## 12. Responsive testing

Playwright checks at **375, 390, 768, 1440 and 1920 px** across home, portfolio, studio, academy and contact: zero horizontal overflow at every width. Mobile menu opens and navigates at 375 px. Mobile lightbox swipe advances the photograph. Screenshots saved to `reports/screenshots/`; contact sheets in `reports/contact-sheets/`.

## 13. Actual test results

| Command | Result |
| --- | --- |
| `npx tsc --noEmit` | Passed, exit 0 |
| `npx eslint .` | Passed, 0 errors, 0 warnings, exit 0 |
| `npm run build` | Passed, 31 static pages generated |
| Route checks (`curl`) | All key routes HTTP 200 |
| `node scripts/verify-site.mjs` | **75/75 checks passed** |
| Image-load audit | Home 23/23, Portfolio 53/53, Studio 6/6, Academy 3/3, About 2/2 |
| Browser console | No unexpected errors |

The verification script checks navigation, hero carousel, palette application, founder image source, gallery counts and uniqueness, filtering, lightbox keyboard/swipe, contact review and WhatsApp URL, all routes, illustration labelling, responsive overflow and image loading.

## 14. Remaining issues

- Final course fees, schedules, durations, instructor details and any testimonials still require confirmation from the business; they are intentionally omitted rather than invented.
- This session's model could not directly view rendered images, so visual assessment used the earlier recorded visual review plus automated layout, palette, overflow and screenshot-analysis checks. Contact sheets and full-page screenshots are saved in the project for human review.
- No deployment, database, auth, payments, LMS or admin area was added, per scope.

## 15. Start locally

```bash
cd /home/eazyway/projects/write-with-light
npm install
npm run dev
```

Open `http://localhost:3000`. Production equivalent: `npm run build && npm run start -- -p 3000`.
