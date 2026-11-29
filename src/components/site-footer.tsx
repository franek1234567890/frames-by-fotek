import { brand, contact, footerLinks } from "../lib/content";
import { ArrowUpIcon } from "./icons";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="font-mono text-[10px] uppercase tracking-[.18em] text-faint">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="link-underline text-sm text-muted transition-colors hover:text-fg"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  // Stała data zamiast new Date(): Next 16 blokuje niedeterministyczne
  // wartości podczas prerenderowania. Aktualizuj przy nowym roku.
  const year = 2026;

  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-soft">
      <div className="noise absolute inset-0" />

      <div className="container-page relative py-16">
        <div className="flex flex-col justify-between gap-12 border-b border-line pb-12 lg:flex-row lg:gap-16">
          <div className="max-w-sm">
            <a
              href="#hero"
              className="inline-flex items-center gap-3"
              aria-label="FRAMES BY FOTEK — początek strony"
            >
              <span className="relative flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface/60">
                <span className="font-mono text-[10px] font-semibold tracking-[-.08em] text-fg">
                  F/F
                </span>
                <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 bg-accent" />
              </span>
              <span className="text-[12px] font-medium tracking-[-.01em] text-fg">
                FRAMES <span className="text-faint">BY</span> FOTEK
              </span>
            </a>

            <p className="mt-5 text-sm leading-relaxed text-muted">
              {brand.description}
            </p>

            <div className="mt-6 flex flex-col gap-2">
              <a
                href={`mailto:${contact.email}`}
                className="link-underline inline-block text-sm text-fg"
              >
                {contact.email}
              </a>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-block text-sm text-muted transition-colors hover:text-fg"
              >
                Instagram — {contact.instagram}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:gap-16">
            <FooterColumn title="Odkryj" links={footerLinks.explore} />
            <FooterColumn title="Usługi" links={footerLinks.services} />
            <FooterColumn title="Informacje" links={footerLinks.legal} />
          </div>
        </div>

        <div className="mt-12">
          <a
            href="#hero"
            className="footer-wordmark block select-none text-[clamp(2.6rem,11vw,10rem)] font-medium leading-[.82] tracking-[-.07em]"
            aria-label="Wróć na górę strony"
          >
            FRAMES BY FOTEK
          </a>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 font-mono text-[9px] uppercase tracking-[.16em] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} FRAMES BY FOTEK. Wszystkie prawa zastrzeżone.</p>

          <div className="flex flex-wrap items-center gap-5">
            {footerLinks.legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-fg"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#hero"
              className="group inline-flex items-center gap-2 text-muted transition-colors hover:text-fg"
            >
              Na górę
              <ArrowUpIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
