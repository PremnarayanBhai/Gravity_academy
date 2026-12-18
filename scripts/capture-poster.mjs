// Renders the live hero scene once and saves it as the static poster used for first paint,
// reduced-motion users and WebGL fallback. Requires the dev/prod server on BASE_URL.
// Run: node scripts/capture-poster.mjs
import { chromium } from "@playwright/test";
import sharp from "sharp";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await page.goto(base + "/", { waitUntil: "networkidle" });
await page.waitForSelector("canvas", { timeout: 60000 });
await page.waitForTimeout(7000);
const dataUrl = await page.evaluate(
  () =>
    new Promise((resolve) =>
      // Runs after R3F's own frame callback, while the drawing buffer is still intact.
      requestAnimationFrame(() => resolve(document.querySelector("canvas").toDataURL("image/png"))),
    ),
);
const png = Buffer.from(dataUrl.split(",")[1], "base64");
const meta = await sharp(png).metadata();
await sharp(png).resize({ width: Math.min(1200, meta.width) }).webp({ quality: 84, alphaQuality: 90 }).toFile("public/images/branding/hero-poster.webp");
console.log("poster saved", meta.width, meta.height);
await browser.close();
