"use client";

import {
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

/**
 * Ustawia `--mx` / `--my` na kafelku z atrybutem `data-spotlight`, żeby CSS
 * mogło narysować poświatę dokładnie pod kursorem (jak w pierwotnym
 * portfolio). Reaguje tylko na mysz — dotyk i klawiatura nie dostają glow.
 */
export function SpotlightGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const frame = useRef(0);

  useEffect(() => {
    return () => {
      if (frame.current) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    const target = event.target as HTMLElement;
    const card = target.closest<HTMLElement>("[data-spotlight]");
    if (!card) return;

    if (frame.current) window.cancelAnimationFrame(frame.current);

    frame.current = window.requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  };

  return (
    <div className={className} onPointerMove={onPointerMove}>
      {children}
    </div>
  );
}
