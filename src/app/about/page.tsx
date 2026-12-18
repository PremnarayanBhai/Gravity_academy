import type { Metadata } from "next";
import Image from "next/image";
import { BookOpen, Lightbulb, MessagesSquare, PencilLine, Sprout } from "lucide-react";
import { academy, branches, features } from "@/data/academy";
import { photos } from "@/data/images";
import { Reveal } from "@/components/animations/Motion";
import { FacultyPortrait } from "@/components/home/FacultySection";
import { FinalCta } from "@/components/home/FinalCta";
import { LocationPanel } from "@/components/about/LocationPanel";
import { ProgrammeArt } from "@/components/ui/ProgrammeArt";

export const metadata: Metadata = {
  title: "About Us – Our Academy, Faculty & Locations",
  description:
    "Gravity Academy is a tuition and academic coaching institute in Chandkheda, Ahmedabad, with a Head Office at Central Square, New Chandkheda and a Branch Office at Nakshatra, IOC Road.",
  alternates: { canonical: "/about" },
};

const approach = [
  { icon: Sprout, title: "Building strong foundations", text: "Getting the basics right before moving ahead." },
  { icon: Lightbulb, title: "Understanding concepts", text: "Knowing why, not only what, so learning lasts." },
  { icon: BookOpen, title: "Encouraging curiosity", text: "A classroom where questions are welcome." },
  { icon: PencilLine, title: "Supporting regular practice", text: "Steady practice that builds confidence." },
  { icon: MessagesSquare, title: "Maintaining parent communication", text: "Parents stay informed through parent–teacher meetings." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-paper pt-28 pb-16 lg:pt-36 lg:pb-24" aria-labelledby="about-title">
        <div className="notebook-lines pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow">About Gravity Academy</p>
            <h1 id="about-title" className="mt-5 text-5xl leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-7xl">
              More Than a <span className="text-brand">Classroom.</span>
            </h1>
            <p className="mt-6 font-hand text-3xl text-brand sm:text-4xl">A place to understand, practise and grow.</p>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
              From a Class 1 student&apos;s first lessons to a college student&apos;s coursework, Gravity Academy supports every stage of learning in Chandkheda, Ahmedabad.
            </p>
          </div>
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-lift">
              <Image src={photos.students.src} alt={photos.students.alt} placeholder="blur" priority sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="absolute -bottom-10 -left-4 w-40 rounded-3xl bg-cream p-3 shadow-lift sm:-left-10 sm:w-52" aria-hidden="true">
              <ProgrammeArt art="school" />
            </div>
            <div className="absolute -top-8 -right-3 w-32 rounded-3xl bg-white p-3 shadow-lift sm:-right-8 sm:w-40" aria-hidden="true">
              <ProgrammeArt art="entrance" />
            </div>
          </div>
        </div>
      </section>

      {/* 01 Our Academy */}
      <section className="section-y bg-white" aria-labelledby="academy-title">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="font-display text-7xl font-extrabold text-mist sm:text-8xl" aria-hidden="true">
              01
            </p>
            <h2 id="academy-title" className="mt-2 text-4xl font-extrabold sm:text-5xl">
              Our Academy
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <p className="text-xl leading-relaxed text-ink/85">
              Gravity Academy is a local academic coaching institute in Chandkheda, Ahmedabad. It supports students from primary school through higher secondary, college and competitive examinations, all under one roof.
            </p>
            <dl className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                ["School", "Classes 1–10, all subjects"],
                ["Higher Secondary", "Science, Commerce & Humanities"],
                ["Competitive", "JEE & NEET preparation"],
                ["College", "B.Com & BBA coaching"],
                ["Boards", academy.boards.join(", ")],
                ["Medium", "English & Hindi"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-paper p-5 ring-1 ring-line">
                  <dt className="font-display text-xs font-bold tracking-widest text-brand uppercase">{k}</dt>
                  <dd className="mt-1 font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 02 Teaching approach */}
      <section className="section-y relative overflow-hidden bg-lavender" aria-labelledby="approach-title">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <p className="font-display text-7xl font-extrabold text-white sm:text-8xl" aria-hidden="true">
              02
            </p>
            <h2 id="approach-title" className="mt-2 text-4xl font-extrabold sm:text-5xl">
              Our Teaching Approach
            </h2>
          </Reveal>
          <div className="relative mt-14">
            <svg className="absolute top-8 left-0 hidden h-24 w-full lg:block" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M20 60 C 200 -10, 380 110, 600 50 S 1000 0, 1180 60" fill="none" stroke="var(--color-brand)" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="3 8" vectorEffect="non-scaling-stroke" />
            </svg>
            <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {approach.map((a, i) => (
                <Reveal as="li" key={a.title} delay={i * 0.08} className={i % 2 ? "lg:mt-16" : ""}>
                  <div className="h-full rounded-3xl bg-white p-6 shadow-soft">
                    <span className={`grid h-14 w-14 place-items-center rounded-2xl ${i % 2 ? "bg-gold text-navy" : "bg-brand text-gold"}`}>
                      <a.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold">{a.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{a.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 03 Faculty */}
      <section className="on-dark section-y relative overflow-hidden bg-navy text-white" aria-labelledby="about-faculty-title">
        <svg className="pointer-events-none absolute -top-32 -left-32 h-[560px] w-[560px] text-gold/15" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="100" cy="100" r="66" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1 4" />
        </svg>
        <div className="container-page relative grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <FacultyPortrait />
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.1}>
            <p className="font-display text-7xl font-extrabold text-white/10 sm:text-8xl" aria-hidden="true">
              03
            </p>
            <h2 id="about-faculty-title" className="mt-2 text-4xl font-extrabold text-white sm:text-5xl">
              Meet Our Faculty
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/80">
              At Gravity Academy, learning begins with understanding. Our teaching team focuses on helping students strengthen their concepts, ask questions and develop confidence in the classroom.
            </p>
            <p className="mt-8 border-l-4 border-gold pl-5 font-hand text-3xl text-gold">{academy.tagline}</p>
          </Reveal>
        </div>
      </section>

      {/* 04 Learning environment */}
      <section className="section-y bg-white" aria-labelledby="environment-title">
        <div className="container-page">
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-display text-7xl font-extrabold text-mist sm:text-8xl" aria-hidden="true">
                04
              </p>
              <h2 id="environment-title" className="mt-2 text-4xl font-extrabold sm:text-5xl">
                Our Learning Environment
              </h2>
            </div>
            <p className="text-lg text-muted lg:col-span-5">A look at the classrooms and facilities at Gravity Academy.</p>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <Image src={photos.classroom.src} alt={photos.classroom.alt} placeholder="blur" sizes="(max-width: 1024px) 100vw, 58vw" className="aspect-[4/3] h-full w-full rounded-[var(--radius-card)] object-cover" />
            </Reveal>
            <div className="grid gap-5 lg:col-span-5">
              <Reveal delay={0.08}>
                <Image src={photos.entrance.src} alt={photos.entrance.alt} placeholder="blur" sizes="(max-width: 1024px) 100vw, 42vw" className="aspect-[16/10] w-full rounded-[var(--radius-card)] object-cover" />
              </Reveal>
              <Reveal delay={0.14}>
                <ul className="grid grid-cols-2 gap-3">
                  {features
                    .filter((f) => f.id !== "experience" && f.id !== "team")
                    .map((f) => (
                      <li key={f.id} className="rounded-2xl bg-cream p-4 font-display text-sm font-bold text-ink">
                        <span className="mb-2 block h-1.5 w-8 rounded-full bg-gold" aria-hidden="true" />
                        {f.title}
                      </li>
                    ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 05 Locations */}
      <section id="locations" className="section-y scroll-mt-24 bg-paper" aria-labelledby="locations-title">
        <div className="container-page">
          <Reveal>
            <p className="font-display text-7xl font-extrabold text-mist sm:text-8xl" aria-hidden="true">
              05
            </p>
            <h2 id="locations-title" className="mt-2 text-4xl font-extrabold sm:text-5xl">
              Our Locations
            </h2>
            <p className="mt-4 max-w-xl text-muted">Two branches in Chandkheda, Ahmedabad. {academy.batchNote}</p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {branches.map((b, i) => (
              <Reveal key={b.id} delay={i * 0.1}>
                <LocationPanel branch={b} accent={i === 0 ? "indigo" : "gold"} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 06 Contact CTA */}
      <FinalCta title="Let's Talk About Your Next Step." text="Call us or send a quick enquiry on WhatsApp. We'll help you find the right batch." />
    </>
  );
}
