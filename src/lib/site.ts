/**
 * Globalna konfiguracja marki, SEO i kontaktu.
 *
 * To jedyne miejsce, w którym ustawiasz dane kontaktowe i adres strony.
 * Puste pola są celowe — interfejs ukrywa nieaktywne kanały zamiast
 * pokazywać martwe linki.
 */
export const site = {
  name: "FRAMES BY FOTEK",
  shortName: "Frames by Fotek",
  tagline: "MAKE EVERY FRAME MATTER.",
  /** Adres produkcyjny — używany w metadanych, sitemapie i Open Graph. */
  url: "https://framesbyfotek.pl",
  locale: "pl_PL",

  seo: {
    title: "Frames by Fotek | Video Editing & Content Creation",
    description:
      "Frames by Fotek — montaż wideo, Reels, TikTok, Shorts, motion design i tworzenie contentu dla firm, twórców i marek osobistych.",
    ogAlt: "Frames by Fotek — MAKE EVERY FRAME MATTER.",
  },

  contact: {
    /** TODO: wpisz adres e-mail, np. "kontakt@framesbyfotek.pl". */
    email: "",
    /** TODO: wpisz nazwę profilu, np. "framesbyfotek". */
    instagramHandle: "",
    /** TODO: wpisz pełny adres profilu, np. "https://instagram.com/framesbyfotek". */
    instagramUrl: "",
    location: "Zdalnie — cała Polska",
    /**
     * TODO (opcjonalnie): endpoint usługi wysyłkowej (np. Formspree, Resend
     * przez własny route handler). Gdy pole jest puste, formularz działa
     * w trybie uczciwego fallbacku: waliduje dane i przygotowuje wiadomość
     * do skopiowania lub wysłania z klienta poczty.
     */
    formEndpoint: "",
  },
} as const;

export const hasEmail: boolean = site.contact.email.trim().length > 0;
export const hasInstagram: boolean = site.contact.instagramUrl.trim().length > 0;
export const hasFormEndpoint: boolean =
  site.contact.formEndpoint.trim().length > 0;

export const navLinks = [
  { href: "#start", label: "Start" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#o-mnie", label: "O mnie" },
  { href: "#uslugi", label: "Usługi" },
  { href: "#proces", label: "Proces współpracy" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

export const footerLinks = {
  explore: [
    { label: "Start", href: "#start" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "O mnie", href: "#o-mnie" },
    { label: "Usługi", href: "#uslugi" },
  ],
  more: [
    { label: "Dla kogo", href: "#dla-kogo" },
    { label: "Proces współpracy", href: "#proces" },
    { label: "Narzędzia", href: "#narzedzia" },
    { label: "FAQ", href: "#faq" },
    { label: "Kontakt", href: "#kontakt" },
  ],
} as const;
