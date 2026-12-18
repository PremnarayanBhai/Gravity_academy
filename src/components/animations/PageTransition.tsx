"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { animate, useReducedMotion } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentProps, type MouseEvent } from "react";

type Navigate = (href: string) => void;
const TransitionContext = createContext<Navigate | null>(null);

type Flight = { w: number; h: number; d: string; total: number };

/** Signature route transition: a yellow paper airplane flies an orbital curve, trailing a dotted
 *  path, through a soft indigo curved wipe that covers the old page and reveals the new one. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [flight, setFlight] = useState<Flight | null>(null);
  const wipeRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const maskRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const busy = useRef(false);
  const arrived = useRef<() => void>(() => {});
  const lastPath = useRef(pathname);
  const pendingHref = useRef("/");
  // Where to scroll once the pending page mounts; kept apart from `arrived` so a slow navigation
  // that outlasts the safety timeout still lands on its section (or the top).
  const scrollFor = useRef<URL | null>(null);

  useEffect(() => {
    if (pathname !== lastPath.current) {
      lastPath.current = pathname;
      const dest = scrollFor.current;
      if (dest?.pathname === pathname) {
        scrollFor.current = null;
        const target = dest.hash && document.getElementById(decodeURIComponent(dest.hash.slice(1)));
        if (target) target.scrollIntoView({ behavior: "instant" });
        else window.scrollTo({ top: 0, behavior: "instant" });
      }
      arrived.current();
    }
  }, [pathname]);

  const navigate = useCallback<Navigate>(
    (href) => {
      if (busy.current) return;
      if (reduce) return router.push(href);
      pendingHref.current = href;
      scrollFor.current = new URL(href, window.location.href);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const total = w < 768 ? 0.5 : 0.72;
      // Orbital arc: enters bottom-left, loops up through the centre, exits top-right.
      const d = `M ${-0.08 * w} ${0.86 * h} C ${0.28 * w} ${0.98 * h}, ${0.36 * w} ${0.2 * h}, ${0.6 * w} ${0.38 * h} S ${0.92 * w} ${0.4 * h}, ${1.1 * w} ${0.06 * h}`;
      busy.current = true;
      setFlight({ w, h, d, total });
    },
    [reduce, router],
  );

  // Run the choreography once the overlay is mounted.
  useEffect(() => {
    if (!flight) return;
    const { w, h, total } = flight;
    const wipe = wipeRef.current!;
    const trail = trailRef.current!;
    const plane = planeRef.current!;
    const len = trail.getTotalLength();
    // Solid mask stroke reveals the dotted trail behind the plane.
    const mask = maskRef.current!;
    mask.style.strokeDasharray = `${len} ${len}`;
    mask.style.strokeDashoffset = String(len);
    const href = pendingHref.current;
    let cancelled = false;
    const half = total / 2;

    // Curved-edge wipe; `p` from 0 (offscreen left) → 1 (covering) → 2 (offscreen right).
    const wipePath = (p: number) => {
      const x = (p - 1) * (w + 0.35 * w);
      const bulge = 0.18 * w * (p < 1 ? 1 : -1);
      return `M ${x - w * 1.4} 0 H ${x + w} Q ${x + w + bulge} ${h / 2} ${x + w} ${h} H ${x - w * 1.4} Z`;
    };

    const flightAnim = animate(0, 1, {
      duration: total,
      ease: [0.45, 0, 0.25, 1],
      onUpdate: (v) => {
        const at = trail.getPointAtLength(v * len);
        const ahead = trail.getPointAtLength(Math.min(len, v * len + 2));
        const angle = (Math.atan2(ahead.y - at.y, ahead.x - at.x) * 180) / Math.PI;
        plane.setAttribute("transform", `translate(${at.x} ${at.y}) rotate(${angle})`);
        mask.style.strokeDashoffset = String(len * (1 - v));
        trail.style.opacity = String(v < 0.8 ? 0.7 : 0.7 * (1 - (v - 0.8) / 0.2));
      },
    });

    const cover = animate(0, 1, {
      duration: half,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (p) => wipe.setAttribute("d", wipePath(p)),
    });

    const reveal = () =>
      animate(1, 2, {
        duration: half,
        ease: [0.65, 0, 0.35, 1],
        onUpdate: (p) => wipe.setAttribute("d", wipePath(p)),
        onComplete: async () => {
          await flightAnim;
          if (cancelled) return;
          busy.current = false;
          setFlight(null);
        },
      });

    let safety: number | undefined;
    cover.then(() => {
      if (cancelled) return;
      if (href === lastPath.current) return reveal();
      arrived.current = () => {
        arrived.current = () => {};
        window.clearTimeout(safety);
        reveal();
      };
      // Never leave the page covered if navigation is slow or fails.
      safety = window.setTimeout(() => arrived.current(), 2500);
      router.push(href);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(safety);
      flightAnim.stop();
      cover.stop();
    };
  }, [flight, router]);

  return (
    <TransitionContext.Provider value={navigate}>
      {children}
      {flight && (
        <svg
          className="pointer-events-none fixed inset-0 z-40 h-full w-full"
          viewBox={`0 0 ${flight.w} ${flight.h}`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="wipe-fill" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#30318f" />
              <stop offset="1" stopColor="#151747" />
            </linearGradient>
            <mask id="trail-mask" maskUnits="userSpaceOnUse">
              <path ref={maskRef} d={flight.d} fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" style={{ strokeDasharray: "0 1000000" }} />
            </mask>
          </defs>
          <path ref={wipeRef} fill="url(#wipe-fill)" d="M -9999 0 Z" />
          <path
            ref={trailRef}
            d={flight.d}
            fill="none"
            stroke="#ffcb05"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="1 11"
            mask="url(#trail-mask)"
          />
          <g ref={planeRef} transform="translate(-200 -200)">
            <PlaneGlyph />
          </g>
        </svg>
      )}
    </TransitionContext.Provider>
  );
}

/** Paper airplane pointing along +x, centred on the origin. */
export function PlaneGlyph({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <path d="M26 0 L-22 -17 L-12 0 Z" fill="#fff000" />
      <path d="M26 0 L-12 0 L-22 17 Z" fill="#ffcb05" />
      <path d="M26 0 L-12 0 L-6 9 Z" fill="#e9b200" />
    </g>
  );
}

function isPlainLeftClick(e: MouseEvent<HTMLAnchorElement>) {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.defaultPrevented;
}

/** next/link that plays the paper-airplane transition for in-app page changes. */
export function TransitionLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const go = useContext(TransitionContext);
  const pathname = usePathname();
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        const target = new URL(href, window.location.href);
        if (!go || !isPlainLeftClick(e) || target.origin !== window.location.origin) return;
        if (target.pathname === pathname) return; // same page (incl. query/hash): normal behaviour
        e.preventDefault();
        go(target.pathname + target.search + target.hash);
      }}
    />
  );
}
