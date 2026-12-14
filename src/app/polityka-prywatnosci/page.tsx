import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRightIcon } from "../../components/icons";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description:
    "Zasady przetwarzania danych osobowych i informacje o formularzu kontaktowym w serwisie Frames by Fotek.",
  alternates: {
    canonical: "/polityka-prywatnosci",
  },
};

const sections = [
  {
    title: "Administrator danych",
    body: [
      "Administratorem danych osobowych jest Frames by Fotek. Kontakt w sprawach dotyczących danych osobowych możliwy jest przez formularz kontaktowy na stronie głównej oraz przez kanały wskazane w sekcji Kontakt.",
    ],
  },
  {
    title: "Jakie dane są przetwarzane",
    body: [
      "Formularz kontaktowy zbiera imię, adres e-mail, wybrany rodzaj usługi i treść wiadomości. Formularz działa wyłącznie w Twojej przeglądarce — przygotowuje treść wiadomości, ale nie przesyła jej automatycznie na serwer.",
      "Dane trafiają do administratora dopiero wtedy, gdy samodzielnie wyślesz przygotowaną wiadomość e-mailem lub wiadomością prywatną na Instagramie. W takim przypadku zakres danych wynika z treści, którą zdecydujesz się przesłać.",
    ],
  },
  {
    title: "Cel i podstawa przetwarzania",
    body: [
      "Dane są przetwarzane w celu odpowiedzi na zapytanie i prowadzenia korespondencji dotyczącej projektu. Podstawą prawną jest prawnie uzasadniony interes administratora (art. 6 ust. 1 lit. f RODO) polegający na obsłudze zapytań, a w przypadku zawarcia umowy — wykonanie umowy (art. 6 ust. 1 lit. b RODO).",
    ],
  },
  {
    title: "Okres przechowywania",
    body: [
      "Korespondencja jest przechowywana przez czas potrzebny do obsługi zapytania i ewentualnej współpracy, a następnie do momentu wniesienia sprzeciwu lub żądania usunięcia danych — z uwzględnieniem obowiązków wynikających z przepisów prawa.",
    ],
  },
  {
    title: "Twoje prawa",
    body: [
      "Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz wniesienia sprzeciwu wobec przetwarzania. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.",
    ],
  },
  {
    title: "Pliki cookies i analityka",
    body: [
      "Strona nie używa plików cookies do śledzenia użytkowników ani narzędzi analitycznych. Nie profilujemy odwiedzających i nie sprzedajemy danych. Dostawca hostingu może zapisywać standardowe logi serwera (np. adres IP, czas żądania) w celach technicznych i bezpieczeństwa.",
    ],
  },
  {
    title: "Zmiany polityki",
    body: [
      "Polityka może zostać zaktualizowana, jeśli zmieni się sposób działania strony lub formularza. Aktualna wersja jest zawsze dostępna pod tym adresem.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <header className="border-b border-line">
        <div className="shell flex h-[72px] items-center justify-between gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-3"
            aria-label="FRAMES BY FOTEK — strona główna"
          >
            <span
              aria-hidden="true"
              className="relative grid h-8 w-8 place-items-center rounded-[4px] border border-line"
            >
              <span className="font-mono text-[10px] text-paper">
                F/F
              </span>
              <span className="absolute -right-px -top-px size-1 bg-violet-light" />
            </span>
            <span className="text-[13px] font-medium tracking-[.02em] text-paper">
              FRAMES <span className="text-dim">BY</span> FOTEK
            </span>
          </Link>

          <Link
            href="/"
            className="link-line inline-flex items-center gap-2 text-sm text-muted"
          >
            Wróć na stronę
            <ArrowUpRightIcon className="size-3.5" />
          </Link>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="shell pb-24 pt-14 focus:outline-none sm:pt-20"
      >
        <div className="max-w-3xl">
          <p className="flex items-center gap-3">
            <span className="frame-index">DOK</span>
            <span className="label">Dokument</span>
          </p>

          <h1 className="display mt-6 text-[clamp(2.4rem,6vw,4rem)]">
            Polityka prywatności
          </h1>

          <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-muted">
            Poniżej znajdziesz informacje o tym, jakie dane zbiera strona,
            w jakim celu są wykorzystywane i jak możesz zarządzać swoimi
            prawami.
          </p>

          <div className="mt-12 space-y-10">
            {sections.map((section, index) => (
              <section key={section.title}>
                <h2 className="flex items-baseline gap-4 border-t border-line pt-5 text-lg font-medium tracking-[-.02em] text-paper">
                  <span className="font-mono text-[11px] text-dim tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 max-w-[64ch] pl-8 text-sm leading-relaxed text-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <p className="mt-12 border-t border-line pt-6 font-mono text-[11px] text-dim">
            Ostatnia aktualizacja: grudzień 2026
          </p>
        </div>
      </main>
    </>
  );
}
