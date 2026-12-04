"use client";

import { useEffect, useRef } from "react";
import { subscribeScrollEffect } from "../lib/scroll-fx";

/**
 * Warstwa dekoracyjna przesuwana względem viewportu.
 *
 * Wartość trafia do CSS custom property `--parallax-y`, więc React nie
 * przerenderowuje się przy każdym pikselu. Efekt żyje w tym komponencie,
 * więc pierwszy zapis do DOM wykonuje się po jego hydracji.
 */
export function Parallax({
  speed,
  className,
}: {
  /** Prędkość przesunięcia, np. 0.16 albo -0.1. */
  speed: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let offset = 0;

    return subscribeScrollEffect(({ scrollY, viewport }) => {
      const rect = element.getBoundingClientRect();

      if (rect.bottom < -viewport * 0.75 || rect.top > viewport * 1.75) {
        return;
      }

      // Odejmujemy aktualne przesunięcie, żeby pomiar nie wchodził w pętlę
      // (transform zmieniałby rect i wartość uciekałaby z każdą klatką).
      const layoutTop = rect.top + scrollY - offset;
      const center = layoutTop + rect.height / 2;
      const distance = (center - (scrollY + viewport / 2)) / viewport;

      offset = distance * speed * viewport;
      element.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
    });
  }, [speed]);

  return (
    <div ref={ref} aria-hidden="true" data-parallax="" className={className} />
  );
}

/** Delikatne wygaszanie i cofanie treści hero podczas przewijania. */
export function useHeroScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    return subscribeScrollEffect(({ scrollY, viewport }) => {
      const height = element.offsetHeight || viewport;
      const progress = Math.min(Math.max(scrollY / height, 0), 1);
      element.style.setProperty("--hero-scroll", progress.toFixed(4));
    });
  }, []);

  return ref;
}
