export const hero = {
  eyebrow: "Video editing & creative content",
  lines: [
    [
      { text: "MAKE EVERY", accent: false },
    ],
    [
      { text: "FRAME", accent: true },
      { text: " MATTER.", accent: false },
    ],
  ],
  alt: "YOUR VISION. MY EDIT.",
  lead: "Tworzę dynamiczne i dopracowane materiały wideo, które przyciągają uwagę, opowiadają historie i pomagają markom wyróżnić się w mediach społecznościowych.",
  primaryCta: { label: "Explore My Work", href: "#portfolio" },
  secondaryCta: { label: "Let's Work Together", href: "#kontakt" },
  facts: [
    { label: "Narzędzia", value: "Premiere Pro · After Effects" },
    { label: "Zasięg", value: "Zdalnie — cała Polska" },
    { label: "Formaty", value: "Reels · TikTok · Shorts" },
  ],
} as const;

export const marqueeItems = [
  "VIDEO EDITING",
  "MOTION DESIGN",
  "REELS & SHORTS",
  "CREATIVE CONTENT",
  "VISUAL STORYTELLING",
] as const;

export const about = {
  label: "Behind the frame",
  title: "More than just editing.",
  paragraphs: [
    "Zajmuję się montażem wideo i tworzeniem materiałów do mediów społecznościowych. Interesuje mnie kreatywna strona obrazu, dynamika montażu oraz detale, które sprawiają, że zwykły materiał staje się ciekawą historią.",
    "Swoje umiejętności rozwijam poprzez własne projekty i realizacje dla znajomych. Pracuję w Adobe Premiere Pro i After Effects, stale ucząc się nowych technik montażu, animacji i motion designu.",
    "Chcę pomagać firmom, twórcom i markom osobistym w tworzeniu estetycznego i angażującego contentu.",
  ],
  signature: "Fotek",
  signatureNote: "FRAMES BY FOTEK",
  facts: [
    { label: "Programy", value: "Premiere Pro, After Effects" },
    { label: "Zasięg", value: "Zdalnie, cała Polska" },
    { label: "Fokus", value: "Krótkie formy, motion, social" },
  ],
} as const;

export const worksCopy = {
  label: "Selected works",
  title: "A selection of my work.",
  description:
    "Każdy projekt to inne wyzwanie, pomysł i historia. Zobacz wybrane realizacje montażu i tworzenia materiałów wideo.",
  emptyLabel: "Portfolio — wkrótce",
  emptyTitle: "Pierwsze realizacje pojawią się tutaj.",
  emptyText:
    "Pracuję nad pierwszymi projektami, które trafią do tego miejsca. Jeśli chcesz zobaczyć materiały, które mogę pokazać już teraz — napisz do mnie.",
  emptyCta: "Napisz do mnie",
  emptyMeta: "Formaty: Reels / Shorts · Video editing · Motion design · Social media",
} as const;

export const servicesCopy = {
  label: "What I do",
  title: "Turning ideas into visuals.",
  description:
    "Od pojedynczej rolki po dłuższą formę i oprawę motion. Zakres każdego projektu dopasowuję do celu i platformy.",
} as const;

export const audiencesCopy = {
  label: "Who I work with",
  title: "Creative content for ambitious people.",
  description:
    "Niezależnie od tego, czy prowadzisz lokalną firmę, kanał w internecie, klub sportowy czy markę osobistą — liczy się pomysł i dopracowany obraz.",
} as const;

export const processCopy = {
  label: "Process",
  title: "From idea to final frame.",
  description:
    "Pięć prostych kroków. Wiesz, na jakim etapie jest projekt i co dzieje się dalej.",
} as const;

export const toolsCopy = {
  label: "Software",
  title: "Tools behind the frames.",
  description:
    "Dwa programy, w których powstaje materiał — od pierwszego cięcia po ostatnią klatkę.",
} as const;

export const testimonialsCopy = {
  label: "Client feedback",
  title: "What people say.",
} as const;

export const faqCopy = {
  label: "FAQ",
  title: "Pytania i odpowiedzi.",
  description:
    "Krótko i konkretnie. Jeśli nie znajdziesz tu swojej odpowiedzi — napisz, chętnie wyjaśnię.",
  asideTitle: "Masz inne pytanie?",
  asideText:
    "Opisz swój pomysł w wiadomości. Odpowiem i zaproponuję kolejny krok.",
  asideCta: "Zadaj pytanie",
} as const;

export const contactCopy = {
  label: "Contact",
  display: "LET'S CREATE SOMETHING.",
  title: "Have a project in mind?",
  description:
    "Masz pomysł na film, rolkę lub większy projekt? Napisz do mnie. Wspólnie ustalimy, jak możemy zamienić Twoją wizję w gotowy materiał.",
  primaryCta: "Let's Talk",
  formTitle: "Opisz projekt",
  formNote:
    "Wysyłając formularz, zgadzasz się na kontakt w sprawie projektu. Bez newslettera.",
  servicesLabel: "Rodzaj usługi",
  servicesPlaceholder: "Wybierz usługę",
  servicesOther: "Inne / nie wiem",
  messageLabel: "Wiadomość",
  messagePlaceholder: "Opisz pomysł, cel i termin. Im więcej konkretów, tym lepiej.",
  submit: "Send Message",
} as const;
