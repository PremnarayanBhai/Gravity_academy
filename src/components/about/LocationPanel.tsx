import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { academy, mapsUrl, type Branch } from "@/data/academy";
import { whatsappUrl } from "@/lib/enquiry";

/** Branch card with a stylised (non-geographic) map illustration and quick actions. */
export function LocationPanel({ branch, accent }: { branch: Branch; accent: "indigo" | "gold" }) {
  const dark = accent === "indigo";
  const msg = `Hello Gravity Academy,\n\nI would like to enquire about classes at your ${branch.label} (${branch.name}, ${branch.area}).\n\nPlease share the current batch and admission details.`;
  return (
    <article className={`relative flex flex-col overflow-hidden rounded-[var(--radius-card)] shadow-soft ${dark ? "on-dark bg-brand text-white" : "bg-cream text-ink ring-1 ring-gold/40"}`}>
      <div className="relative h-44 overflow-hidden" aria-hidden="true">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 176" preserveAspectRatio="xMidYMid slice">
          <rect width="400" height="176" fill={dark ? "#28297c" : "#fff4c2"} />
          <g stroke={dark ? "#3c3ea0" : "#ffe27a"} strokeWidth="14" fill="none" strokeLinecap="round">
            <path d="M-10 120 C 90 100, 160 150, 260 110 S 380 60, 420 70" />
            <path d="M120 -10 C 130 60, 110 120, 150 190" />
            <path d="M300 -10 L 280 190" />
          </g>
          <g stroke={dark ? "#4a4cb0" : "#ffd84a"} strokeWidth="4" fill="none" strokeDasharray="2 8" strokeLinecap="round">
            <path d="M-10 40 C 80 50, 200 20, 420 36" />
          </g>
          <circle cx="210" cy="78" r="44" fill={dark ? "#ffcb05" : "#30318f"} opacity="0.14" />
          <circle cx="210" cy="78" r="24" fill={dark ? "#ffcb05" : "#30318f"} opacity="0.22" />
        </svg>
        <span className={`absolute top-1/2 left-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-[70%] place-items-center rounded-full shadow-lift ${dark ? "bg-gold text-navy" : "bg-brand text-gold"}`}>
          <MapPin className="h-6 w-6" />
        </span>
        <span className={`absolute top-5 left-6 rounded-full px-3 py-1 font-display text-xs font-bold tracking-widest uppercase ${dark ? "bg-white/15 text-gold" : "bg-white text-brand"}`}>{branch.label}</span>
      </div>
      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <h3 className={`text-3xl font-extrabold ${dark ? "text-white" : ""}`}>{branch.name}</h3>
        <p className={`mt-1 text-lg ${dark ? "text-white/80" : "text-muted"}`}>
          {branch.area}, Chandkheda, Ahmedabad
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={mapsUrl(branch)} target="_blank" rel="noopener noreferrer" className={`btn min-h-11 text-sm ${dark ? "btn-gold" : "btn-brand"}`}>
            <Navigation className="h-4 w-4" aria-hidden="true" /> Get Directions<span className="sr-only"> to {branch.name} (opens Google Maps)</span>
          </a>
          <a href={academy.phone.tel} className={`btn min-h-11 text-sm ${dark ? "btn-ghost-dark" : "btn-ghost"}`}>
            <Phone className="h-4 w-4" aria-hidden="true" /> Call Now
          </a>
          <a href={whatsappUrl(msg)} target="_blank" rel="noopener noreferrer" className={`btn min-h-11 text-sm ${dark ? "btn-ghost-dark" : "btn-ghost"}`}>
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp Enquiry
          </a>
        </div>
      </div>
    </article>
  );
}
