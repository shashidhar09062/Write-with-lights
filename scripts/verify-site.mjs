import { chromium } from "playwright";
import fs from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = process.env.SCREENSHOT_DIR ?? "/home/eazyway/projects/write-with-light/reports/screenshots";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
const results = [];
const consoleErrors = [];

function check(label, condition, detail = "") {
  const ok = Boolean(condition);
  results.push({ label, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${detail ? ` — ${detail}` : ""}`);
}

async function openPage(path, width = 1440, height = 900) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(`${path}: ${msg.text()}`);
  });
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  return page;
}

async function settleImages(page) {
  await page.evaluate(() => {
    const style = document.createElement("style");
    style.textContent = "html{scroll-behavior:auto !important}";
    document.head.appendChild(style);
  });
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= height; y += 600) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(90);
  }
  await page.waitForTimeout(1200);
}

async function countImages(path) {
  const page = await openPage(path);
  await settleImages(page);
  const stats = await page.evaluate(() => {
    const imgs = Array.from(document.images);
    return {
      total: imgs.length,
      loaded: imgs.filter((i) => i.complete && i.naturalWidth > 0).length,
      failed: imgs.filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.currentSrc || i.src).slice(0, 5),
    };
  });
  await page.close();
  return stats;
}

// ---------- Home ----------
let page = await openPage("/");
check("home: title", (await page.title()).includes("WRITE WITH LIGHT"));
check("home: h1 visible", await page.locator("h1").first().isVisible());
check("home: navigation links", (await page.locator('nav[aria-label="Primary"] a').count()) >= 6);
check("home: footer visible", await page.locator("footer").first().isVisible());

const heroImg = page.locator('section[aria-label="Featured photography"] img').first();
await heroImg.waitFor({ state: "visible" });
check("home: hero photograph loaded", await heroImg.evaluate((img) => img.complete && img.naturalWidth > 0));

const tabBefore = await page.locator('[role="tab"][aria-selected="true"]').first().getAttribute("aria-label");
await page.locator('button[aria-label="Next featured photograph"]').click();
const tabAfter = await page.locator('[role="tab"][aria-selected="true"]').first().getAttribute("aria-label");
check("home: hero carousel advances", tabBefore !== tabAfter, `${tabBefore} -> ${tabAfter}`);

for (const text of [
  "We keep the feeling",
  "Selected Work",
  "The Studio",
  "The Academy",
  "Practices built on craft",
  "Collections worth remembering",
  "Teaching the craft",
  "Girish Payani",
  "Follow the Light",
  "Have a story to light",
]) {
  check(`home: section "${text}"`, (await page.getByText(text, { exact: false }).count()) > 0);
}

const introBg = await page.locator("section").filter({ hasText: "We keep the feeling" }).first().evaluate((el) => getComputedStyle(el).backgroundColor);
check("home: warm editorial surface applied", introBg === "rgb(238, 228, 211)", introBg);

const founderSrc = await page.locator('section[aria-labelledby="homepage-founder"] img').first().getAttribute("src");
check("home: real founder photograph", Boolean(founderSrc && decodeURIComponent(founderSrc).includes("/photos/founder/")), founderSrc || "");
await page.close();

// ---------- Portfolio ----------
page = await openPage("/portfolio");
const allCount = await page.locator('button[aria-label^="Open photograph"]').count();
check("portfolio: complete gallery count", allCount === 53, `${allCount} photographs`);
const uniqueSrcs = await page.locator('button[aria-label^="Open photograph"] img').evaluateAll((imgs) => new Set(imgs.map((i) => i.getAttribute("src"))).size);
check("portfolio: no duplicate photographs", uniqueSrcs === allCount, `${uniqueSrcs} unique sources`);

await page.getByRole("button", { name: "Fashion", exact: true }).click();
const filtered = await page.locator('button[aria-label^="Open photograph"]').count();
check("portfolio: category filter", filtered === 13, `${allCount} -> ${filtered}`);

await page.locator('button[aria-label^="Open photograph"]').first().click();
check("portfolio: lightbox opens", await page.locator('[aria-label="Photography photo viewer"]').isVisible());
await page.keyboard.press("ArrowRight");
check("portfolio: lightbox keyboard navigation", await page.locator('[aria-label="Photography photo viewer"]').isVisible());
await page.keyboard.press("Escape");
check("portfolio: lightbox closes on Escape", (await page.locator('[aria-label="Photography photo viewer"]').count()) === 0);
await page.close();

// ---------- Category counts ----------
const expectedCounts = { weddings: 12, "pre-weddings": 11, portraits: 16, fashion: 13, events: 1 };
for (const [slug, expected] of Object.entries(expectedCounts)) {
  const p = await openPage(`/portfolio/${slug}`);
  const count = await p.locator('button[aria-label^="Open photograph"]').count();
  check(`portfolio/${slug}: accurate count`, count === expected, `${count} (expected ${expected})`);
  const label = await p.getByText(`${expected} photographs`, { exact: false }).count();
  check(`portfolio/${slug}: count label`, label > 0);
  await p.close();
}

// ---------- Contact ----------
page = await openPage("/contact");
check("contact: form present", await page.locator("form[aria-label='Photography enquiry form']").isVisible());
await page.locator("#enquiry-full-name").fill("Asha Rao");
await page.locator("#enquiry-phone").fill("+91 82087 16150");
await page.locator("#enquiry-type").selectOption("wedding");
await page.locator("#enquiry-message").fill("We are planning a wedding in Vijayapura and would like details.");
await page.getByRole("button", { name: "Review Enquiry" }).click();
check("contact: review step", await page.getByText("Review your message").isVisible());
await page.evaluate(() => {
  window.__waOpened = null;
  window.open = (url) => {
    window.__waOpened = url;
    return null;
  };
});
await page.getByRole("button", { name: "Send via WhatsApp" }).click();
const waHref = await page.evaluate(() => window.__waOpened);
check("contact: WhatsApp deep link", Boolean(waHref && waHref.startsWith("https://wa.me/918208716150?text=")), (waHref || "").slice(0, 60));
check("contact: Instagram link present", (await page.locator('a[href="https://www.instagram.com/write_with_light_/"]').count()) > 0);
await page.close();

// ---------- Academy / Studio / About / Legal ----------
for (const route of ["/studio", "/academy", "/academy/courses", "/about", "/privacy-policy", "/terms-and-conditions"]) {
  const p = await openPage(route);
  check(`route ${route}: h1`, await p.locator("h1").first().isVisible());
  await p.close();
}

page = await openPage("/academy");
const illustrationCaptions = await page.getByText("Illustration —", { exact: false }).count();
check("academy: illustrations explicitly labelled", illustrationCaptions >= 3, `${illustrationCaptions} captions`);
await page.close();

// ---------- Mobile ----------
page = await openPage("/", 375, 812);
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
check("mobile 375: no horizontal overflow", overflow === 0, `overflow=${overflow}px`);
await page.locator('button[aria-label="Open navigation menu"]').click();
check("mobile 375: menu opens", await page.locator('nav[aria-label="Mobile"]').isVisible());
await page.locator('nav[aria-label="Mobile"] a[href="/academy"]').click();
await page.waitForURL("**/academy");
check("mobile 375: menu navigation", page.url().endsWith("/academy"));
await page.close();

// ---------- Responsive overflow at all target widths ----------
for (const width of [390, 768, 1440, 1920]) {
  for (const route of ["/", "/portfolio", "/studio", "/academy", "/contact"]) {
    const p = await openPage(route, width, 900);
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check(`responsive ${width}px ${route}: no overflow`, ov === 0, `overflow=${ov}px`);
    await p.close();
  }
}

// ---------- Mobile lightbox swipe ----------
const touchContext = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const tp = await touchContext.newPage();
await tp.goto(BASE + "/portfolio", { waitUntil: "networkidle" });
await tp.locator('button[aria-label^="Open photograph"]').first().click();
const swipeBefore = await tp.locator('[aria-label="Photography photo viewer"] img').first().getAttribute("src");
await tp.evaluate(() => {
  const el = document.querySelector('[aria-label="Photography photo viewer"] img');
  if (!el) return;
  const start = new Touch({ identifier: 1, target: el, clientX: 320, clientY: 400 });
  const end = new Touch({ identifier: 1, target: el, clientX: 80, clientY: 400 });
  el.dispatchEvent(new TouchEvent("touchstart", { touches: [start], targetTouches: [start], changedTouches: [start], bubbles: true }));
  el.dispatchEvent(new TouchEvent("touchend", { touches: [], targetTouches: [], changedTouches: [end], bubbles: true }));
});
await tp.waitForTimeout(400);
const swipeAfter = await tp.locator('[aria-label="Photography photo viewer"] img').first().getAttribute("src");
check("mobile lightbox: swipe navigates", swipeBefore !== swipeAfter);
await touchContext.close();

// ---------- Image loading ----------
for (const [route, label] of [
  ["/", "home"],
  ["/portfolio", "portfolio"],
  ["/studio", "studio"],
  ["/academy", "academy"],
  ["/about", "about"],
]) {
  const stats = await countImages(route);
  check(`${label}: all images load`, stats.loaded === stats.total, `${stats.loaded}/${stats.total}${stats.failed.length ? " failed=" + stats.failed.join(" | ") : ""}`);
}

// ---------- Screenshots ----------
for (const [name, route, width, height, full] of [
  ["home-390", "/", 390, 844, true],
  ["home-768", "/", 768, 1024, true],
  ["home-1440", "/", 1440, 900, true],
  ["home-1920", "/", 1920, 1080, true],
  ["portfolio-1440", "/portfolio", 1440, 900, false],
  ["studio-1440", "/studio", 1440, 900, true],
  ["academy-1440", "/academy", 1440, 900, true],
  ["courses-1440", "/academy/courses", 1440, 900, true],
  ["contact-1440", "/contact", 1440, 900, true],
  ["about-1440", "/about", 1440, 900, true],
]) {
  const p = await openPage(route, width, height);
  await settleImages(p);
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${OUT}/${name}.png`, fullPage: full });
  await p.close();
}

// ---------- Console ----------
const unexpected = consoleErrors.filter((e) => !e.includes("404"));
check("browser console: no unexpected errors", unexpected.length === 0, unexpected.slice(0, 3).join(" | "));

await browser.close();

const passed = results.filter((r) => r.ok).length;
console.log(`\n--- ${passed}/${results.length} CHECKS PASSED ---`);
if (passed !== results.length) process.exitCode = 1;
