"use client";

import { useEffect, useRef } from "react";

const REVEAL_DURATION = 900;
const REVEAL_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

function readDelay(styles: CSSStyleDeclaration) {
  const value = Number.parseFloat(styles.getPropertyValue("--reveal-delay"));
  return Number.isFinite(value) ? value : 0;
}

/**
 * Animacje wejścia oparte o Web Animations API.
 *
 * Nie dopisujemy klas do elementów renderowanych przez Reacta — animacja
 * jest wyłącznie warstwą prezentacji, więc nie uczestniczy w porównaniu
 * hydracji. Po zakończeniu ustawiamy `data-revealed` i zwalniamy animację,
 * żeby nie zostawiać na stałe `transform` / `opacity` na warstwie.
 */
function animateReveal(element: HTMLElement) {
  const styles = window.getComputedStyle(element);
  const variant = element.dataset.reveal ?? "up";
  const delay = readDelay(styles);

  let from: Keyframe;
  if (variant === "fade") {
    from = { opacity: 0 };
  } else if (variant === "scale") {
    from = { opacity: 0, transform: "scale(0.98)" };
  } else {
    from = { opacity: 0, transform: "translate3d(0, 24px, 0)" };
  }

  const animation = element.animate([from, { opacity: 1, transform: "none" }], {
    duration: REVEAL_DURATION,
    delay,
    easing: REVEAL_EASING,
    fill: "both",
  });

  animation.finished
    .then(() => {
      element.dataset.revealed = "";
      animation.cancel();
    })
    .catch(() => {
      // Animacja przerwana (element zniknął) — nie ma czego sprzątać.
    });
}

/**
 * Jeden obserwator dla wszystkich elementów [data-reveal].
 * Dzięki temu scroll reveal jest tani nawet przy kilkudziesięciu elementach.
 */
export function MotionProvider() {
  useEffect(() => {
    const root = document.documentElement;

    if (!root.classList.contains("js")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (
      !("IntersectionObserver" in window) ||
      typeof Element.prototype.animate !== "function"
    ) {
      root.classList.remove("js");
      return;
    }

    const revealed = new WeakSet<Element>();
    const observed = new WeakSet<Element>();

    const reveal = (element: Element) => {
      if (!(element instanceof HTMLElement) || revealed.has(element)) return;
      if (element.hasAttribute("data-revealed")) return;
      revealed.add(element);
      animateReveal(element);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          reveal(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );

    const register = (scope: ParentNode) => {
      const elements: Element[] =
        scope instanceof Element && scope.matches("[data-reveal]")
          ? [scope, ...scope.querySelectorAll("[data-reveal]")]
          : [...scope.querySelectorAll("[data-reveal]")];

      for (const element of elements) {
        if (observed.has(element)) continue;
        observed.add(element);
        if (element instanceof HTMLElement) observer.observe(element);
      }
    };

    register(document);

    // HMR albo warunkowy render mogą podmienić węzły — nowe elementy muszą
    // trafić do obserwatora, inaczej zostałyby ukryte na zawsze.
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof Element) register(node);
        }
      }
    });

    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);

  return null;
}

/** Cienka linia postępu przewijania na samej górze strony. */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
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

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left scale-x-0 bg-violet-light will-change-transform"
    />
  );
}
