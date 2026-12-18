import { ArrowUpRight, MessageCircle } from "lucide-react";
import { categories, type CategoryId } from "@/data/courses";
import { TransitionLink } from "@/components/animations/PageTransition";
import { Reveal, Tilt } from "@/components/animations/Motion";
import { EnquireButton } from "@/components/forms/EnquiryModal";
import { ProgrammeArt } from "@/components/ui/ProgrammeArt";

// Each card gets its own composition and colour; layout is an asymmetric editorial bento.
const look: Record<CategoryId, { wrap: string; card: string; dark?: boolean; art: string }> = {
  school: { wrap: "lg:col-span-7 lg:row-span-2", card: "bg-cream min-h-[440px] lg:min-h-full", art: "w-[78%] max-w-[440px] self-end lg:mt-auto" },
  "higher-secondary": { wrap: "lg:col-span-5", card: "bg-lavender", art: "mt-auto -mb-3 w-[62%] max-w-[250px] self-end" },
  entrance: { wrap: "lg:col-span-5", card: "bg-brand", dark: true, art: "mt-auto -mb-3 w-[62%] max-w-[250px] self-end [&_text]:fill-white" },
  college: { wrap: "lg:col-span-7", card: "bg-white ring-1 ring-line lg:flex-row lg:items-end lg:justify-between", art: "mt-auto -mb-3 w-[62%] max-w-[300px] self-end lg:mt-0 lg:w-[44%]" },
};

export function ProgrammeCard({ id }: { id: CategoryId }) {
  const c = categories.find((x) => x.id === id)!;
  const l = look[id];
  return (
    <Tilt className={`h-full ${l.wrap}`} max={3}>
      <TransitionLink
        href={`/courses?category=${c.id}`}
        className={`group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] p-7 shadow-soft transition-shadow duration-300 hover:shadow-lift sm:p-9 ${l.card} ${l.dark ? "on-dark text-white" : ""}`}
      >
        <div className="relative z-10 max-w-[min(100%,24rem)]">
          <span className={`font-display text-sm font-bold ${l.dark ? "text-gold" : "text-brand"}`}>{c.number}</span>
          <h3 className={`mt-2 text-2xl font-extrabold sm:text-3xl ${l.dark ? "text-white" : ""}`}>{c.title}</h3>
          <p className={`mt-1 font-display text-base font-semibold ${l.dark ? "text-gold" : "text-brand"}`}>
            {c.level} · {c.summary}
          </p>
          <p className={`mt-3 max-w-[17rem] leading-relaxed ${l.dark ? "text-white/80" : "text-muted"}`}>{c.description}</p>
        </div>
        <ProgrammeArt art={c.art} className={`${l.art} transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-rotate-3 group-hover:scale-[1.04]`} />
        <span
          className={`absolute top-7 right-7 z-10 grid h-12 w-12 place-items-center rounded-full transition-all duration-300 group-hover:rotate-45 ${
            l.dark ? "bg-gold text-navy" : "bg-white text-brand shadow-soft group-hover:bg-brand group-hover:text-white"
          }`}
          aria-hidden="true"
        >
          <ArrowUpRight className="h-5 w-5" />
        </span>
        <span className="sr-only">View {c.title} programmes</span>
      </TransitionLink>
    </Tilt>
  );
}

export function CourseExplorer() {
  return (
    <section className="section-y relative bg-white" aria-labelledby="explorer-title">
      <div className="container-page">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Programmes</p>
            <h2 id="explorer-title" className="mt-4 text-4xl font-extrabold sm:text-5xl lg:text-6xl">
              Find Your Learning Path
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="text-lg text-muted lg:pb-2">Explore the right programme for your next step, from first lessons to college and entrance exams.</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:auto-rows-[minmax(300px,auto)] lg:grid-cols-12">
          <ProgrammeCard id="school" />
          <ProgrammeCard id="higher-secondary" />
          <ProgrammeCard id="entrance" />
          <ProgrammeCard id="college" />
          <div className="on-dark relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-navy p-7 text-white sm:p-9 lg:col-span-5">
            <svg className="absolute -right-16 -bottom-20 h-64 w-64 text-white/10" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
              <circle cx="4" cy="50" r="3" fill="var(--color-gold)" />
            </svg>
            <div className="relative">
              <p className="font-hand text-2xl text-gold">Not sure where to start?</p>
              <p className="mt-2 max-w-xs text-lg text-white/85">Tell us your child&apos;s class and board. We&apos;ll suggest the right batch.</p>
            </div>
            <EnquireButton className="btn btn-gold relative mt-6 self-start">
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> Ask Gravity
            </EnquireButton>
          </div>
        </div>
      </div>
    </section>
  );
}
