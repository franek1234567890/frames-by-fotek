"use client";

import { useEffect, useRef } from "react";

/**
 * Subtelny glow podążający za kursorem.
 * Renderuje niewidzialną warstwę z radial-gradient podświetleniem.
 */
export function CursorFollower() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    // Wyłącz na urządzeniach dotykowych
    if (window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;

    const onPointerMove = (event: PointerEvent) => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        glow.style.setProperty("--cx", `${event.clientX}px`);
        glow.style.setProperty("--cy", `${event.clientY}px`);
      });
    };

    window.addEventListener("pointermove", onPointerMove);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] hidden transition-opacity duration-1000 lg:block"
      style={{
        background:
          "radial-gradient(600px circle at var(--cx, -999px) var(--cy, -999px), rgba(124,58,237,.06), transparent 50%)",
      }}
    />
  );
}