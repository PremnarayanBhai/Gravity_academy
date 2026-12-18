"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { faqs } from "@/data/courses";
import { Reveal } from "@/components/animations/Motion";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <section className="section-y bg-paper" aria-labelledby="faq-title">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">Questions</p>
          <h2 id="faq-title" className="mt-4 text-4xl font-extrabold sm:text-5xl">
            Good to know
          </h2>
          <p className="mt-5 text-muted">Quick answers for parents and students. For anything else, the team is a call away.</p>
        </Reveal>
        <div className="space-y-3 lg:col-span-8">
          {faqs.map((f, i) => {
            const expanded = open === i;
            return (
              <div key={f.q} className={`rounded-3xl bg-white ring-1 transition-shadow duration-200 ${expanded ? "shadow-soft ring-brand/20" : "ring-line"}`}>
                <h3>
                  <button
                    type="button"
                    id={`${id}-q${i}`}
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? null : i)}
                    className="flex min-h-16 w-full items-center justify-between gap-6 rounded-3xl px-6 py-4 text-left font-display text-lg font-bold text-ink"
                  >
                    {f.q}
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-200 ${expanded ? "rotate-45 bg-gold text-navy" : "bg-lavender text-brand"}`} aria-hidden="true">
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      id={`${id}-a${i}`}
                      role="region"
                      aria-labelledby={`${id}-q${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
