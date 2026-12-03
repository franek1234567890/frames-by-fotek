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