"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { registerSmoothScroller, setScrollLocked } from "../lib/scroll";

/**
 * Odstęp kotwicy od góry. `html` ma `scroll-padding-top: 96px`, a Lenis dolicza
 * go do celu sam — dlatego tutaj nie dodajemy własnego offsetu (podwójny
 * odstęp zostawiałby pod nagłówkiem 180 px pustki).
 */
const ANCHOR_OFFSET = 0;

/**
 * Płynne przewijanie całej strony (Lenis).
 *
 * Lenis nie podmienia scrolla na transform — nadal przewija dokument natywnie,
 * więc działają sticky, IntersectionObserver i kotwice. `respectReducedMotion`
 * wyłącza wygładzanie dla osób z ustawieniem ograniczonego ruchu.
 */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      autoRaf: true,
      autoResize: true,
      allowNestedScroll: true,
      respectReducedMotion: true,
    });

    registerSmoothScroller(lenis);

    if (process.env.NODE_ENV !== "production") {
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    }

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>('a[href^="#"]')
          : null;

      // Skip link ma działać natychmiast i natywnie — to element a11y.
      if (!target || target.classList.contains("skip-link")) return;

      const href = target.getAttribute("href");
      if (!href || href === "#") return;

      const section = document.getElementById(href.slice(1));
      if (!section) return;

      event.preventDefault();

      const run = () => {
        // Link mógł być kliknięty z otwartego menu/dialogu — przed jazdą
        // upewniamy się, że blokada przewijania jest zdjęta, inaczej Lenis
        // zignorowałby scrollTo (jest zatrzymany).
        setScrollLocked(false);
        lenis.scrollTo(section, { offset: ANCHOR_OFFSET, duration: 1.1 });
        window.history.pushState(null, "", href);
      };

      const dialog = target.closest("dialog");
      if (dialog?.open) {
        // Menu mobilne zamyka się animacją — czekamy na `close` i dwie klatki,
        // żeby React zdążył zdjąć scroll-lock i przemalować ikonę.
        dialog.addEventListener(
          "close",
          () => {
            window.requestAnimationFrame(() => {
              window.requestAnimationFrame(run);
            });
          },
          { once: true },
        );
        return;
      }

      run();
    };

    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      registerSmoothScroller(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
