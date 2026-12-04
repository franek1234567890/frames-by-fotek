"use client";

import { useEffect, useRef } from "react";

const REVEAL_DURATION = 1000;
const REVEAL_EASING = "cubic-bezier(.16, 1, .3, 1)";

/**
 * Animacje wejścia oparte o Web Animations API.
 *
 * Świadomie NIE dodajemy klas do elementów renderowanych przez Reacta.
 * Wcześniejsza wersja dopisywała `.is-revealed` przez `classList` i przy
 * streamowanym HTML (Next 16 / PPR) trafiała w elementy, które nie zdążyły
 * się zhydratować — React zgłaszał hydration mismatch i potrafił wyczyścić
 * całą sekcję. Animacja WAAPI jest wyłącznie warstwą prezentacji, więc nie
 * uczestniczy w porównaniu hydracji.
 */
function readNumber(
  styles: CSSStyleDeclaration,
  property: string,
  fallback: number,
) {
  const value = Number.parseFloat(styles.getPropertyValue(property));
  return Number.isFinite(value) ? value : fallback;
}

function animateReveal(element: HTMLElement) {
  const styles = window.getComputedStyle(element);

  const x = styles.getPropertyValue("--reveal-x").trim() || "0px";
  const y = styles.getPropertyValue("--reveal-y").trim() || "28px";
  const scale = styles.getPropertyValue("--reveal-scale").trim() || "1";
  const blur = styles.getPropertyValue("--reveal-blur").trim();
  const delay = readNumber(styles, "--reveal-delay", 0);

  const from: Keyframe = {
    opacity: 0,
    transform: `translate3d(${x}, ${y}, 0) scale(${scale})`,
  };
  const to: Keyframe = {
    opacity: 1,
    transform: "translate3d(0, 0, 0) scale(1)",
  };

  if (blur) {
    from.filter = `blur(${blur})`;
    to.filter = "blur(0px)";
  }

  const animation = element.animate([from, to], {
    duration: REVEAL_DURATION,
    delay,
    easing: REVEAL_EASING,
    fill: "both",
  });

  // Po zakończeniu zdejmujemy animację i stan wyjściowy z CSS. Bez tego
  // `filter: blur(0px)` + `transform` zostają przypięte na stałe (przez
  // `fill: "both"`), co trzyma tekst na warstwie z filtrem i wyłącza
  // subpikselowe wygładzanie — nagłówki są wtedy trwale odrobinę miękkie.
  // Najpierw atrybut (CSS przestaje ukrywać element), potem cancel — bez mignięcia.
  animation.finished
    .then(() => {
      element.dataset.revealed = "";
      animation.cancel();
    })
    .catch(() => {
      // Animacja przerwana (np. element zniknął) — nie ma czego sprzątać.
    });
}

/**
 * Jeden obserwator dla wszystkich elementów [data-reveal].
 * Dzięki temu scroll reveal jest tani nawet przy kilkudziesięciu elementach.
 */
export function MotionProvider() {
  useEffect(() => {
    const root = document.documentElement;

    // Bez klasy `.js` nie ukrywamy niczego w CSS — animowanie od zera
    // powodowałoby mignięcie treści.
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
      // Po HMR / ponownym montażu nie animujemy ponownie tego, co już widać.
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
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.1,
      },
    );

    const register = (scope: ParentNode) => {
      const elements: Element[] =
        scope instanceof Element && scope.matches("[data-reveal]")
          ? [scope, ...scope.querySelectorAll("[data-reveal]")]
          : [...scope.querySelectorAll("[data-reveal]")];

      for (const element of elements) {
        if (observed.has(element)) continue;
        observed.add(element);

        if (element instanceof HTMLElement) {
          observer.observe(element);
        }
      }
    };

    register(document);

    // HMR / ponowne renderowanie może podmienić węzły — nowe elementy
    // muszą trafić do obserwatora, inaczej zostałyby ukryte na zawsze.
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
      const documentElement = document.documentElement;
      const max = documentElement.scrollHeight - window.innerHeight;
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
      className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-accent-strong via-accent to-transparent will-change-transform"
    />
  );
}

/**
 * Licznik animowany po wejściu w viewport.
 * Wartość końcowa jest renderowana na serwerze, więc działa też bez JS.
 */
export function Counter({
  value,
  suffix = "",
  className,
  duration = 1400,
}: {
  value: number;
  suffix?: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    element.textContent = `0${suffix}`;

    let frame = 0;
    let started = false;

    const run = () => {
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = `${Math.round(value * eased)}${suffix}`;

        if (progress < 1) {
          frame = window.requestAnimationFrame(tick);
        }
      };

      frame = window.requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) {
      run();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || started) return;
        started = true;
        observer.disconnect();
        run();
      },
      { threshold: 0.5 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [duration, suffix, value]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}
