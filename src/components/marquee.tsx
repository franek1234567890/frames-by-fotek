"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "../lib/utils";

/**
 * Nieskończony, płynny pasek przewijany (marquee / infinite ticker).
 *
 * Animacja działa tylko wtedy, gdy pasek jest widoczny w viewportie
 * (IntersectionObserver) — tak jak w wersji z `main`. Kluczowe właściwości
 * wymuszamy `!important` wewnątrz `<style>`, żeby nadpisać globalny reset
 * dla `prefers-reduced-motion`.
 */
export function Marquee({
  children,
  reverse = false,
  duration = 40,
  className,
}: {
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
  className?: string;
}) {
  const id = useId();
  const uid = `mq_${id}`;
  const animName = reverse ? "marquee-scroll-reverse" : "marquee-scroll";
  const wrapperRef = useRef<HTMLDivElement>(null);
  // Start "running" so the marquee also animates in environments without
  // IntersectionObserver; the observer pauses it when it leaves the viewport.
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const el = wrapperRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @keyframes ${animName} {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .${uid} {
          animation: ${animName} ${duration}s linear infinite !important;
          display: flex !important;
          width: max-content !important;
        }
        .${uid} > * {
          animation: none !important;
          display: flex !important;
        }
      `}</style>
      <div
        ref={wrapperRef}
        className={cn("flex w-full overflow-hidden", className)}
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
        } as CSSProperties}
      >
        <div
          aria-hidden="true"
          className={cn("flex shrink-0", uid)}
          style={{
            display: "flex",
            width: "max-content",
            animationPlayState: isVisible ? "running" : "paused",
          }}
        >
          <div className="flex shrink-0 items-center gap-6 pr-10">
            {children}
          </div>
          <div className="flex shrink-0 items-center gap-6 pr-10" aria-hidden="true">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
