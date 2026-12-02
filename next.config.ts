import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components / Partial Prefetching are not yet reliable on the
  // Cloudflare Workers runtime (OpenNext warns and requests hang), and this
  // site does not use "use cache", cacheLife or any cache tags. Disabled for
  // the Workers deployment; the pages are prerendered statically at build time.
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Portfolio assets are pre-optimized to WebP at build time, so the default
    // Next.js optimizer (which needs a paid Cloudflare Images binding on
    // Workers) is replaced by a static loader for the OpenNext deployment.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    qualities: [80, 90],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};

export default nextConfig;
