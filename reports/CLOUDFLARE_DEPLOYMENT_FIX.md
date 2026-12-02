# Cloudflare Workers deployment fix — image asset audit

Date: 2026-12-02
Project: `write-with-light` (Next.js 16.4.6)
Adapter: `@opennextjs/cloudflare` 1.20.18, Wrangler 4.170.0

## Outcome

The 25 MiB per-asset deployment failure is resolved. The Cloudflare Worker bundle
now contains 157 assets totaling **33.63 MiB**, the largest being **1.83 MiB**
(`photos/pre-weddings/IMG_3007.JPG-full.webp`). **Zero assets exceed 25 MiB.**

The site was built, adapted with OpenNext, served by the local Workers runtime
(`wrangler dev`, workerd), and exercised with HTTP and browser checks. It has
**not** been uploaded to Cloudflare in this session (no credentials were used).
"Ready" below means ready to run `npm run deploy`, not already deployed.

## Root cause

`photos/` held 68 camera originals (1.1 GiB) and `public/photos/` held a second
full-resolution copy of 68 files (1.03 GiB). Wrangler uploads everything under
`public/` as Worker static assets, so all 68 originals were bundled. Eleven of
them exceeded Cloudflare's 25 MiB limit, including the reported
`photos/fashion/IMG_2518.JPG.jpeg` at 25.66 MiB (26,904,970 bytes).

`next/image` was configured with the default optimizer, which runs at request
time and does not reduce the size of the source files placed in the bundle.
Additionally, the repository contained **no** `wrangler.jsonc`,
`open-next.config.ts`, `@opennextjs/cloudflare`, or Wrangler dependency — the
OpenNext integration described in the request was absent from the checkout. It
was created as part of this fix.

## Oversized bundled files found (11)

These were the files in the old `public/photos/` bundle over 25 MiB. All still
exist byte-for-byte in `photos/`.

| Original | Size | Dimensions | New full WebP |
| --- | ---: | --- | ---: |
| `photos/pre-weddings/IMG_2998.JPG.jpeg` | 46.41 MiB | 5760×8640 | 1104 KiB |
| `photos/pre-weddings/IMG_2996.JPG.jpeg` | 36.49 MiB | 5760×8640 | 950 KiB |
| `photos/fashion/IMG_2537.JPG.jpeg` | 32.36 MiB | 5760×8640 | 975 KiB |
| `photos/pre-weddings/IMG_3002.JPG.jpeg` | 30.63 MiB | 5733×8600 | 641 KiB |
| `photos/weddings/IMG_3183.JPG.jpeg` | 30.51 MiB | 5760×8640 | 673 KiB |
| `photos/pre-weddings/IMG_3003.JPG.jpeg` | 30.37 MiB | 5760×8640 | 714 KiB |
| `photos/weddings/IMG_3186.JPG.jpeg` | 29.94 MiB | 5760×8640 | 1082 KiB |
| `photos/pre-weddings/IMG_2994.JPG.jpeg` | 27.49 MiB | 5760×8640 | 711 KiB |
| `photos/weddings/IMG_3177.JPG.jpeg` | 26.96 MiB | 5760×8640 | 736 KiB |
| `photos/fashion/IMG_2518.JPG.jpeg` | 25.66 MiB | 5373×8060 | 680 KiB |
| `photos/fashion/IMG_2539.JPG.jpeg` | 25.51 MiB | 5487×8231 | 898 KiB |

The other large originals were below 25 MiB but still 1.3–24.6 MiB each and were
equally unsuitable for a web bundle, so all 61 included photographs were
converted rather than only the eleven failures.

## Optimized assets created

`scripts/optimize-images.mjs` (new, run with `npm run images:optimize`) reads
`photos/` and writes to `public/photos/`:

- `<stem>.webp` — 1600 px long edge, WebP quality 82 (galleries, cards, studio rows)
- `<stem>-full.webp` — 3000 px long edge, WebP quality 86 (hero, high-DPI lightbox)
- `fit: inside` with `withoutEnlargement: true` → no cropping and no upscaling
- EXIF rotation applied (`rotate()`); all current originals have orientation 1
- ICC/sRGB conversion by sharp; no faces or subjects cropped

Totals: **61 photographs**, 122 files, source **944.6 MiB → 32.5 MiB**.
Per category: weddings 12, pre-weddings 11, portraits 16, fashion 13, events 1,
founder 5, academy 3.

The seven originals documented in `EXCLUDED_ORIGINALS` (six `" (1)."` duplicates
and `weddings/IMG_2689.JPG.jpeg`, byte-identical to the events photograph) are
not published. They remain untouched in `photos/`.

## References changed

- `src/data/photos.ts` — `src` now resolves to `/photos/<identifier-without-last-ext>.webp`;
  `photoSrc()` fallback follows the same rule. `originalLocation`, dimensions and
  metadata still describe the originals.
- `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/studio/page.tsx`,
  `src/app/academy/courses/page.tsx`, `src/data/courses.ts` — hardcoded
  `/photos/*.jpeg|.png` fallbacks and course images updated to `.webp`.
- `src/lib/image-loader.ts` (new) — custom loader selects the 1600 or 3000 px
  variant and percent-encodes filenames containing spaces. Percent-encoding was
  required because unencoded spaces broke `srcset` candidate parsing for the
  founder and academy images.
- `next.config.ts` — `images.loader: "custom"`, `loaderFile`, `qualities: [80, 90]`.
  Avoids the paid Cloudflare Images binding. Also disabled `cacheComponents` and
  `partialPrefetching`; see "Cloudflare configuration" below.
- `public/photos/**` — the full-resolution JPEG/PNG copies were removed and
  replaced by the 122 WebP derivatives (originals remain in `photos/`).

## Cloudflare configuration added

Because none existed in the checkout:

- `wrangler.jsonc` — Worker `write-with-light`, `main: .open-next/worker.js`,
  assets directory `.open-next/assets` bound as `ASSETS`, self-reference service,
  `nodejs_compat`, `global_fetch_strictly_public`, compatibility date 2026-11-25.
- `open-next.config.ts` — `defineCloudflareConfig({})`; no R2/KV cache needed for
  the fully prerendered site.
- `package.json` — added `images:optimize`, `build:cloudflare`, `preview`,
  `deploy`; existing `dev`, `build`, `start` unchanged.
- devDependencies — `@opennextjs/cloudflare@^1.20.18`, `wrangler@^4.170.0`.
- `.gitignore` — `.open-next/`, `.wrangler/`, `.dev.vars*`.

### Cache Components disabled (required for runtime correctness)

The first Workers preview returned HTTP 500 for every page with
`cacheComponents: true`: workerd logs showed hung requests and
"The promise was created by a request that has since ended". OpenNext itself
warns that Cache Components are not fully supported on Cloudflare. The app uses
no `"use cache"`, `cacheLife`, `cacheTag` or `revalidateTag`, so both
`cacheComponents` and its dependent `partialPrefetching` were set to `false`.
Pages remain statically prerendered; 31 routes still build. This is a Next.js
runtime config change, not a change to the Cloudflare deployment architecture.

## Verification results (actually run)

| Check | Command | Result |
| --- | --- | --- |
| TypeScript | `npx tsc --noEmit` | PASS, exit 0 |
| Next production build | `npm run build` | PASS, 31 pages, exit 0 |
| OpenNext Cloudflare build | `npm run build:cloudflare` | PASS, `.open-next/worker.js` created |
| Wrangler deployment validation | `npx wrangler deploy --dry-run` | PASS, exit 0, 5.3 MiB upload / 1.09 MiB gzip |
| Bundle asset size audit | `node scripts/check-cloudflare-assets.mjs` | 157 assets, max 1.83 MiB, 0 over 25 MiB |
| Asset + reference checks | same script against `wrangler dev` | **29/29 PASS** |
| Local Workers preview | `npx wrangler dev --port 8787` | Ready; all audited routes 200 |
| Browser suite | `BASE_URL=http://127.0.0.1:8787 node scripts/verify-site.mjs` | **75/75 PASS** |
| Original file integrity | SHA-256 before/after | **68/68 identical** |

Browser suite coverage includes: hero carousel, 53-photo portfolio with all five
category counts (12/11/16/13/1), lightbox keyboard and swipe, all images loading
(23/23 home, 53/53 portfolio, 6/6 studio, 3/3 academy, 2/2 about), five viewport
widths without horizontal overflow, contact/WhatsApp flow, and zero unexpected
console errors.

Image-specific checks: 116 unique rendered image URLs all returned 200 with
`Content-Type: image/webp`; no stale `.jpeg`/`.png` photo references in rendered
HTML; all 56 portfolio and academy photographs are referenced (53 portfolio +
3 academy); the 3 academy illustrations and every category resolve.

Logs: `reports/logs/{typecheck-cloudflare,build-cloudflare,opennext-build,cloudflare-asset-check,browser-verification-cloudflare,wrangler-dry-run,wrangler-dev,optimize-images}.txt`,
SHA-256 lists `reports/logs/originals-sha256-{before,after}.txt`, and per-image
derivative stats `reports/logs/optimized-images.json`.
Cloudflare-preview screenshots: `reports/screenshots-cloudflare/`.

## Original preservation

All 68 files in `photos/` are unchanged: the before/after SHA-256 manifests are
identical. No original was deleted, renamed, overwritten, cropped or recompressed.
Only duplicate copies under `public/` were replaced with derived WebP files.

## Caveats / notes

- **Not deployed.** No Cloudflare credentials or account were used. The deployment
  is validated by `wrangler deploy --dry-run` and by serving the exact
  `.open-next` output in local workerd. Actual remote deployment still requires
  authentication and `npm run deploy`.
- Three founder photographs remain published but are not placed by the current
  layout (pre-existing design: the site uses the featured founder portrait plus
  one about-page portrait). This is not a broken reference.
- `npm install` reported 10 pre-existing transitive vulnerabilities. Per
  instruction, no `npm audit fix` (especially not `--force`) or dependency
  upgrades were performed.
- Next prints a warning that it ignored a `package-lock.json` outside the repo
  (`/home/eazyway`); it does not affect the build.
- Deployment readiness depends on the Cloudflare account having the
  `write-with-light` Worker name available (or editing `name` in `wrangler.jsonc`).
