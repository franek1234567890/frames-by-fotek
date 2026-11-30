/**
 * Wspólny mostek do płynnego przewijania.
 *
 * Lenis jest rejestrowany przez <SmoothScroll />. Komponenty (menu, dialogi,
 * powrót na górę) nie importują biblioteki bezpośrednio — dzięki temu działa
 * też fallback, gdy Lenis nie wystartuje (np. reduced motion / brak JS).
 */
type SmoothScroller = {
  scrollTo: (
    target: number | string | Element,
    options?: { offset?: number; duration?: number; force?: boolean },
  ) => void;
  stop: () => void;
  start: () => void;
};

let scroller: SmoothScroller | null = null;

export function registerSmoothScroller(next: SmoothScroller | null) {
  scroller = next;
}

/** Blokuje przewijanie strony (menu mobilne, dialogi) i zatrzymuje Lenis. */
export function setScrollLocked(locked: boolean) {
  document.documentElement.classList.toggle("overflow-hidden", locked);

  if (locked) {
    scroller?.stop();
  } else {
    scroller?.start();
  }
}

/** Powrót na górę — przez Lenis, z natywnym fallbackiem. */
export function scrollToTop() {
  if (scroller) {
    scroller.scrollTo(0, { duration: 1.1 });
    return;
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
}
