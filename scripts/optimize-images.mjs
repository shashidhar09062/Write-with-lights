#!/usr/bin/env node
/**
 * Generates web-ready WebP derivatives for the photography manifest.
 *
 * Originals in /photos are read-only inputs and are never modified. Output goes
 * to /public/photos, which is what ships as static assets in the Worker bundle.
 *
 * Two variants are produced per included photograph, both with the original
 * aspect ratio and orientation preserved:
 *   <stem>.webp       - 1600px long edge, quality 82 (galleries, cards)
 *   <stem>-full.webp  - 3000px long edge, quality 86 (hero, lightbox)
 *
 * The seven originals documented in EXCLUDED_ORIGINALS in src/data/photos.ts
 * are byte-identical duplicates (or the cross-category events duplicate) and
 * are not published, so they are skipped here as well.
 */
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, "photos");
const OUTPUT_DIR = path.join(ROOT, "public", "photos");
const DISPLAY_EDGE = 1600;
const FULL_EDGE = 3000;
const DISPLAY_QUALITY = 82;
const FULL_QUALITY = 86;

// Mirrors EXCLUDED_ORIGINALS in src/data/photos.ts.
const EXCLUDED = new Set([
  "weddings/IMG_2684.JPG (1).jpeg",
  "weddings/IMG_2689.JPG (1).jpeg",
  "weddings/IMG_3176.JPG (1).jpeg",
  "pre-weddings/IMG_2193.JPG (1).jpeg",
  "pre-weddings/IMG_3001.JPG (1).jpeg",
  "pre-weddings/IMG_3007.JPG (1).jpeg",
  "weddings/IMG_2689.JPG.jpeg",
]);

const IMAGE_EXTENSIONS = new Set([".jpeg", ".jpg", ".png"]);

function outputStem(filename) {
  return filename.replace(/\.[^.]+$/, "");
}

async function variant(source, destination, edge, quality) {
  await sharp(source, { failOn: "none" })
    .rotate() // honour EXIF orientation; all current originals are orientation 1
    .resize({
      width: edge,
      height: edge,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality, effort: 6, smartSubsample: true })
    .toFile(destination);
}

async function main() {
  const started = Date.now();
  await fs.rm(OUTPUT_DIR, { recursive: true, force: true });

  const categories = (await fs.readdir(SOURCE_DIR, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  const results = [];
  let skipped = 0;

  for (const category of categories) {
    const sourceCategory = path.join(SOURCE_DIR, category);
    const outputCategory = path.join(OUTPUT_DIR, category);
    const files = (await fs.readdir(sourceCategory)).sort();

    for (const filename of files) {
      const extension = path.extname(filename).toLowerCase();
      if (!IMAGE_EXTENSIONS.has(extension)) continue;

      const key = `${category}/${filename}`;
      if (EXCLUDED.has(key)) {
        skipped += 1;
        continue;
      }

      const source = path.join(sourceCategory, filename);
      const stem = outputStem(filename);
      const display = path.join(outputCategory, `${stem}.webp`);
      const full = path.join(outputCategory, `${stem}-full.webp`);

      await fs.mkdir(outputCategory, { recursive: true });
      await variant(source, display, DISPLAY_EDGE, DISPLAY_QUALITY);
      await variant(source, full, FULL_EDGE, FULL_QUALITY);

      const [sourceInfo, displayInfo, fullInfo] = await Promise.all([
        fs.stat(source),
        fs.stat(display),
        fs.stat(full),
      ]);
      const metadata = await sharp(full).metadata();

      results.push({
        key,
        sourceBytes: sourceInfo.size,
        displayBytes: displayInfo.size,
        fullBytes: fullInfo.size,
        width: metadata.width,
        height: metadata.height,
        display: path.relative(ROOT, display),
        full: path.relative(ROOT, full),
      });
      console.log(
        `${key}  ${(sourceInfo.size / 1048576).toFixed(1)} MiB -> ` +
          `${(displayInfo.size / 1024).toFixed(0)} KiB + ${(fullInfo.size / 1024).toFixed(0)} KiB ` +
          `(${metadata.width}x${metadata.height})`,
      );
    }
  }

  const totals = results.reduce(
    (accumulator, item) => ({
      sourceBytes: accumulator.sourceBytes + item.sourceBytes,
      outputBytes: accumulator.outputBytes + item.displayBytes + item.fullBytes,
    }),
    { sourceBytes: 0, outputBytes: 0 },
  );

  await fs.mkdir(path.join(ROOT, "reports", "logs"), { recursive: true });
  await fs.writeFile(
    path.join(ROOT, "reports", "logs", "optimized-images.json"),
    `${JSON.stringify({ generatedAt: new Date().toISOString(), totals, images: results }, null, 2)}\n`,
  );

  console.log(
    `\n${results.length} photographs optimized, ${skipped} excluded duplicates skipped.`,
  );
  console.log(
    `Source: ${(totals.sourceBytes / 1048576).toFixed(1)} MiB -> ` +
      `Web output: ${(totals.outputBytes / 1048576).toFixed(1)} MiB ` +
      `in ${results.length * 2} files (${((Date.now() - started) / 1000).toFixed(1)}s).`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
