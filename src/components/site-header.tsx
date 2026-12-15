"use client";

import { useEffect, useRef, useState } from "react";
import {
  hasEmail,
  hasInstagram,
  navLinks,
  site,
} from "../lib/site";
import { setScrollLocked } from "../lib/scroll";
import { cn } from "../lib/utils";
import {
  ArrowUpRightIcon,
  InstagramIcon,
  MailIcon,
  MenuToggle,
} from "./icons";

function BrandMark({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#start"
      onClick={onClick}
      className="group flex items-center gap-3"
      aria-label="FRAMES BY FOTEK — początek strony"
    >
      <span
        aria-hidden="true"
        className="relative grid h-8 w-8 place-items-center rounded-[4px] border border-line transition-colors group-hover:border-line-strong"
      >
        <span className="font-mono text-[10px] text-paper">
          F/F
        </span>
        <span className="absolute -right-px -top-px size-1 bg-violet-light" />
      </span>
      <span className="text-[13px] font-medium tracking-[.02em] text-paper">
        FRAMES <span className="text-dim">BY</span> FOTEK
      </span>
    </a>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Chowanie nagłówka przy przewijaniu w dół, powrót przy ruchu w górę.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 8);

      const delta = y - lastY;
      if (Math.abs(delta) > 6) {
        setHidden(y > 160 && delta > 0 && !dialogRef.current?.open);
        lastY = y;
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy: podświetlenie aktualnej sekcji.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-38% 0px -54% 0px", threshold: [0, 0.1, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    setMenuOpen(true);
    setHidden(false);
    dialog.showModal();
    setScrollLocked(true);
    window.requestAnimationFrame(() => closeButtonRef.current?.focus());
  };

  const closeMenu = () => {
    dialogRef.current?.close();
  };

  const onMenuClose = () => {
    setMenuOpen(false);
    setScrollLocked(false);
  };

  useEffect(() => {
    return () => setScrollLocked(false);
  }, []);

  return (
    <header
      className={cn(
        "site-header fixed inset-x-0 top-0 z-50 border-b",
        scrolled
          ? "border-line bg-ink/90 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
      data-hidden={hidden ? "true" : "false"}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-6">
        <BrandMark />

        <nav
          aria-label="Nawigacja główna"
          className="hidden items-center gap-6 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "true" : undefined}
              className="nav-link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#kontakt"
            className="btn btn-primary btn-sm hidden sm:inline-flex"
          >
            Porozmawiajmy
            <ArrowUpRightIcon className="btn-arrow btn-arrow-up size-3.5" />
          </a>

          <button
            type="button"
            onClick={openMenu}
            aria-label="Otwórz menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-line text-paper transition-colors hover:border-line-strong hover:bg-surface lg:hidden"
          >
            <MenuToggle open={menuOpen} />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        className="menu-dialog lg:hidden"
        aria-label="Menu główne"
        onClose={onMenuClose}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeMenu();
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5">
            <BrandMark onClick={closeMenu} />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              aria-label="Zamknij menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-line text-paper transition-colors hover:border-line-strong hover:bg-surface"
            >
              <MenuToggle open />
            </button>
          </div>

          <nav
            aria-label="Nawigacja mobilna"
            className="flex-1 overflow-y-auto px-5 py-6"
          >
            <ul>
              {navLinks.map((link, index) => (
                <li key={link.href} className="border-b border-line">
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={active === link.href ? "true" : undefined}
                    className="group flex items-center justify-between gap-4 py-4 text-paper"
                  >
                    <span className="flex items-baseline gap-4 transition-transform duration-300 ease-[var(--ease-brand)] group-hover:translate-x-1">
                      <span className="w-6 font-mono text-[11px] text-dim tabular-nums transition-colors duration-300 group-hover:text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[clamp(1.75rem,7vw,2.25rem)] font-medium tracking-[-.04em]">
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRightIcon className="size-5 shrink-0 text-dim transition-[translate,color] duration-300 ease-[var(--ease-brand)] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-paper" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="#kontakt"
                onClick={closeMenu}
                className="btn btn-primary w-full"
              >
                Porozmawiajmy
                <ArrowUpRightIcon className="btn-arrow btn-arrow-up size-4" />
              </a>
            </div>
          </nav>

          <div className="shrink-0 border-t border-line px-5 py-5">
            <p className="label text-dim">Kontakt</p>
            <div className="mt-3 flex flex-col gap-2.5">
              {hasEmail ? (
                <a
                  href={`mailto:${site.contact.email}`}
                  className="link-line inline-flex w-fit items-center gap-2 text-sm text-paper"
                >
                  <MailIcon className="size-4 text-lavender" />
                  {site.contact.email}
                </a>
              ) : null}

              {hasInstagram ? (
                <a
                  href={site.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-line inline-flex w-fit items-center gap-2 text-sm text-paper"
                >
                  <InstagramIcon className="size-4 text-lavender" />
                  {site.contact.instagramHandle}
                </a>
              ) : null}

              <p className="text-sm text-muted">{site.contact.location}</p>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
