import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { photos } from "@/data/images";
import { TransitionLink } from "@/components/animations/PageTransition";
import { Reveal } from "@/components/animations/Motion";

/** Editorial portrait composition using the real faculty photograph (no invented name or title). */
export function FacultyPortrait({ className = "" }: { className?: string }) {
  return (
    <div className={`relative mx-auto aspect-[4/4.4] w-full max-w-[520px] ${className}`}>
      {/* large curved indigo shape */}
      <div className="absolute inset-x-[4%] top-[8%] bottom-0 rounded-t-[999px] rounded-b-[2.5rem] bg-brand" aria-hidden="true" />
      {/* yellow orbital ring behind the portrait */}
      <svg className="absolute -inset-[6%] h-[112%] w-[112%] animate-[spin_60s_linear_infinite] motion-reduce:animate-none" viewBox="0 0 200 200" aria-hidden="true">
        <ellipse cx="100" cy="96" rx="94" ry="88" fill="none" stroke="var(--color-gold)" strokeWidth="2.2" strokeDasharray="210 40 4 12" strokeLinecap="round" />
        <circle cx="194" cy="96" r="4" fill="var(--color-gold)" />
      </svg>
      <div className="absolute inset-x-[9%] top-[12%] bottom-[4%] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-navy shadow-lift">
        <Image src={photos.faculty.src} alt={photos.faculty.alt} placeholder="blur" sizes="(max-width: 1024px) 90vw, 480px" className="h-full w-full object-cover object-[50%_20%]" />
      </div>
      {/* small educational line illustrations */}
      <svg className="absolute top-[4%] -left-[2%] h-16 w-16 text-brand" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M8 40 L30 14 L52 40" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M16 40 H44" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <svg className="absolute right-[-2%] bottom-[18%] h-14 w-14 text-gold-deep" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <path d="M28 4 C30 20 36 26 52 28 C36 30 30 36 28 52 C26 36 20 30 4 28 C20 26 26 20 28 4Z" fill="currentColor" />
      </svg>
      <p className="absolute bottom-[8%] -left-[3%] rounded-2xl bg-white px-4 py-3 font-hand text-xl leading-none text-brand shadow-lift">Learning begins with understanding</p>
    </div>
  );
}

export function FacultySection() {
  return (
    <section id="faculty" className="section-y relative scroll-mt-24 overflow-hidden bg-paper" aria-labelledby="faculty-title">
      <div className="container-page grid items-center gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <FacultyPortrait />
        </Reveal>
        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="eyebrow">Meet Our Faculty</p>
            <h2 id="faculty-title" className="mt-4 text-4xl font-extrabold sm:text-5xl">
              Meet the People Behind Gravity
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              At Gravity Academy, learning begins with understanding. Our teaching team focuses on helping students strengthen their concepts, ask questions and develop confidence in the classroom.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <ul className="mt-8 grid grid-cols-2 gap-3 text-sm font-semibold text-ink">
              {["Concept-first teaching", "Room for questions", "Board-aware batches", "Parent communication"].map((t) => (
                <li key={t} className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-soft ring-1 ring-line">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <TransitionLink href="/about" className="btn btn-brand group mt-9">
              Discover Our Academy
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </TransitionLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
