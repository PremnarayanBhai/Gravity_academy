// Crops the real photographs out of the supplied mobile screenshots (references/ is never modified).
// Run: node scripts/process-images.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const SRC = "references";
const OUT = "public/images";

// Crop boxes measured on the 720x1600 screenshots: they exclude status bar, browser chrome,
// Justdial/Google viewer controls, floating like/flag icons and bottom action buttons.
const jobs = [
  { src: "3.jpg", dir: "faculty", name: "faculty-portrait", box: { left: 0, top: 392, width: 720, height: 690 } },
  { src: "1.jpg", dir: "academy", name: "classroom-learning", box: { left: 0, top: 392, width: 720, height: 690 } },
  { src: "8.jpg", dir: "gallery", name: "students-classroom", box: { left: 0, top: 552, width: 720, height: 530 } },
  { src: "7.jpg", dir: "gallery", name: "academy-entrance", box: { left: 0, top: 552, width: 720, height: 530 } },
];

for (const job of jobs) {
  await mkdir(path.join(OUT, job.dir), { recursive: true });
  const base = sharp(path.join(SRC, job.src)).extract(job.box).sharpen({ sigma: 0.6 });
  const target = path.join(OUT, job.dir, job.name);
  await base.clone().webp({ quality: 86 }).toFile(`${target}.webp`);
  // Tiny blurred placeholder for next/image
  const blur = await base.clone().resize(16).webp({ quality: 40 }).toBuffer();
  console.log(job.name, `data:image/webp;base64,${blur.toString("base64")}`);
}
