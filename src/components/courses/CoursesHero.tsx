"use client";

import { ArrowDown } from "lucide-react";
import { academy } from "@/data/academy";
import { SceneFrame } from "@/components/three/SceneFrame";

const load = () => import("@/components/three/CoursesScene");

export function CoursesHero() {
  return (
    <section className="relative overflow-hidden bg-lavender pt-28 lg:pt-32" aria-labelledby="courses-title">
      <svg className="pointer-events-none absolute -right-40 -bottom-40 h-[720px] w-[720px] text-brand/10" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1 4" />
      </svg>
      <div className="container-page relative grid items-center gap-6 pb-10 lg:grid-cols-2 lg:pb-16">
        <div>
          <p className="eyebrow">Courses · {academy.boards.join(" · ")}</p>
          <h1 id="courses-title" className="mt-5 text-5xl leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-7xl">
            Every Stage.
            <br />
            <span className="text-brand">Every Ambition.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted sm:text-xl">
            Explore school tuition, higher secondary programmes, college coaching and entrance exam preparation.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#programmes" className="btn btn-brand">
              Browse programmes <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <span className="font-hand text-xl text-brand">{academy.mediums.join(" & ")}</span>
          </div>
        </div>
        <SceneFrame
          load={load}
          posterAlt=""
          label="Illustrated 3D composition of stacked books, a globe and a floating graduation cap."
          className="aspect-[1/0.8] w-full lg:aspect-auto lg:h-[min(60vh,560px)]"
        />
      </div>
    </section>
  );
}
