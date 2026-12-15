"use client";

import { useEffect, useRef } from "react";

/**
 * Subtelna poświata podążająca za kursorem (wersja z pierwotnego portfolio).
 * Renderuje niewidzialną warstwę z radial-gradientem podświetlenia.
 * Wyłączona na urządzeniach dotykowych i przy `prefers-reduced-motion`.
 */
export function CursorFollower() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    if (window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        glow.style.setProperty("--cx", `${event.clientX}px`);
        glow.style.setProperty("--cy", `${event.clientY}px`);
      });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] transition-opacity duration-1000"
      style={{
        background:
          "radial-gradient(600px circle at var(--cx, -999px) var(--cy, -999px), rgba(139, 92, 246, 0.07), transparent 50%)",
      }}
    />
  );
}
