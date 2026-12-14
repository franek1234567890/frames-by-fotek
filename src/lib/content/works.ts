/**
 * Portfolio — jedyne miejsce, które edytujesz, żeby dodać realizację.
 *
 * Jak dodać projekt:
 *   1. Wrzuć miniaturę do `public/works/` (np. `public/works/reel-01.jpg`).
 *      Zalecane proporcje: 16:10 dla projektów wyróżnionych i 4:5 dla
 *      pozostałych (miniatura jest przycinana wypełnieniem).
 *   2. Dopisz obiekt na końcu tablicy `works` poniżej.
 *   3. Opcjonalnie dodaj film do `public/works/` i wskaż go w `video`
 *      (plik .mp4/.webm) albo wklej adres osadzenia YouTube/Vimeo.
 *
 * Filtry kategorii i układy kafelków budują się same na podstawie danych.
 * Gdy `works` jest puste, sekcja pokazuje przygotowany stan pusty.
 */
export const workCategories = [
  "Reels",
  "Shorts",
  "Video Editing",
  "Motion Design",
  "Social Media",
] as const;

export type WorkCategory = (typeof workCategories)[number];

export type Work = {
  /** Unikalny identyfikator (małe litery, myślniki). */
  id: string;
  title: string;
  category: WorkCategory;
  description?: string;
  /** Ścieżka do miniatury, np. "/works/reel-01.jpg". */
  thumbnail: string;
  /** Opcjonalny plik wideo (.mp4/.webm) albo adres embed YouTube/Vimeo. */
  video?: string;
  /** Opcjonalny link do publikacji. */
  externalUrl?: string;
  /** Wyróżnione projekty zajmują szerszy kafelek i otwierają siatkę. */
  featured?: boolean;
};

export const works: Work[] = [];
