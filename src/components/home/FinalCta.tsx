import { MessageCircle, Phone } from "lucide-react";
import { academy } from "@/data/academy";
import { EnquireButton } from "@/components/forms/EnquiryModal";
import { Reveal } from "@/components/animations/Motion";

/** Royal indigo closing section with a curved top edge and a paper-airplane illustration. */
export function FinalCta({ title = "Ready to Begin Your Journey?", text = "Talk to our team and find the right programme for your child." }: { title?: string; text?: string }) {
  return (
    <section className="on-dark relative bg-paper" aria-labelledby="cta-title">
      <svg className="block h-16 w-full text-brand sm:h-24" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 100 C 360 0, 1080 0, 1440 100 Z" fill="currentColor" />
      </svg>
      <div className="relative -mt-px overflow-hidden bg-brand pt-10 pb-24 text-white sm:pb-28">
        <svg className="pointer-events-none absolute top-0 right-[4%] h-56 w-[min(560px,70vw)] text-gold sm:h-72" viewBox="0 0 560 280" fill="none" aria-hidden="true">
          <path d="M10 250 C 120 250, 160 120, 280 140 S 430 210, 470 90" stroke="currentColor" strokeOpacity="0.55" strokeWidth="2.5" strokeDasharray="2 10" strokeLinecap="round" />
          <g transform="translate(480 70) rotate(-28)">
            <path d="M44 0 L-36 -26 L-20 0 Z" fill="#fff000" />
            <path d="M44 0 L-20 0 L-36 26 Z" fill="#ffcb05" />
            <path d="M44 0 L-20 0 L-10 14 Z" fill="#e9a800" />
          </g>
        </svg>
        <svg className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 text-white/10" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.8" />
        </svg>
        <Reveal className="container-page relative">
          <p className="font-hand text-2xl text-gold">{academy.tagline}</p>
          <h2 id="cta-title" className="mt-3 max-w-2xl text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-lg text-white/80">{text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <EnquireButton className="btn btn-gold px-7 text-base">
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> Enquire Now
            </EnquireButton>
            <a href={academy.phone.tel} className="btn btn-ghost-dark px-7 text-base">
              <Phone className="h-4 w-4" aria-hidden="true" /> Call {academy.phone.display}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
