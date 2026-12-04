/**
 * Wspólny silnik efektów zależnych od scrolla.
 *
 * Jedna pętla rAF obsługuje wszystkie zapisane efekty. Efekty rejestrują się
 * w komponentach, które renderują dane elementy (nie globalnie w layoucie),
 * dzięki czemu pierwszy zapis do DOM następuje dopiero po hydracji tych
 * elementów — inaczej React zgłasza hydration mismatch.
 */

export type ScrollState = {
  /** Aktualne przewinięcie strony w pikselach. */
  scrollY: number;
  /** Wysokość viewportu w pikselach. */
  viewport: number;
};

export type ScrollEffect = (state: ScrollState) => void;

const effects = new Set<ScrollEffect>();
let frame = 0;
let listening = false;

function measure(): ScrollState {
  return { scrollY: window.scrollY, viewport: window.innerHeight };
}

function run() {
  frame = 0;
  const state = measure();
  for (const effect of effects) effect(state);
}

function schedule() {
  if (frame) return;
  frame = window.requestAnimationFrame(run);
}

function start() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
}

function stop() {
  if (!listening) return;
  listening = false;
  window.removeEventListener("scroll", schedule);
  window.removeEventListener("resize", schedule);
  if (frame) window.cancelAnimationFrame(frame);
  frame = 0;
}

/**
 * Rejestruje efekt wywoływany przy scrollu i zmianie rozmiaru okna.
 * Zwraca funkcję odpinającą. Przy `prefers-reduced-motion` nic nie robi.
 */
export function subscribeScrollEffect(effect: ScrollEffect) {
  if (typeof window === "undefined") return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }

  effects.add(effect);
  start();
  // Pierwsza klatka od razu, żeby elementy nie czekały na ruch użytkownika.
  effect(measure());

  return () => {
    effects.delete(effect);
    if (effects.size === 0) stop();
  };
}
