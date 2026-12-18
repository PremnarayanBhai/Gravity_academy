import { ArrowRight, Languages, MapPin, Sparkles } from "lucide-react";
import { academy } from "@/data/academy";
import { TransitionLink } from "@/components/animations/PageTransition";
import { CountUp, HandUnderline, Magnetic } from "@/components/animations/Motion";
import { HeroScene } from "./HeroScene";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-paper pt-28 pb-10 lg:min-h-[min(92vh,980px)] lg:pt-28 lg:pb-10" aria-labelledby="hero-title">
      {/* soft sun + oversized orbital curve, inspired by the curved logo */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-[18%] right-[6%] h-[min(46vw,620px)] w-[min(46vw,620px)] rounded-full bg-[radial-gradient(circle_at_40%_40%,#fff6b8_0%,#ffe866_38%,rgb(255_203_5/0.35)_62%,transparent_70%)] opacity-70 max-lg:top-auto max-lg:right-[-20%] max-lg:bottom-[2%] max-lg:h-[110vw] max-lg:w-[110vw]" />
        <svg className="absolute top-[6%] right-[-14%] h-[110%] w-[78%] max-lg:top-auto max-lg:right-[-40%] max-lg:bottom-[-6%] max-lg:h-[70%] max-lg:w-[160%]" viewBox="0 0 800 800" fill="none">
          <ellipse cx="400" cy="420" rx="370" ry="210" transform="rotate(-18 400 420)" stroke="#30318f" strokeOpacity="0.14" strokeWidth="2" />
          <ellipse cx="400" cy="420" rx="300" ry="160" transform="rotate(-18 400 420)" stroke="#30318f" strokeOpacity="0.08" strokeWidth="1.5" strokeDasharray="2 10" strokeLinecap="round" />
        </svg>
        <div className="notebook-lines absolute inset-y-0 left-0 w-[45%] opacity-60 [mask-image:linear-gradient(to_right,black,transparent)] max-lg:hidden" />
        {/* tiny doodles */}
        <svg className="absolute top-[22%] left-[44%] h-10 w-10 text-brand/25 max-lg:hidden" viewBox="0 0 40 40">
          <path d="M20 4v32M4 20h32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <svg className="absolute bottom-[14%] left-[4%] h-12 w-16 text-gold-deep/60 max-lg:hidden" viewBox="0 0 64 48" fill="none">
          <path d="M4 40 C 18 8, 34 8, 60 6" stroke="currentColor" strokeWidth="2.5" strokeDasharray="2 7" strokeLinecap="round" />
          <path d="M52 2l8 4-7 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="container-page relative grid items-center gap-6 lg:grid-cols-2 lg:gap-0">
        <div className="relative z-10 max-w-2xl lg:py-10">
          <p className="eyebrow rounded-full bg-white px-4 py-2 shadow-soft ring-1 ring-line">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            CBSE <span aria-hidden="true">•</span> GSEB <span aria-hidden="true">•</span> ICSE
          </p>
          <h1 id="hero-title" className="mt-6 text-[2.6rem] leading-[1.04] font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-[clamp(3.4rem,5.1vw,4.75rem)]">
            Where Curiosity
            <br />
            Meets <span className="text-brand">
              <HandUnderline>Confidence.</HandUnderline>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            From Class 1 to competitive exams, Gravity Academy helps students build strong foundations, understand concepts and take their next step with confidence.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Magnetic>
              <TransitionLink href="/courses" className="btn btn-gold group w-full px-7 text-base sm:w-auto">
                Explore Courses
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </TransitionLink>
            </Magnetic>
            <a href="#faculty" className="btn btn-ghost w-full px-7 text-base sm:w-auto">
              Meet Our Faculty
            </a>
          </div>

          <ul className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-line pt-6 sm:gap-6" aria-label="Academy highlights">
            <li className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold/25 text-brand" aria-hidden="true">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="text-sm leading-tight text-muted">
                <strong className="block font-display text-lg text-ink">
                  <CountUp to={academy.experience.value} suffix="+" /> Years
                </strong>
                of Experience
              </span>
            </li>
            <li className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mist text-brand" aria-hidden="true">
                <Languages className="h-5 w-5" />
              </span>
              <span className="text-sm leading-tight text-muted">
                <strong className="block font-display text-lg text-ink">Eng &amp; Hindi</strong>
                Medium
              </span>
            </li>
            <li className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lavender text-brand" aria-hidden="true">
                <MapPin className="h-5 w-5" />
              </span>
              <span className="text-sm leading-tight text-muted">
                <strong className="block font-display text-lg text-ink">2 Locations</strong>
                in Chandkheda
              </span>
            </li>
          </ul>
        </div>

        <HeroScene />
      </div>
    </section>
  );
}
