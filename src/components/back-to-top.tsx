"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpIcon } from "./icons";

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(scrollY / max, 1) : 0;

        setProgress(p);
        setVisible(scrollY > window.innerHeight * 0.6);
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const start = window.scrollY;
    const duration = 800;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(t);
      window.scrollTo(0, start * (1 - eased));

      if (t < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Powrót na górę strony"
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-bg/70 text-muted backdrop-blur-lg transition-all duration-500 hover:border-accent hover:text-accent focus-visible:outline-accent"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(16px) scale(0.9)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity={0.15}
        />
        <circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray={`${progress * 125.6} 125.6`}
          strokeLinecap="round"
          className="transition-[stroke-dasharray] duration-100"
        />
      </svg>
      <ArrowUpIcon className="h-4 w-4" />
    </button>
  );
}