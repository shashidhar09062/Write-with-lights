/**
 * Static image loader for Cloudflare Workers.
 *
 * The portfolio assets are already optimized at build time into WebP
 * derivatives (see scripts/optimize-images.mjs). Next.js' default optimizer
 * requires a Cloudflare Images binding, so instead this loader resolves the
 * pre-generated variant directly from the static asset bundle.
 *
 * Display requests use the 1600px variant; larger render targets (hero and
 * lightbox on high-density screens) use the 3000px "-full" variant.
 */
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  if (!src.endsWith(".webp") || src.endsWith("-full.webp")) {
    return src;
  }

  const resolved = width >= 1600 ? src.replace(/\.webp$/, "-full.webp") : src;
  // Filenames contain spaces (founder/academy exports); encode them so the
  // srcset candidate list stays parseable by browsers.
  return encodeURI(resolved);
}
