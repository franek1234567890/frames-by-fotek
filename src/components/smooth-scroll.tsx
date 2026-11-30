"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { registerSmoothScroller } from "../lib/scroll";

/**
 * Płynne przewijanie całej strony.
 *
 * Lenis nie podmienia scrolla na transform — nadal przewija dokument natywnie,
 * więc działają sticky, IntersectionObserver i kotwice. `respectReducedMotion`
 * wyłącza wygładzanie dla osób z ustawieniem reduced motion.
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
        lenis.scrollTo(section, { offset: -8, duration: 1.15 });
        window.history.pushState(null, "", href);
      };

      const dialog = target.closest("dialog");
      if (dialog?.open) {
        // Menu mobilne zamyka się animacją — czekamy na `close`, dopiero
        // potem przewijamy. rAF daje Reactowi czas na zdjęcie scroll-locka.
        dialog.addEventListener(
          "close",
          () => window.requestAnimationFrame(run),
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
