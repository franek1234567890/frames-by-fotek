"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { contact, navLinks } from "../lib/content";
import { cn } from "../lib/utils";
import { ArrowUpRightIcon, MenuToggle } from "./icons";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Delikatna zmiana tła nagłówka po opuszczeniu góry strony.
  // UWAGA: nigdy nie sterujemy tym stanem otwieraniem menu — to był błąd,
  // który powodował blokadę strony przy każdym scrollu.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy: podświetlenie aktualnej sekcji w nawigacji.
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

        if (visible?.target.id) {
          setActive(`#${visible.target.id}`);
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0, 0.15, 0.5, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const openMenu = () => {
    setMenuOpen(true);
    const dialog = menuRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    document.documentElement.classList.add("overflow-hidden");
    window.requestAnimationFrame(() => closeButtonRef.current?.focus());
  };

  // Animowane zamykanie menu: dodaj klasę .closing (CSS odtwarza
  // menu-out na każdym linku z odwróconym staggerem), czeka na koniec
  // animacji i dopiero wywołuje dialog.close().
  const closeMenu = () => {
    const dialog = menuRef.current;
    if (!dialog || !dialog.open) {
      setMenuOpen(false);
      return;
    }

    const links = dialog.querySelectorAll<HTMLElement>(".menu-link");
    const count = links.length;

    // Odwrócony indeks do staggera wyjścia.
    links.forEach((link, index) => {
      link.style.setProperty("--i-rev", String(count - 1 - index));
    });

    dialog.classList.add("closing");

    // Czekamy na koniec najdłuższej animacji (ostatni link wychodzi).
    const maxDelay = count > 0 ? count * 40 + 40 : 0;
    const duration = 350 + maxDelay;

    window.setTimeout(() => {
      dialog.classList.remove("closing");
      dialog.close();
    }, duration);
  };

  const onMenuClose = () => {
    setMenuOpen(false);
    document.documentElement.classList.remove("overflow-hidden");
  };

  // Klik w tło (sam element dialogu) zamyka menu.
  const handleBackdropClickRef = useRef<(event: MouseEvent) => void>(undefined);

  useEffect(() => {
    handleBackdropClickRef.current = (event: MouseEvent) => {
      if (event.target === menuRef.current) closeMenu();
    };
  });

  useEffect(() => {
    if (!menuOpen) return;
    const dialog = menuRef.current;
    if (!dialog) return;

    const handler = (event: MouseEvent) =>
      handleBackdropClickRef.current?.(event);

    dialog.addEventListener("click", handler);
    return () => dialog.removeEventListener("click", handler);
  }, [menuOpen]);

  useEffect(() => {
    return () => document.documentElement.classList.remove("overflow-hidden");
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-line bg-bg/80 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <a
          href="#hero"
          className="group flex items-center gap-3"
          aria-label="FRAMES BY FOTEK — początek strony"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface/60 transition-colors group-hover:border-line-strong">
            <span className="font-mono text-[10px] font-semibold tracking-[-.08em] text-fg">
              F/F
            </span>
            <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 bg-accent" />
          </span>
          <span className="text-[12px] font-medium tracking-[-.01em] text-fg">
            FRAMES <span className="text-faint">BY</span> FOTEK
          </span>
        </a>

        <nav
          aria-label="Nawigacja główna"
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "group relative py-2 text-[11px] font-medium uppercase tracking-[.14em] transition-colors duration-200",
                  isActive ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300",
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#kontakt"
            className="btn btn-primary hidden h-9 px-4 text-[12px] sm:inline-flex"
          >
            Napisz
            <ArrowUpRightIcon className="btn-arrow h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={openMenu}
            aria-label="Otwórz menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-line-strong hover:bg-surface lg:hidden"
          >
            <MenuToggle open={menuOpen} />
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        id="mobile-menu"
        className="menu-dialog"
        aria-label="Menu główne"
        onClose={onMenuClose}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-6">
            <span className="text-[12px] font-medium tracking-[-.01em] text-fg">
              FRAMES <span className="text-faint">BY</span> FOTEK
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              aria-label="Zamknij menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-line-strong hover:bg-surface"
            >
              <MenuToggle open={true} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-8">
            <ul className="flex flex-col">
              {navLinks.map((link, index) => (
                <li
                  key={link.href}
                  className="menu-link border-b border-line"
                  style={{ "--i": index } as CSSProperties}
                >
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[10px] text-faint">
                        0{index + 1}
                      </span>
                      <span className="text-[clamp(1.75rem,7vw,2.6rem)] font-medium tracking-[-.04em] text-fg transition-colors group-hover:text-accent">
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRightIcon className="h-5 w-5 shrink-0 text-faint transition-all duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-10 space-y-6">
              <div>
                <p className="eyebrow">Kontakt</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="link-underline mt-2 inline-block text-lg text-fg"
                >
                  {contact.email}
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {contact.availability}
              </div>
            </div>
          </nav>

          <div className="shrink-0 border-t border-line px-6 py-5 font-mono text-[10px] uppercase tracking-[.2em] text-faint">
            FRAMES BY FOTEK — MAKE EVERY FRAME MATTER.
          </div>
        </div>
      </dialog>
    </header>
  );
}
