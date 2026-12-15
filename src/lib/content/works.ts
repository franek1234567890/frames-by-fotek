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
  "Video editing",
  "Motion design",
  "Social media",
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

export const works: Work[] = [
  {
    id: "reel-01",
    title: "Reel Firmowy Q4",
    category: "Reels",
    thumbnail: "/works/reel-01.jpg",
    video: "/works/reel-01.mp4",
    description: "Kompaktowy reel firmowy na koniec kwartału, pokazujący najważniejsze momenty kampanii.",
    featured: true,
  },
  {
    id: "short-01",
    title: "Short: Metro Life",
    category: "Shorts",
    thumbnail: "/works/short-01.jpg",
    description: "Krótki film o przemianie miejskiej, kręcony na iPhone 15 Pro.",
  },
  {
    id: "edit-01",
    title: "Cut: Portrait Series",
    category: "Video editing",
    thumbnail: "/works/edit-01.jpg",
    video: "/works/edit-01.mp4",
    description: "Serie portretów w kolorystyce cinematographique, poźniej przetworzona w DaVinci Resolve.",
  },
  {
    id: "motion-01",
    title: "Motion: Brand Intro",
    category: "Motion design",
    thumbnail: "/works/motion-01.jpg",
    video: "/works/motion-01.mp4",
    description: "Animowany intro do marki w stylu retro-futurystycznym, After Effects + Cinema 4D.",
  },
  {
    id: "social-01",
    title: "Social: Campaign Teaser",
    category: "Social media",
    thumbnail: "/works/social-01.jpg",
    video: "/works/social-01.mp4",
    description: "Kilsekowy teaser na Instagram i TikTok, dynamiczny montaż z napisami typowymi dla platform.",
  },
];
