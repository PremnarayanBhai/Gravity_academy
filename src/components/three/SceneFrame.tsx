"use client";

import Image from "next/image";
import { Component, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import type { SceneQuality } from "./StudyScene";

type SceneProps = { animate: boolean; track: boolean; quality: SceneQuality; eventSource?: React.RefObject<HTMLElement | null>; onReady?: () => void };

class SceneErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function hasWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2") ?? document.createElement("canvas").getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext(); // free the probe context; browsers cap live contexts
    return !!gl;
  } catch {
    return false;
  }
}

// One stable subscribe function per query, so useSyncExternalStore does not resubscribe every render.
const subscribers = new Map<string, (cb: () => void) => () => void>();
const subscribeMedia = (q: string) => {
  let sub = subscribers.get(q);
  if (!sub) {
    sub = (cb) => {
      const m = window.matchMedia(q);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    };
    subscribers.set(q, sub);
  }
  return sub;
};
function useMedia(query: string, serverValue = false) {
  return useSyncExternalStore(subscribeMedia(query), () => window.matchMedia(query).matches, () => serverValue);
}

/**
 * Hosts a lazily loaded WebGL scene with: static poster first paint, WebGL / error fallback,
 * pause control, reduced-motion support, offscreen pausing and lighter mobile quality.
 */
export function SceneFrame({
  load,
  poster,
  posterAlt,
  className = "",
  label,
  sizes,
}: {
  load: () => Promise<{ default: React.ComponentType<SceneProps> }>;
  poster?: string;
  posterAlt: string;
  className?: string;
  label: string;
  sizes?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [Scene, setScene] = useState<React.ComponentType<SceneProps> | null>(null);
  // Lazy init is hydration-safe: nothing WebGL-related renders until the scene bundle has loaded.
  const [supported] = useState(() => typeof window === "undefined" || hasWebGL());
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const finePointer = useMedia("(hover: hover) and (pointer: fine)");
  const small = useMedia("(max-width: 767px)");

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Load the 3D bundle only once the frame is near the viewport and the browser is idle.
  useEffect(() => {
    if (!inView || Scene || !supported) return;
    let cancelled = false;
    const start = () => load().then((m) => !cancelled && setScene(() => m.default)).catch(() => {}); // chunk failed: keep the poster
    const idle = typeof window.requestIdleCallback === "function";
    const id = idle ? window.requestIdleCallback(start, { timeout: 1200 }) : window.setTimeout(start, 200);
    return () => {
      cancelled = true;
      if (idle) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, [inView, Scene, load, supported]);

  const animate = inView && !paused && !reduce;
  const quality: SceneQuality = small || !finePointer || (typeof navigator !== "undefined" && (navigator.hardwareConcurrency ?? 8) <= 4) ? "low" : "high";
  const posterEl = poster ? (
    <Image src={poster} alt={posterAlt} fill priority sizes={sizes ?? "(max-width: 1024px) 100vw, 52vw"} className="object-contain" />
  ) : (
    <div className="skeleton absolute inset-8 rounded-[2rem] opacity-60" />
  );

  return (
    <div ref={host} className={`relative ${className}`}>
      <div className="absolute inset-0" role="img" aria-label={label}>
      <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`} aria-hidden="true">
        {posterEl}
      </div>
      {supported && Scene && (
        <SceneErrorBoundary fallback={<div className="absolute inset-0">{posterEl}</div>}>
          <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
            <Scene animate={animate} track={finePointer && !reduce} quality={quality} eventSource={host} onReady={() => setTimeout(() => setReady(true), 120)} />
          </div>
        </SceneErrorBoundary>
      )}
      </div>
      {supported && Scene && !reduce && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="absolute right-3 bottom-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-brand shadow-soft ring-1 ring-line backdrop-blur transition hover:bg-white"
          aria-label={paused ? "Play animation" : "Pause animation"}
          aria-pressed={paused}
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
