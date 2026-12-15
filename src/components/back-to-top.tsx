"use client";

import { useEffect, useState } from "react";
import { scrollToTop as smoothScrollToTop } from "../lib/scroll";
import { ArrowUpIcon } from "./icons";

const CIRCUMFERENCE = 2 * Math.PI * 18;

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;

      setProgress(max > 0 ? Math.min(y / max, 1) : 0);
      setVisible(y > window.innerHeight * 0.8);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={smoothScrollToTop}
      aria-label="Powrót na górę strony"
      className="group fixed bottom-5 right-5 z-40 grid size-11 place-items-center rounded-full border border-line bg-ink-2 text-paper transition-[opacity,transform,border-color] duration-300 hover:border-line-strong sm:bottom-6 sm:right-6"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(8px)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 44 44"
        className="absolute inset-0 size-full -rotate-90"
      >
        <circle
          cx="22"
          cy="22"
          r="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.14"
        />
        <circle
          cx="22"
          cy="22"
          r="18"
          fill="none"
          stroke="var(--color-violet-light)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeDasharray={`${progress * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
        />
      </svg>
      <ArrowUpIcon className="size-4 transition-transform duration-300 ease-[var(--ease-brand)] group-hover:-translate-y-0.5" />
    </button>
  );
}
