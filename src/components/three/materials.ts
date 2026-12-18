import * as THREE from "three";

// Shared matte "clay" materials. Created once per module so every mesh reuses them.
const clay = (color: string, roughness = 0.78) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0 });

export const M = {
  indigo: clay("#30318f", 0.7),
  indigoDeep: clay("#232470", 0.7),
  navy: clay("#1b1d55", 0.75),
  gold: clay("#ffcb05", 0.6),
  sun: clay("#ffe23a", 0.6),
  goldDeep: clay("#e9a800", 0.6),
  mist: clay("#b9bdf3"),
  lavender: clay("#e6e7ff"),
  paper: clay("#fffdf6", 0.9),
  white: clay("#ffffff", 0.85),
  coral: clay("#f2876b"),
  wood: clay("#c98d5a", 0.72),
  woodDark: clay("#a86e41", 0.75),
  woodLight: clay("#ddb084", 0.75),
  graphite: clay("#3a3a48", 0.5),
  metal: new THREE.MeshStandardMaterial({ color: "#c9cbe0", roughness: 0.35, metalness: 0.6 }),
  eraser: clay("#f4a3a8"),
  hair: clay("#1c1513", 0.62),
  eyeWhite: clay("#fbfaf7", 0.35),
  iris: clay("#2b1a12", 0.25),
  glint: new THREE.MeshBasicMaterial({ color: "#ffffff" }),
  mouth: clay("#7c2f2b", 0.6),
  brow: clay("#20160f", 0.7),
  blush: new THREE.MeshBasicMaterial({ color: "#ff8f8f", transparent: true, opacity: 0.22, depthWrite: false }),
  bulb: new THREE.MeshBasicMaterial({ color: "#fff3c4" }),
  ring: new THREE.MeshBasicMaterial({ color: "#30318f", transparent: true, opacity: 0.16, depthWrite: false }),
  ringGold: new THREE.MeshBasicMaterial({ color: "#e9a800", transparent: true, opacity: 0.35, depthWrite: false }),
};

export const skinMaterial = (color: string) => new THREE.MeshStandardMaterial({ color, roughness: 0.58, metalness: 0 });
export const skinShade = (color: string) => new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.88), roughness: 0.6 });

/** Lined notebook paper as a tiny canvas texture (generated locally, no downloads). */
export function linedPaperTexture() {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 160;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fffdf6";
  g.fillRect(0, 0, 128, 160);
  g.strokeStyle = "rgba(48,49,143,0.28)";
  g.lineWidth = 2;
  for (let y = 22; y < 160; y += 14) {
    g.beginPath();
    g.moveTo(8, y);
    g.lineTo(120, y);
    g.stroke();
  }
  g.strokeStyle = "rgba(242,135,107,0.5)";
  g.beginPath();
  g.moveTo(18, 0);
  g.lineTo(18, 160);
  g.stroke();
  // a few lines of "handwriting"
  g.strokeStyle = "rgba(40,40,70,0.55)";
  g.lineWidth = 1.6;
  for (let row = 0; row < 4; row++) {
    const y = 20 + row * 14;
    g.beginPath();
    g.moveTo(24, y);
    for (let x = 24; x < 96 - row * 9; x += 4) g.lineTo(x, y - 3 - Math.sin(x * 1.3 + row) * 2.5);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function printedPageTexture() {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 160;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fffdf6";
  g.fillRect(0, 0, 128, 160);
  g.fillStyle = "rgba(48,49,143,0.85)";
  g.fillRect(14, 14, 60, 7);
  g.fillStyle = "rgba(60,60,90,0.32)";
  for (let y = 32; y < 150; y += 9) {
    if (y > 70 && y < 104) continue;
    g.fillRect(14, y, 100 - ((y * 7) % 26), 4);
  }
  g.fillStyle = "rgba(255,203,5,0.75)";
  g.beginPath();
  g.arc(44, 87, 14, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "rgba(48,49,143,0.5)";
  g.fillRect(66, 76, 44, 22);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function woodTexture() {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const g = c.getContext("2d")!;
  g.fillStyle = "#c98d5a";
  g.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 46; i++) {
    const y = (i * 37) % 128;
    g.strokeStyle = `rgba(${i % 3 ? "150,95,52" : "225,175,125"},${0.18 + (i % 5) * 0.04})`;
    g.lineWidth = 1 + (i % 3);
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x / 60 + i) * 3);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function globeTexture() {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const g = c.getContext("2d")!;
  g.fillStyle = "#c9cdfb";
  g.fillRect(0, 0, 256, 128);
  g.fillStyle = "#30318f";
  const blobs: [number, number, number, number][] = [
    [40, 40, 26, 18], [60, 78, 14, 24], [120, 36, 30, 14], [132, 70, 16, 22], [150, 52, 12, 10], [196, 40, 26, 16], [210, 86, 18, 12], [96, 104, 22, 7],
  ];
  for (const [x, y, rx, ry] of blobs) {
    g.beginPath();
    g.ellipse(x, y, rx, ry, (x % 7) / 7, 0, Math.PI * 2);
    g.fill();
  }
  g.strokeStyle = "rgba(255,255,255,0.5)";
  g.lineWidth = 1;
  for (let x = 0; x < 256; x += 32) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, 128);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
