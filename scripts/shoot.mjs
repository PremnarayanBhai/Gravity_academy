// Visual review helper: node scripts/shoot.mjs <path> <width>x<height> <out.png> [--full] [--wait=ms] [--selector=css] [--reduced] [--scale=n] [--scroll] [--cols=n]   (set BASE_URL to target another server)
import { chromium } from "@playwright/test";
import sharp from "sharp";

const [, , route = "/", size = "1440x900", out = "shot.png", ...flags] = process.argv;
const [width, height] = size.split("x").map(Number);
const opt = Object.fromEntries(flags.map((f) => { const s = f.replace(/^--/, ""); const i = s.indexOf("="); return i < 0 ? [s] : [s.slice(0, i), s.slice(i + 1)]; }).map(([k, v]) => [k, v ?? true]));
const base = process.env.BASE_URL ?? "http://localhost:3000";

const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: Number(opt.scale ?? 1), reducedMotion: opt.reduced ? "reduce" : "no-preference" });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
await page.goto(base + route, { waitUntil: "networkidle" });
if (opt.full) {
  // scroll through so whileInView reveals fire
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
}
await page.waitForTimeout(Number(opt.wait ?? 2500));
if (opt.scroll) {
  // Real viewport captures while scrolling (reveals fire naturally), combined into one contact sheet.
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const shots = [];
  for (let y = 0; y < total; y += Math.round(height * 0.92)) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await page.waitForTimeout(900);
    shots.push(await page.screenshot({ timeout: 120000 }));
  }
  const w = Math.round(width * Number(opt.scale ?? 1));
  const h = Math.round(height * Number(opt.scale ?? 1));
  const cols = Number(opt.cols ?? 6);
  const rows = Math.ceil(shots.length / cols);
  await sharp({ create: { width: cols * (w + 16), height: rows * (h + 16), channels: 3, background: "#777" } })
    .composite(shots.map((input, i) => ({ input, left: (i % cols) * (w + 16), top: Math.floor(i / cols) * (h + 16) })))
    .resize({ width: Math.min(cols * (w + 16), 2400) })
    .png()
    .toFile(out);
  console.log(JSON.stringify({ out, shots: shots.length, errors: errors.slice(0, 8) }));
  await browser.close();
  process.exit(0);
}
const target = opt.selector ? page.locator(opt.selector).first() : page;
await target.screenshot({ path: out, fullPage: !!opt.full && !opt.selector, timeout: 120000 });
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
console.log(JSON.stringify({ out, overflow, errors: errors.slice(0, 8) }));
await browser.close();
