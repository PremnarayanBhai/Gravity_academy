import { MapPin, MessageCircle, Phone } from "lucide-react";
import { academy, branches, mapsUrl, nav } from "@/data/academy";
import { categories } from "@/data/courses";
import { TransitionLink } from "@/components/animations/PageTransition";
import { Logo } from "./Logo";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-navy pt-20 pb-28 text-white/80 md:pb-10">
      <svg className="pointer-events-none absolute -top-40 -right-40 h-[640px] w-[640px] text-white/[0.06]" viewBox="0 0 200 200" aria-hidden="true">
        <ellipse cx="100" cy="100" rx="96" ry="46" transform="rotate(-20 100 100)" fill="none" stroke="currentColor" strokeWidth="0.6" />
        <ellipse cx="100" cy="100" rx="70" ry="30" transform="rotate(-20 100 100)" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="1 3" />
        <circle cx="186" cy="68" r="3" fill="var(--color-gold)" opacity="0.6" />
      </svg>

      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="dark" withTagline className="h-16 w-auto" />
            <p className="mt-6 max-w-sm leading-relaxed">
              A tuition and academic coaching institute in Chandkheda, Ahmedabad, supporting students from Class 1 through college and competitive examinations.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-white/70">
              {[...academy.boards, ...academy.mediums].map((t) => (
                <span key={t} className="rounded-full border border-white/15 px-3 py-1">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <nav aria-label="Quick links" className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold tracking-widest text-gold uppercase">Explore</h2>
            <ul className="mt-4 space-y-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <TransitionLink href={n.href} className="inline-block py-1.5 transition-colors hover:text-white">
                    {n.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Programmes" className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold tracking-widest text-gold uppercase">Programmes</h2>
            <ul className="mt-4 space-y-1">
              {categories.map((c) => (
                <li key={c.id}>
                  <TransitionLink href={`/courses?category=${c.id}`} className="inline-block py-1.5 transition-colors hover:text-white">
                    {c.title}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="font-display text-sm font-bold tracking-widest text-gold uppercase">Visit &amp; Contact</h2>
            <ul className="mt-5 space-y-5">
              {branches.map((b) => (
                <li key={b.id} className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-white/60 uppercase">{b.label}</p>
                    <p className="font-semibold text-white">
                      {b.name}, {b.area}
                    </p>
                    <a href={mapsUrl(b)} target="_blank" rel="noopener noreferrer" className="text-sm text-gold underline-offset-4 hover:underline">
                      Get directions<span className="sr-only"> to {b.name} (opens Google Maps)</span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={academy.phone.tel} className="btn btn-gold min-h-11 text-sm">
                <Phone className="h-4 w-4" aria-hidden="true" /> {academy.phone.display}
              </a>
              <a href={academy.phone.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark min-h-11 text-sm">
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {academy.name}. All rights reserved.
          </p>
          <p className="font-hand text-lg text-gold">{academy.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
