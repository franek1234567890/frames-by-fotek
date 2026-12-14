# FRAMES BY FOTEK

Strona-wizytówka studia montażu wideo: portfolio, oferta, proces współpracy i kontakt.
Motyw graficzny nawiązuje do stołu montażowego — czarne tło, duża typografia, kadry
i delikatny fiolet jako jedyny akcent kolorystyczny.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components)
- React 19 + TypeScript
- Tailwind CSS 4 (tokeny motywu w `src/app/globals.css`)
- [Lenis](https://github.com/darkroomengineering/lenis) — płynne przewijanie (z poszanowaniem `prefers-reduced-motion`)
- Web Animations API + `IntersectionObserver` — animacje wejścia sekcji (bez zewnętrznych bibliotek)

## Uruchomienie

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # produkcyjny build
pnpm start      # serwer produkcyjny
pnpm lint       # ESLint
```

## Struktura

```
src/
  app/
    layout.tsx                 # metadane SEO, OG, fonty, MotionProvider, Lenis
    page.tsx                   # kolejność sekcji strony
    globals.css                # tokeny kolorów, typografia, komponenty (.btn, .field…)
    icon.svg                   # favicon
    opengraph-image.tsx        # generowany obraz OG 1200×630
    polityka-prywatnosci/      # polityka prywatności (wymagana przez stopkę)
  components/                  # sekcje i elementy UI (serwerowe + kilka klienckich)
  lib/
    site.ts                    # ⚠️ marka, SEO, dane kontaktowe, nawigacja
    content/                   # ⚠️ cała treść strony (teksty, usługi, FAQ, portfolio…)
    scroll.ts                  # mostek do Lenis (kotwice, blokada scrolla, powrót na górę)
    scroll-fx.ts               # efekt przewijania paska procesu
    utils.ts
public/
  portrait.*                   # opcjonalny portret (auto-wykrywany)
  works/                       # miniatury i filmy portfolio (do utworzenia)
```

## Gdzie edytować treść

| Co | Plik |
| --- | --- |
| Dane kontaktowe, adres strony, SEO, menu | `src/lib/site.ts` |
| Hero i sekcja „O mnie” | `src/lib/content/hero.ts` |
| Usługi (6 pozycji) | `src/lib/content/services.ts` |
| Dla kogo (4 obszary) | `src/lib/content/audiences.ts` |
| Proces współpracy (5 kroków) | `src/lib/content/process.ts` |
| Narzędzia | `src/lib/content/tools.ts` |
| FAQ | `src/lib/content/faq.ts` |
| Opinie klientów | `src/lib/content/testimonials.ts` |
| Portfolio | `src/lib/content/works.ts` |

## Dane kontaktowe (obowiązkowe uzupełnienie)

W `src/lib/site.ts`, w obiekcie `site.contact`, są trzy pola do wypełnienia:

```ts
email: "[TU_WSTAW_EMAIL]",                    // np. "kontakt@framesbyfotek.pl"
instagramHandle: "[TU_WSTAW_HANDLE]",          // np. "framesbyfotek"
instagramUrl: "[TU_WSTAW_LINK_DO_INSTAGRAMA]", // np. "https://instagram.com/framesbyfotek"
formEndpoint: "",                              // opcjonalnie — patrz niżej
```

Dopóki pole jest puste, interfejs **nie pokazuje martwego linku** — kanał po prostu
nie jest renderowany. Po uzupełnieniu e-maila i Instagrama pojawią się one
automatycznie w sekcji kontaktu i w stopce.

Warto też podmienić `site.url` (`https://framesbyfotek.pl`) na docelowy adres
produkcyjny — trafia on do metadanych, Open Graph i kanonicznych adresów.

## Formularz kontaktowy

Formularz **nigdy nie udaje wysyłki**. Działanie zależy od konfiguracji:

1. **`formEndpoint` pusty (domyślnie)** — po poprawnym wypełnieniu formularz
   waliduje pola i przygotowuje gotową wiadomość (imię, e-mail, usługa, treść),
   którą można skopiować jednym przyciskiem albo wysłać z klienta poczty.
   Jeśli uzupełnisz `email`, pojawia się też przycisk „Otwórz w programie pocztowym”.
2. **`formEndpoint` ustawiony** — formularz wysyła `POST` z JSON-em
   `{ name, email, service, message }` na podany adres (np. Formspree, własny
   route handler z Resend). Obsługiwane są stany: wysyłanie, sukces, błąd.

Dane z formularza nie są nigdzie zapisywane po stronie serwisu.

## Portfolio

1. Wrzuć miniaturę do `public/works/` (np. `public/works/reel-01.jpg`).
   Zalecane proporcje: 16:10 dla wyróżnionych, 4:5 dla pozostałych.
2. Dopisz projekt w `src/lib/content/works.ts`:

```ts
{
  id: "reel-01",
  title: "Nazwa realizacji",
  category: "Reels",              // Reels | Shorts | Video Editing | Motion Design | Social Media
  description: "Krótki opis.",
  thumbnail: "/works/reel-01.jpg",
  video: "/works/reel-01.mp4",    // plik lokalny albo embed YouTube/Vimeo
  externalUrl: "https://…",       // opcjonalny link do publikacji
  featured: true,                 // szerszy kafelek na początku siatki
}
```

Filtry kategorii tworzą się automatycznie z danych. Gdy lista jest pusta,
sekcja pokazuje dopracowany stan pusty („Portfolio — wkrótce”) — bez wymyślonych
projektów.

## Portret w sekcji „O mnie”

Sekcja sprawdza, czy istnieje plik `public/portrait.jpg` (`.jpeg`, `.png` lub
`.webp`) i jeśli tak — wyświetla go w miejsce znaku studia. Zdjęcia nie ma
w repozytorium celowo; bez niego sekcja używa neutralnej płyty z monogramem `F/F`.

## Opinie klientów

Lista `testimonials` w `src/lib/content/testimonials.ts` jest domyślnie pusta —
sekcja wtedy w ogóle się nie renderuje. Po dodaniu pierwszej opinii pojawia się
automatycznie między sekcją narzędzi a FAQ.

## SEO

- Tytuł i opis: `site.seo` w `src/lib/site.ts` (podpięte w `src/app/layout.tsx`).
- Open Graph: statyczny obraz generowany w `src/app/opengraph-image.tsx`.
- Favicon: `src/app/icon.svg`.
- Hierarchia nagłówków: jedno `h1` (hero), `h2` sekcji, `h3` elementów.
- Brak wymyślonych danych strukturalnych i statystyk.

## Dostępność

- Semantyczne sekcje, działająca nawigacja klawiaturą, widoczny focus.
- Menu mobilne to natywny `<dialog>` (Esc, pułapka focusu, blokada scrolla).
- `prefers-reduced-motion` wyłącza animacje wejścia i wygładzanie przewijania.
- Formularz ma etykiety, komunikaty błędów powiązane przez `aria-describedby`
  i region `aria-live`.

## Wdrożenie

Projekt jest w pełni statyczny (poza opcjonalnym endpointem formularza), więc
pasuje do Vercel bez dodatkowej konfiguracji. Pamiętaj o uzupełnieniu danych
kontaktowych i `site.url` przed publikacją.

> Uwaga: `src/components/site-footer.tsx` trzyma stałą `COPYRIGHT_YEAR = 2026`.
> Rok jest wpisany na sztywno, bo `new Date()` w komponencie prerenderowanym
> przy `cacheComponents` psuł build. Aktualizuj go razem z nowym rokiem (albo
> zamień na wartość z build-time).
