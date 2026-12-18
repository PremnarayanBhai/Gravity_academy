"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, MapPin, X } from "lucide-react";
import { gallery } from "@/data/images";
import { TransitionLink } from "@/components/animations/PageTransition";
import { Reveal } from "@/components/animations/Motion";

const tiles = ["lg:col-span-7 lg:row-span-2", "lg:col-span-5", "lg:col-span-5"];
const ratio = ["aspect-[4/3] lg:aspect-auto lg:h-full", "aspect-[4/3]", "aspect-[4/3]"];

export function AcademyGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const openAt = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (d: number) => setIndex((i) => (i + d + gallery.length) % gallery.length);
  const current = gallery[index];

  return (
    <section className="section-y bg-white" aria-labelledby="gallery-title">
      <div className="container-page">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Real classrooms, real students</p>
            <h2 id="gallery-title" className="mt-4 text-4xl font-extrabold sm:text-5xl">
              Inside Gravity Academy
            </h2>
          </div>
          <p className="max-w-sm text-muted">A look at everyday learning at the academy. Select a photo to view it larger.</p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:auto-rows-[minmax(260px,auto)] lg:grid-cols-12">
          {gallery.map((g, i) => (
            <Reveal key={g.caption} delay={i * 0.08} className={tiles[i]}>
              <button
                type="button"
                onClick={() => openAt(i)}
                className={`group relative block w-full overflow-hidden rounded-[var(--radius-card)] bg-lavender text-left ${ratio[i]}`}
              >
                <Image src={g.src} alt="" placeholder="blur" fill sizes={i === 0 ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 42vw"} className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.05]" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/75 to-transparent p-5 pt-16 text-white">
                  <span className="block font-display text-lg font-bold">{g.caption}</span>
                  <span className="text-sm text-white/80">{g.note}</span>
                  <span className="sr-only"> (view larger)</span>
                </span>
                <span className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-brand opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
                  <Expand className="h-4 w-4" />
                </span>
              </button>
            </Reveal>
          ))}
          <Reveal delay={0.24} className="lg:col-span-12">
            <div className="notebook-lines relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-[var(--radius-card)] bg-lavender p-7 sm:p-9 lg:flex-row lg:items-center">
              <svg className="absolute -top-6 -right-6 h-40 w-40 text-brand/10" viewBox="0 0 100 100" aria-hidden="true">
                <path d="M88 12 L10 44 L38 54 L48 84 Z" fill="currentColor" />
              </svg>
              <p className="relative max-w-md font-display text-2xl leading-snug font-bold text-ink sm:text-3xl">
                Come and see the classrooms for yourself, at Central Square or Nakshatra.
              </p>
              <TransitionLink href="/about#locations" className="btn btn-brand relative self-start lg:mr-24 lg:self-center">
                <MapPin className="h-4 w-4" aria-hidden="true" /> Find a branch
              </TransitionLink>
            </div>
          </Reveal>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        className="dialog inset-0 h-dvh w-full [&[open]]:grid place-items-center p-4"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <figure className="dialog-panel relative w-full max-w-5xl">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-navy">
            <Image key={index} src={current.src} alt={current.alt} sizes="(max-width: 1100px) 100vw, 1024px" className="max-h-[78dvh] w-full object-contain" />
          </div>
          <figcaption className="mt-4 flex items-center justify-between gap-4 text-white">
            <span>
              <span className="font-display text-lg font-bold">{current.caption}</span>
              <span className="ml-3 text-sm text-white/70" aria-live="polite">
                {index + 1} / {gallery.length}
              </span>
            </span>
            <span className="on-dark flex gap-2">
              <button type="button" onClick={() => step(-1)} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 hover:bg-white/25" aria-label="Previous photo">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => step(1)} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 hover:bg-white/25" aria-label="Next photo">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => dialog.current?.close()} className="grid h-11 w-11 place-items-center rounded-full bg-gold text-navy" aria-label="Close photo viewer">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </span>
          </figcaption>
        </figure>
      </dialog>
    </section>
  );
}
