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

// Kilka powtórzeń zestawu, żeby pętla nie pokazywała pustki na ultrawide / 4K.
const loopWords = Array.from({ length: 6 }, () => words).flat();

export function Ticker() {
  const ref = useRef<HTMLDivElement>(null);

  // Stan widoczności sekcji – oddzielny od animacji marquee.
  const [isSectionVisible, setIsSectionVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduced || !("IntersectionObserver" in window)) {
      // fallback – natychmiastowe pokazanie bez obserwatora
      // Używamy requestAnimationFrame, aby uniknąć setState w efekcie
      requestAnimationFrame(() => setIsSectionVisible(true));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsSectionVisible(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transform: isSectionVisible ? "translateX(0)" : "translateX(105%)",
        opacity: isSectionVisible ? 1 : 0,
        transition:
          "transform 1.2s cubic-bezier(.16,1,.3,1), opacity 1.2s cubic-bezier(.16,1,.3,1)",
      }}
      className="bg-bg-soft py-5 will-change-transform"
    >
      <p className="sr-only">
        Montaż, kolor, motion design, reels, shorts, social media, dźwięk
        i finishing.
      </p>

      <div aria-hidden="true">
        <Marquee duration={30}>
          {loopWords.map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="flex items-center gap-6"
            >
              <span className="font-mono text-[10px] uppercase tracking-[.22em] text-muted">
                {word}
              </span>
              <span className="h-1 w-1 rounded-full bg-accent" />
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  );
}