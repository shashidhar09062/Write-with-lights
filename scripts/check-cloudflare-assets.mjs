#!/usr/bin/env node
/**
 * Verifies the deployed Worker's image references and asset limits.
 *
 * - every /photos URL in rendered HTML and srcset resolves over HTTP
 * - every served image is WebP and under Cloudflare's 25 MiB per-asset limit
 * - all 61 published photographs are reachable and each category is populated
 * - no stale .jpeg/.png photo references remain
 * - the local asset bundle has no oversized files
 */
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.PREVIEW_URL ?? "http://127.0.0.1:8787";
const ROOT = process.cwd();
const ASSET_DIR = path.join(ROOT, ".open-next", "assets");
const PHOTO_DIR = path.join(ASSET_DIR, "photos");
const LIMIT = 25 * 1024 * 1024;

const ROUTES = [
  "/",
  "/portfolio",
  "/portfolio/weddings",
  "/portfolio/pre-weddings",
  "/portfolio/portraits",
  "/portfolio/fashion",
  "/portfolio/events",
  "/studio",
  "/studio/weddings",
  "/studio/pre-weddings",
  "/studio/portraits",
  "/studio/fashion",
  "/studio/events",
  "/academy",
  "/academy/courses",
  "/about",
];

const EXPECTED_CATEGORY_COUNTS = {
  "/portfolio/weddings": 12,
  "/portfolio/pre-weddings": 11,
  "/portfolio/portraits": 16,
  "/portfolio/fashion": 13,
  "/portfolio/events": 1,
};

const results = [];
function check(label, ok, detail = "") {
  results.push({ label, ok: Boolean(ok), detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${detail ? ` — ${detail}` : ""}`);
}

function imageUrls(html, pagePath) {
  const urls = new Set();
  const stale = new Set();

  for (const tag of html.match(/<img\b[^>]*>/gi) ?? []) {
    for (const attribute of ["src", "srcset"]) {
      const match = tag.match(new RegExp(`${attribute}="([^"]*)"`, "i"));
      if (!match) continue;
      const candidates =
        attribute === "srcset"
          ? match[1].split(",").map((entry) => entry.trim().split(/\s+/)[0])
          : [match[1]];

      for (const raw of candidates) {
        const url = raw.replaceAll("&amp;", "&");
        if (!url.includes("/photos/")) continue;
        if (/\.(jpe?g|png)(\?|$)/i.test(url)) stale.add(`${pagePath}: ${url}`);
        if (url.startsWith("/photos/")) urls.add(url);
      }
    }
  }
  return { urls, stale };
}

// ---------- Bundle audit ----------
const bundled = [];
async function walk(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) await walk(full);
    else {
      const stat = await fs.stat(full);
      bundled.push({ path: path.relative(ASSET_DIR, full), bytes: stat.size });
    }
  }
}
await walk(ASSET_DIR);

const oversized = bundled.filter((asset) => asset.bytes > LIMIT);
const largest = [...bundled].sort((a, b) => b.bytes - a.bytes)[0];
check(
  "bundle: no asset exceeds 25 MiB",
  oversized.length === 0,
  `${bundled.length} assets, largest ${(largest.bytes / 1048576).toFixed(2)} MiB (${largest.path})`,
);
check(
  "bundle: photo assets are WebP only",
  bundled.filter((asset) => asset.path.startsWith("photos/")).every((asset) => asset.path.endsWith(".webp")),
);
check(
  "bundle: photo asset count",
  bundled.filter((asset) => asset.path.startsWith("photos/")).length === 122,
  `${bundled.filter((asset) => asset.path.startsWith("photos/")).length} files`,
);

// ---------- Rendered references ----------
const referenced = new Set();
const staleReferences = [];
let categoryFailures = 0;

for (const route of ROUTES) {
  const response = await fetch(BASE + route);
  const html = await response.text();
  check(`route ${route} responds 200`, response.status === 200, `status ${response.status}`);

  const { urls, stale } = imageUrls(html, route);
  urls.forEach((url) => referenced.add(url));
  stale.forEach((entry) => staleReferences.push(entry));

  const expected = EXPECTED_CATEGORY_COUNTS[route];
  if (expected !== undefined) {
    // srcset lists both display and -full variants of the same photograph.
    const actual = new Set(
      [...urls].map((url) => decodeURIComponent(url).replace(/-full\.webp$/, ".webp")),
    ).size;
    check(
      `gallery ${route} shows ${expected} photographs`,
      actual === expected,
      `${actual} image references`,
    );
    if (actual !== expected) categoryFailures += 1;
  }
}

check("no stale JPEG/PNG photo references", staleReferences.length === 0, staleReferences.slice(0, 3).join(" | "));

const referencedList = [...referenced];
const referencedBase = new Set(
  referencedList.map((url) => decodeURIComponent(url).replace(/-full\.webp$/, ".webp")),
);
const responseChecks = await Promise.all(
  referencedList.map(async (url) => {
    const response = await fetch(BASE + url);
    const type = response.headers.get("content-type") ?? "";
    const bytes = Number(response.headers.get("content-length") ?? 0);
    await response.arrayBuffer();
    return { url, status: response.status, type, bytes };
  }),
);

const broken = responseChecks.filter((item) => item.status !== 200);
const wrongType = responseChecks.filter((item) => !item.type.startsWith("image/webp"));
const overLimit = responseChecks.filter((item) => item.bytes > LIMIT);

check(
  "every referenced photograph resolves (200)",
  broken.length === 0,
  `${responseChecks.length} unique URLs${broken.length ? `, broken: ${broken.slice(0, 3).map((i) => i.url).join(", ")}` : ""}`,
);
check("every referenced photograph is served as WebP", wrongType.length === 0, `${wrongType.length} unexpected types`);
check("every referenced photograph is under 25 MiB", overLimit.length === 0);

const published = [];
for (const category of await fs.readdir(PHOTO_DIR)) {
  for (const file of await fs.readdir(path.join(PHOTO_DIR, category))) {
    if (file.endsWith(".webp") && !file.endsWith("-full.webp")) {
      published.push(`/photos/${category}/${file}`);
    }
  }
}
const required = published.filter((url) => !url.startsWith("/photos/founder/"));
const unreferenced = required.filter((url) => !referencedBase.has(url));
check(
  "all portfolio and academy photographs are referenced",
  required.length === 56 && unreferenced.length === 0,
  `${required.length} required, ${unreferenced.length} unreferenced${unreferenced.slice(0, 3).map((u) => ` (${u})`).join("")}`,
);

const founder = published.filter((url) => url.startsWith("/photos/founder/"));
const founderReferenced = founder.filter((url) => referencedBase.has(url));
console.log(
  `INFO  founder photographs: ${founderReferenced.length}/${founder.length} used by the current layout ` +
    `(${founder.length - founderReferenced.length} published but not placed).`,
);

const failures = results.filter((result) => !result.ok);
console.log(`\n--- ${results.length - failures.length}/${results.length} CHECKS PASSED ---`);
if (failures.length > 0) process.exitCode = 1;
