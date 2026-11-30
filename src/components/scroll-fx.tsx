"use client";

import { useEffect } from "react";

/**
 * Lekkie efekty zależne od scrolla:
 * - [data-parallax="0.12"] — przesunięcie elementu względem viewportu,
 * - [data-hero-scroll] — delikatne wygaszanie i cofanie treści hero.
 *
 * Jedna pętla rAF na wszystkie elementy. Wartości idą przez CSS custom
 * properties, więc React nie przerenderowuje się przy każdym pikselu.
 */
export function ScrollFX() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const parallax = [...document.querySelectorAll<HTMLElement>("[data-parallax]")]
      .map((element) => ({
        element,
        speed: Number.parseFloat(element.dataset.parallax ?? "0"),
      }))
      .filter((item) => Number.isFinite(item.speed) && item.speed !== 0);

    const hero = document.querySelector<HTMLElement>("[data-hero-scroll]");

    if (parallax.length === 0 && !hero) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;

      for (const item of parallax) {
        const { element, speed } = item;
        const rect = element.getBoundingClientRect();

        if (rect.bottom < -viewport * 0.75 || rect.top > viewport * 1.75) {
          continue;
        }

        // Odejmujemy aktualny parallax, żeby pomiar nie wchodził w pętlę
        // (transform zmieniałby rect i wartość uciekałaby z każdą klatką).
        const current =
          Number.parseFloat(
            element.style.getPropertyValue("--parallax-y") || "0",
          ) || 0;
        const layoutTop = rect.top + window.scrollY - current;
        const center = layoutTop + rect.height / 2;
        const offset = (center - (window.scrollY + viewport / 2)) / viewport;
        const y = offset * speed * viewport;

        element.style.setProperty("--parallax-y", `${y.toFixed(2)}px`);
      }

      if (hero) {
        const height = hero.offsetHeight || viewport;
        const progress = Math.min(Math.max(window.scrollY / height, 0), 1);
        hero.style.setProperty("--hero-scroll", progress.toFixed(4));
      }
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
