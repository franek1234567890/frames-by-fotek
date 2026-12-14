import Link from "next/link";
import {
  footerLinks,
  hasEmail,
  hasInstagram,
  site,
} from "../lib/site";
import {
  ArrowUpRightIcon,
  InstagramIcon,
  MailIcon,
} from "./icons";

function FooterNav({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <nav aria-label={`Stopka — ${title}`}>
      <p className="label text-dim">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={`${title}-${link.href}`}>
            <a
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-paper"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Rok w stopce jest stały — cacheComponents nie pozwala czytać zegara przy prerenderze. */
const COPYRIGHT_YEAR = 2026;

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink-2">
      <div className="shell pt-14 sm:pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <a
              href="#start"
              className="inline-flex items-center gap-3"
              aria-label="FRAMES BY FOTEK — początek strony"
            >
              <span
                aria-hidden="true"
                className="relative grid h-8 w-8 place-items-center rounded-[3px] border border-line"
              >
                <span className="font-mono text-[10px] tracking-[-.06em] text-paper">
                  F/F
                </span>
                <span className="absolute -right-px -top-px size-[3px] bg-violet-light" />
              </span>
              <span className="text-[13px] font-medium tracking-[.04em] text-paper">
                FRAMES <span className="text-dim">BY</span> FOTEK
              </span>
            </a>

            <p className="display mt-7 max-w-[16ch] text-[clamp(1.75rem,3vw,2.5rem)]">
              {site.tagline}
            </p>

            <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-muted">
              Montaż wideo, Reels, Shorts i motion design — zdalnie, dla firm,
              twórców i marek osobistych.
            </p>
          </div>

          <div className="lg:col-span-2">
            <FooterNav title="Na stronie" links={footerLinks.explore} />
          </div>

          <div className="lg:col-span-3">
            <FooterNav title="Więcej" links={footerLinks.more} />
          </div>

          <div className="lg:col-span-3">
            <p className="label text-dim">Kontakt</p>
            <ul className="mt-4 space-y-3">
              {hasEmail ? (
                <li>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="inline-flex items-center gap-2 break-all text-sm text-paper transition-colors hover:text-lavender"
                  >
                    <MailIcon className="size-4 shrink-0 text-lavender" />
                    {site.contact.email}
                  </a>
                </li>
              ) : null}

              {hasInstagram ? (
                <li>
                  <a
                    href={site.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 break-all text-sm text-paper transition-colors hover:text-lavender"
                  >
                    <InstagramIcon className="size-4 shrink-0 text-lavender" />
                    {site.contact.instagramHandle}
                  </a>
                </li>
              ) : null}

              <li>
                <a
                  href="#kontakt"
                  className="inline-flex items-center gap-2 text-sm text-paper transition-colors hover:text-lavender"
                >
                  <ArrowUpRightIcon className="size-4 shrink-0 text-lavender" />
                  Formularz kontaktowy
                </a>
              </li>

              <li className="pt-1 text-sm leading-relaxed text-muted">
                {site.contact.location}
              </li>
            </ul>
          </div>
        </div>

        <a
          href="#start"
          aria-label="FRAMES BY FOTEK — wróć na początek strony"
          className="footer-wordmark mt-14 block overflow-hidden whitespace-nowrap text-[clamp(1.65rem,9.5vw,9rem)] font-medium leading-[.85] tracking-[-.055em]"
        >
          FRAMES BY FOTEK
        </a>

        <div className="mt-10 flex flex-col gap-4 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] text-dim">
            © {COPYRIGHT_YEAR} FRAMES BY FOTEK
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/polityka-prywatnosci"
              className="text-xs text-muted transition-colors hover:text-paper"
            >
              Polityka prywatności
            </Link>
            <span className="hidden h-3 w-px bg-line sm:block" />
            <p className="font-mono text-[10px] text-dim">
              MAKE EVERY FRAME MATTER.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
