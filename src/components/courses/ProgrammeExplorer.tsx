"use client";

import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Check, MessageCircle } from "lucide-react";
import { academy } from "@/data/academy";
import { categories, programmes, type CategoryId } from "@/data/courses";
import { useEnquiry } from "@/components/forms/EnquiryModal";
import { ProgrammeArt } from "@/components/ui/ProgrammeArt";

type Filter = CategoryId | "all";
const filters: { id: Filter; label: string }[] = [{ id: "all", label: "All Programmes" }, ...categories.map((c) => ({ id: c.id, label: c.filterLabel }))];
const isFilter = (v: string | null): v is Filter => !!v && filters.some((f) => f.id === v);

const tint: Record<CategoryId, string> = {
  school: "bg-cream",
  "higher-secondary": "bg-lavender",
  entrance: "bg-mist",
  college: "bg-[#fff1e6]",
};

export function ProgrammeExplorer() {
  return <ProgrammeList fromUrl={useSearchParams().get("category")} />;
}

/** Rendered on the server with `fromUrl = null` (all programmes) as the Suspense fallback. */
export function ProgrammeList({ fromUrl }: { fromUrl: string | null }) {
  // The URL is the only source of truth; Next syncs replaceState into useSearchParams.
  const active: Filter = isFilter(fromUrl) ? fromUrl : "all";
  const open = useEnquiry();

  const choose = (f: Filter) => window.history.replaceState(null, "", f === "all" ? "/courses" : `/courses?category=${f}`);

  const list = active === "all" ? programmes : programmes.filter((p) => p.category === active);

  return (
    <section id="programmes" className="section-y scroll-mt-24 bg-white pt-14 sm:pt-16 lg:pt-20" aria-labelledby="programmes-title">
      <div className="container-page">
        <h2 id="programmes-title" className="sr-only">
          Programmes
        </h2>
        <div className="sticky top-[84px] z-20 -mx-5 overflow-x-auto px-5 py-3 sm:mx-0 sm:px-0 [scrollbar-width:none]" role="group" aria-label="Filter programmes">
          <div className="inline-flex gap-1 rounded-full bg-paper/95 p-1.5 ring-1 ring-line backdrop-blur">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={active === f.id}
                onClick={() => choose(f.id)}
                className={`relative min-h-11 rounded-full px-5 font-display text-sm font-bold whitespace-nowrap transition-colors duration-200 ${active === f.id ? "text-white" : "text-ink/70 hover:text-brand"}`}
              >
                {active === f.id && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-brand" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="mt-4 text-sm text-muted" aria-live="polite">
          Showing {list.length} programme{list.length > 1 ? "s" : ""}
          {active !== "all" && ` in ${filters.find((f) => f.id === active)?.label}`}.
        </p>

        <motion.ul layout className="mt-8 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`group flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-soft ring-1 ring-line transition-shadow duration-300 hover:shadow-lift ${p.id === "school-coaching" ? "md:col-span-2 md:flex-row" : ""}`}
              >
                <div className={`relative grid h-48 place-items-center ${tint[p.category]} ${p.id === "school-coaching" ? "md:h-auto md:w-2/5 md:shrink-0" : ""}`}>
                  <span className="absolute top-5 left-6 rounded-full bg-white/90 px-3 py-1 font-display text-xs font-bold tracking-wide text-brand uppercase">
                    {categories.find((c) => c.id === p.category)?.title}
                  </span>
                  <ProgrammeArt art={p.art} className={`${p.id === "school-coaching" ? "h-40 md:h-56" : "h-40"} w-auto transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-105`} />
                </div>
                <div className={`flex flex-1 flex-col p-7 ${p.id === "school-coaching" ? "md:p-10" : ""}`}>
                  <p className="font-display text-sm font-bold text-brand">{p.level}</p>
                  <h3 className="mt-1 text-2xl font-extrabold">{p.name}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.details.map((d) => (
                      <li key={d} className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5 text-sm font-medium text-ink ring-1 ring-line">
                        <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" /> {d}
                      </li>
                    ))}
                  </ul>
                  <button type="button" onClick={() => open(p.name)} className="btn btn-gold mt-7 self-start">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" /> Enquire About This Course
                    <span className="sr-only">: {p.name}</span>
                  </button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        <p className="mt-10 rounded-2xl bg-cream px-6 py-4 text-sm text-ink/80">
          <strong className="font-semibold text-ink">Please note:</strong> {academy.batchNote}
        </p>
      </div>
    </section>
  );
}
