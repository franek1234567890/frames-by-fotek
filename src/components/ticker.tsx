"use client";

import { useEffect, useRef, useState } from "react";
import { Marquee } from "./marquee";

const words = [
  "Montaż",
  "Kolor",
  "Motion design",
  "Reels",
  "Shorts",
  "Social media",
  "Dźwięk",
  "Finishing",
];

export function Ticker() {
  const [entered, setEntered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || entered) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduced || !("IntersectionObserver" in window)) {
      // Odroczone, żeby nie triggerować cascading render w trakcie efektu
      const id = requestAnimationFrame(() => setEntered(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [entered]);

  return (
    <div
      ref={ref}
      style={{
        transform: entered ? "translateX(0)" : "translateX(105%)",
        opacity: entered ? 1 : 0,
        transition:
          "transform 1.2s cubic-bezier(.16,1,.3,1), opacity 1.2s cubic-bezier(.16,1,.3,1)",
      }}
      className="border-y border-line bg-bg-soft py-4 will-change-transform"
    >
      <Marquee duration={34}>
        {words.map((word) => (
          <span key={word} className="flex items-center gap-6">
            <span className="font-mono text-[10px] uppercase tracking-[.22em] text-muted">
              {word}
            </span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-accent"
            />
          </span>
        ))}
      </Marquee>
    </div>
  );
}