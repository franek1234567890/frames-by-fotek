// ─────────────────────────────────────────────────────────────────────────────
// Marka
// ─────────────────────────────────────────────────────────────────────────────
export const brand = {
  name: "FRAMES BY FOTEK",
  tagline: "MAKE EVERY FRAME MATTER.",
  description:
    "FRAMES BY FOTEK to kreatywna marka oferująca montaż wideo i pomoc w tworzeniu profesjonalnych materiałów do mediów społecznościowych. Estetyka, dynamika, dopracowane detale i indywidualne podejście do każdego projektu.",
};

export const navLinks = [
  { href: "#portfolio", label: "Portfolio" },
  { href: "#o-mnie", label: "O mnie" },
  { href: "#uslugi", label: "Usługi" },
  { href: "#proces", label: "Proces" },
  { href: "#faq", label: "FAQ" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// Hero
// ─────────────────────────────────────────────────────────────────────────────
export const hero = {
  eyebrow: "Montaż · Kolor · Motion — Warszawa",
  lines: ["KAŻDA", "KLATKA", "MA ZNACZENIE."],
  lead: "Opowiadam historie cięciem. Montaż narracyjny, kolor i finishing dla reklam, teledysków i marek, które chcą zostać zapamiętane.",
  primaryCta: { label: "Zobacz prace", href: "#portfolio" },
  secondaryCta: "Showreel 2026",
};

export const stats = [
  { value: 15, suffix: "+", label: "lat doświadczenia" },
  { value: 200, suffix: "+", label: "zrealizowanych projektów" },
  { value: 40, suffix: "+", label: "zadowolonych klientów" },
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// Portfolio — kierunki i koncepcje
// ─────────────────────────────────────────────────────────────────────────────
export type ProjectVariant =
  | "city"
  | "product"
  | "doc"
  | "type"
  | "sport"
  | "brand";

export type Project = {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  variant: ProjectVariant;
  accent: string;
};

export const projects: Project[] = [
  {
    id: "rytm-miasta",
    index: "01",
    title: "Rytm miasta",
    category: "Reels / Shorts",
    year: "2026",
    description:
      "Koncepcja krótkiej formy opartej na rytmie miasta: szybkie cięcia, kontrast światła i dźwięk, który prowadzi uwagę od pierwszej sekundy. Kierunek do wykorzystania w kampanii lub serii social media.",
    tags: ["Reels", "Montaż", "Sound design"],
    variant: "city",
    accent: "#a78bfa",
  },
  {
    id: "produkt-w-ruchu",
    index: "02",
    title: "Produkt w ruchu",
    category: "Reklama",
    year: "2026",
    description:
      "Studyjny kierunek reklamowy: produkt jako bohater, precyzyjne przejścia i kolor, który buduje premium. Od statycznego kadru do sekwencji, która sprzedaje bez słów.",
    tags: ["Reklama", "Kolor", "Motion"],
    variant: "product",
    accent: "#f59e0b",
  },
  {
    id: "historia-bez-slow",
    index: "03",
    title: "Historia bez słów",
    category: "Dokument",
    year: "2026",
    description:
      "Kameralny portret zbudowany z detali, pauz i spojrzeń. Montaż, który zostawia przestrzeń na emocje zamiast tłumaczyć wszystko wprost.",
    tags: ["Dokument", "Narracja", "Dźwięk"],
    variant: "doc",
    accent: "#94a3b8",
  },
  {
    id: "typografia-w-ruchu",
    index: "04",
    title: "Typografia w ruchu",
    category: "Motion design",
    year: "2026",
    description:
      "Kinetyczna typografia, siatki i przejścia zsynchronizowane z muzyką. System, który można rozwinąć w pełną oprawę kampanii lub animowane napisy.",
    tags: ["Motion", "Typografia", "After Effects"],
    variant: "type",
    accent: "#c4b5fd",
  },
  {
    id: "energia-zespolu",
    index: "05",
    title: "Energia zespołu",
    category: "Sport",
    year: "2026",
    description:
      "Dynamiczny montaż sportowy: rytm, oddech i kulminacja. Cięcia prowadzą wzrok, a kolor podkreśla intensywność każdego ruchu.",
    tags: ["Sport", "Montaż", "Kolor"],
    variant: "sport",
    accent: "#fb7185",
  },
  {
    id: "marka-osobista",
    index: "06",
    title: "Marka osobista",
    category: "Social media",
    year: "2026",
    description:
      "Spójny język wizualny dla twórcy: powtarzalne formaty, mocne hooki i estetyka, która odróżnia profil od reszty feedu.",
    tags: ["Social", "Formaty", "Strategia"],
    variant: "brand",
    accent: "#f0abfc",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Usługi
// ─────────────────────────────────────────────────────────────────────────────
export type ServiceIcon =
  | "cut"
  | "reels"
  | "motion"
  | "camera"
  | "palette"
  | "social";

export type Service = {
  id: number;
  title: string;
  icon: ServiceIcon;
  description: string;
  tags: string[];
};

export const services: Service[] = [
  {
    id: 1,
    title: "VIDEO EDITING",
    icon: "cut",
    description:
      "Montaż krótkich i długich materiałów. Dynamiczne cięcia, dopasowanie muzyki, korekcja kolorów i dopracowanie całości.",
    tags: ["Montaż", "Kolor", "Dźwięk"],
  },
  {
    id: 2,
    title: "REELS & SHORTS",
    icon: "reels",
    description:
      "Krótkie, angażujące formy na Instagram Reels, TikTok i YouTube Shorts — od hooka po ostatnią klatkę.",
    tags: ["Reels", "TikTok", "Shorts"],
  },
  {
    id: 3,
    title: "MOTION DESIGN",
    icon: "motion",
    description:
      "Animacje tekstów, napisy, przejścia, efekty wizualne i elementy motion designu, które nadają materiałowi charakter.",
    tags: ["Animacja", "Typografia", "VFX"],
  },
  {
    id: 4,
    title: "VIDEO RECORDING",
    icon: "camera",
    description:
      "Nagrania na potrzeby firm, twórców i mediów społecznościowych — z myślą o montażu i finalnym formacie.",
    tags: ["Zdjęcia", "Studio", "Social"],
  },
  {
    id: 5,
    title: "CONTENT CREATION",
    icon: "palette",
    description:
      "Pomoc w wymyślaniu pomysłów, planowaniu materiałów i budowaniu spójnego contentu wokół marki.",
    tags: ["Pomysły", "Plan", "Content"],
  },
  {
    id: 6,
    title: "SOCIAL MEDIA",
    icon: "social",
    description:
      "Wsparcie w budowaniu profili i częściowe prowadzenie mediów społecznościowych — estetyka spotyka strategię.",
    tags: ["Strategia", "Profile", "Social"],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Dla kogo
// ─────────────────────────────────────────────────────────────────────────────
export const whoIWorkWith = [
  {
    title: "Firmy i lokalne biznesy",
    description:
      "Profesjonalne materiały promujące usługi i produkty, które budują zaufanie od pierwszego kadru.",
  },
  {
    title: "Twórcy internetowi",
    description:
      "Montaż materiałów, które pomagają rozwijać kanały i utrzymać uwagę widza dłużej niż kilka sekund.",
  },
  {
    title: "Kluby sportowe i trenerzy",
    description:
      "Dynamiczne filmy treningowe, sportowe i promocyjne, w których liczy się energia i rytm.",
  },
  {
    title: "Marki osobiste",
    description:
      "Spójny i estetyczny wizerunek w mediach społecznościowych — od formatu po detal.",
  },
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// Proces
// ─────────────────────────────────────────────────────────────────────────────
export const process = [
  {
    step: "01",
    title: "Kontakt",
    description: "Opowiadasz mi o swoim pomyśle i potrzebach.",
  },
  {
    step: "02",
    title: "Ustalenia",
    description: "Ustalamy zakres, materiały, styl i oczekiwany efekt.",
  },
  {
    step: "03",
    title: "Realizacja",
    description: "Przygotowuję montaż i dopracowuję szczegóły.",
  },
  {
    step: "04",
    title: "Poprawki",
    description: "Wprowadzamy uzgodnione zmiany.",
  },
  {
    step: "05",
    title: "Gotowy projekt",
    description: "Otrzymujesz materiał przygotowany do publikacji.",
  },
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// FAQ
// ─────────────────────────────────────────────────────────────────────────────
export const faq = [
  {
    question: "Jak wygląda rozpoczęcie współpracy?",
    answer:
      "Wystarczy skontaktować się ze mną i opisać swój pomysł. Następnie ustalimy szczegóły projektu, zakres i termin.",
  },
  {
    question: "Czy współpraca odbywa się zdalnie?",
    answer:
      "Tak. Współpracuję z klientami z całej Polski zdalnie. Materiały przesyłamy online, a konsultacje odbywają się telefonicznie lub przez wideorozmowę.",
  },
  {
    question: "Jakie materiały mogę zamówić?",
    answer:
      "Między innymi Reels, TikToki, Shorts, dłuższe filmy, animacje i materiały promocyjne. Zakres dopasowuję do celu i platformy.",
  },
  {
    question: "Czy mogę dostarczyć własne nagrania?",
    answer:
      "Tak. Możesz przesłać własne materiały do montażu. Jeśli nagrania wymagają uporządkowania lub kolorystyki, również tym się zajmę.",
  },
  {
    question: "Czy możliwe są poprawki?",
    answer:
      "Tak. Zakres poprawek i liczbę rund ustalamy przed rozpoczęciem realizacji, żeby proces był przewidywalny dla obu stron.",
  },
  {
    question: "Ile kosztuje montaż?",
    answer:
      "Cena zależy od długości materiału, stopnia skomplikowania i zakresu projektu. Napisz do mnie — przygotuję wycenę dopasowaną do Twoich potrzeb.",
  },
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// Kontakt
// ─────────────────────────────────────────────────────────────────────────────
export const contact = {
  email: "kontakt@framesbyfotek.pl",
  instagram: "@framesbyfotek",
  instagramUrl: "https://instagram.com/framesbyfotek",
  location: "Warszawa / zdalnie, cała Polska",
  availability: "Przyjmuję nowe projekty",
  responseTime: "Odpowiadam w ciągu 24 h",
};

// ─────────────────────────────────────────────────────────────────────────────
// Stopka
// ─────────────────────────────────────────────────────────────────────────────
export const footerLinks = {
  explore: [
    { label: "Portfolio", href: "#portfolio" },
    { label: "O mnie", href: "#o-mnie" },
    { label: "Proces", href: "#proces" },
    { label: "FAQ", href: "#faq" },
  ],
  services: [
    { label: "Video editing", href: "#uslugi" },
    { label: "Reels & Shorts", href: "#uslugi" },
    { label: "Motion design", href: "#uslugi" },
    { label: "Social media", href: "#uslugi" },
  ],
  legal: [
    { label: "Polityka prywatności", href: "#kontakt" },
    { label: "Regulamin", href: "#kontakt" },
  ],
} as const;

export const tools = [
  "Premiere Pro",
  "After Effects",
  "Photoshop",
  "Audition",
  "Figma",
] as const;
