"use client";

import { SceneFrame } from "@/components/three/SceneFrame";

const load = () => import("@/components/three/StudyScene");

export function HeroScene() {
  return (
    <SceneFrame
      load={load}
      poster="/images/branding/hero-poster.webp"
      posterAlt=""
      label="Illustrated 3D scene: two students studying together at a wooden desk with books, a globe and a desk lamp, surrounded by floating learning objects."
      className="aspect-[1/0.92] w-full sm:aspect-[1/0.8] lg:aspect-auto lg:h-[min(78vh,760px)]"
    />
  );
}
