import type { CSSProperties } from "react";

/** Łączy klasy warunkowo, bez zewnętrznych zależności. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Ustawia opóźnienie animacji reveal przez CSS custom property.
 * Rzutowanie jest potrzebne, bo React nie zna custom properties w CSSProperties.
 */
export function revealDelay(ms: number): CSSProperties {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("pl-PL").format(value);
}
