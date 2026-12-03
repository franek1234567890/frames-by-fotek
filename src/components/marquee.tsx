"use client";

import { useId } from "react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "../lib/utils";

/**
 * Nieskończony, płynny pasek przewijany (marquee / infinite ticker).
 *
 * Działa niezależnie od systemowego `prefers-reduced-motion`, bo kluczowe
 * właściwości animacji wymuszamy `!important` wewnątrz `<style>`, co
 * nadpisuje globalny reset.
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
        className={cn(
          "flex w-full overflow-hidden",
          className,
        )}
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
          style={{ display: "flex", width: "max-content" }}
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