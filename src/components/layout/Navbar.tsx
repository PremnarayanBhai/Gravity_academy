"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { MessageCircle, Phone, X } from "lucide-react";
import { academy, nav } from "@/data/academy";
import { TransitionLink } from "@/components/animations/PageTransition";
import { useEnquiry } from "@/components/forms/EnquiryModal";
import { Logo } from "./Logo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const open = useEnquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`pointer-events-auto mx-auto flex max-w-[1320px] items-center justify-between gap-4 rounded-[1.4rem] bg-white/95 pr-2 pl-4 ring-1 ring-line/80 backdrop-blur-md transition-all duration-300 sm:pr-3 sm:pl-6 ${
          scrolled ? "h-[64px] shadow-soft" : "h-[68px] shadow-[0_6px_24px_-14px_rgb(21_23_71/0.25)] lg:h-20"
        }`}
      >
        <TransitionLink href="/" className="shrink-0 rounded-lg">
          <Logo className={`w-auto transition-all duration-300 ${scrolled ? "h-9" : "h-10 lg:h-11"}`} />
        </TransitionLink>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <TransitionLink
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative flex h-11 items-center rounded-full px-5 font-display text-[0.95rem] font-semibold transition-colors ${
                      active ? "text-brand" : "text-ink/75 hover:text-brand"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-lavender"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      >
                        {/* small orbital dot circling the active item */}
                        <span className="absolute inset-[-3px] animate-orbit" aria-hidden="true">
                          <span className="absolute top-1/2 -right-0.5 h-2 w-2 -translate-y-1/2 rounded-full bg-gold ring-2 ring-white" />
                        </span>
                      </motion.span>
                    )}
                    <span className="relative">{item.label}</span>
                    {!active && (
                      <span className="absolute inset-x-5 bottom-2 h-0.5 origin-left scale-x-0 rounded-full bg-gold transition-transform duration-200 group-hover:scale-x-100" />
                    )}
                  </TransitionLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href={academy.phone.tel} className="hidden items-center gap-2.5 rounded-full px-3 py-2 font-display text-sm font-bold text-navy transition-colors hover:text-brand lg:flex">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-lavender text-brand">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </span>
            {academy.phone.display}
          </a>
          <button type="button" onClick={() => open()} className="btn btn-gold min-h-11 px-4 text-sm sm:px-6 sm:text-[0.95rem]">
            Enquire<span className="hidden sm:inline"> Now</span>
          </button>
          <MobileNavigation pathname={pathname} />
        </div>
      </div>
    </header>
  );
}

function MobileNavigation({ pathname }: { pathname: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [isOpen, setOpen] = useState(false);
  const open = useEnquiry();

  // Close the drawer whenever the route changes.
  useEffect(() => ref.current?.close(), [pathname]);
  // The drawer is md:hidden; close it if the viewport widens, or the hidden modal leaves the page inert.
  useEffect(() => {
    const m = window.matchMedia("(min-width: 768px)");
    const onChange = () => m.matches && ref.current?.close();
    m.addEventListener("change", onChange);
    return () => m.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <button
        type="button"
        className="relative grid h-11 w-11 place-items-center rounded-full bg-lavender text-brand md:hidden"
        aria-label="Open menu"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
      >
        <span className="flex w-5 flex-col gap-[5px]" aria-hidden="true">
          <span className="h-0.5 w-5 rounded-full bg-current" />
          <span className="h-0.5 w-3.5 rounded-full bg-current" />
          <span className="h-0.5 w-5 rounded-full bg-current" />
        </span>
      </button>
      <dialog
        ref={ref}
        aria-label="Menu"
        onToggle={(e) => setOpen(e.currentTarget.open)}
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        className="dialog mobile-drawer inset-y-0 right-0 left-auto h-dvh w-[min(88vw,380px)] md:hidden"
      >
        <div className="on-dark relative flex h-full flex-col overflow-hidden bg-brand px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-white">
          <svg className="pointer-events-none absolute -right-24 bottom-24 h-80 w-80 text-white/10" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="0.8" />
            <circle cx="50" cy="50" r="32" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1.5 3" />
            <circle cx="96" cy="50" r="2.4" fill="var(--color-gold)" />
          </svg>
          <div className="flex items-center justify-between">
            <Logo tone="dark" className="h-10 w-auto" />
            <button type="button" onClick={() => ref.current?.close()} className="grid h-11 w-11 place-items-center rounded-full bg-white/10" aria-label="Close menu">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-12">
            <ul className="space-y-1">
              {nav.map((item, i) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href} className="drawer-item" style={{ transitionDelay: `${80 + i * 50}ms` }}>
                    <TransitionLink
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => ref.current?.close()}
                      className="flex min-h-14 items-center justify-between rounded-2xl px-4 font-display text-3xl font-extrabold"
                    >
                      {item.label}
                      {active && <span className="h-2.5 w-2.5 rounded-full bg-gold" aria-hidden="true" />}
                    </TransitionLink>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="relative mt-auto space-y-3">
            <button type="button" className="btn btn-gold w-full" onClick={() => { ref.current?.close(); open(); }}>
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> Enquire Now
            </button>
            <a href={academy.phone.tel} className="btn btn-ghost-dark w-full">
              <Phone className="h-4 w-4" aria-hidden="true" /> {academy.phone.display}
            </a>
            <p className="pt-2 text-center font-hand text-xl text-gold">{academy.tagline}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
