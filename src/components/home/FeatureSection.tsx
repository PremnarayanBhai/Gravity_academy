import Image from "next/image";
import { AirVent, Handshake, Layers, Smile, Users, type LucideIcon } from "lucide-react";
import { features, type FeatureId } from "@/data/academy";
import { photos } from "@/data/images";
import { CountUp, Reveal } from "@/components/animations/Motion";

const icons: Record<Exclude<FeatureId, "experience">, LucideIcon> = {
  team: Users,
  batches: Layers,
  ptm: Handshake,
  friendly: Smile,
  ac: AirVent,
};

export function FeatureSection() {
  return (
    <section className="section-y relative overflow-hidden bg-cream" aria-labelledby="why-title">
      <svg className="pointer-events-none absolute -top-24 -left-40 h-[520px] w-[520px] text-gold/40" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 6" />
      </svg>
      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-6">
          <div className="absolute -inset-3 -rotate-2 rounded-[2.25rem] bg-brand sm:-inset-4" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] bg-white">
            <Image src={photos.classroom.src} alt={photos.classroom.alt} placeholder="blur" sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[5/4] w-full object-cover" />
          </div>
          <div className="absolute -right-2 -bottom-8 rounded-3xl bg-white p-5 shadow-lift sm:-right-8">
            <p className="font-display text-5xl font-extrabold text-brand">
              <CountUp to={15} suffix="+" />
            </p>
            <p className="mt-1 max-w-[9rem] text-sm leading-snug font-medium text-muted">years of teaching experience</p>
          </div>
          <p className="absolute top-5 left-5 rounded-full bg-white/95 px-4 py-2 font-hand text-lg text-brand shadow-soft">Inside a Gravity classroom</p>
        </Reveal>

        <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow">Why Gravity</p>
            <h2 id="why-title" className="mt-4 text-4xl font-extrabold sm:text-5xl">
              Why Families Choose Gravity
            </h2>
          </Reveal>

          <ol className="relative mt-10 space-y-2">
            {/* curved indigo line connecting the features */}
            <svg className="absolute top-6 bottom-6 left-[1.6rem] h-[calc(100%-3rem)] w-10" viewBox="0 0 40 400" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 0 C 30 70, -20 130, 8 200 S 30 330, 2 400" fill="none" stroke="var(--color-brand)" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="3 6" vectorEffect="non-scaling-stroke" />
            </svg>
            {features.map((f, i) => {
              const Icon = f.id === "experience" ? null : icons[f.id];
              return (
                <Reveal as="li" key={f.id} delay={0.06 * i} y={16}>
                  <div className="group relative flex gap-5 rounded-3xl p-3 transition-colors duration-200 hover:bg-white sm:p-4">
                    <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-brand shadow-soft ring-1 ring-line transition-colors duration-200 group-hover:bg-brand group-hover:text-gold">
                      {Icon ? <Icon className="h-5 w-5" aria-hidden="true" /> : <span className="font-display text-sm font-extrabold">15+</span>}
                    </span>
                    <div>
                      <h3 className="flex items-baseline gap-3 text-lg font-bold">
                        <span className="font-display text-xs font-bold text-brand">{String(i + 1).padStart(2, "0")}</span>
                        {f.title}
                      </h3>
                      <p className="mt-1 text-muted">{f.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
