"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { contact, navLinks } from "../lib/content";
import { cn } from "../lib/utils";
import { Button, Drawer } from "@heroui/react";
import { ArrowUpRightIcon, MenuToggle } from "./icons";

export function SiteHeader() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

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

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter] duration-300",
        scrolled ? "bg-bg/80 backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <a
          href="#hero"
          className="group flex items-center gap-3"
          aria-label="FRAMES BY FOTEK — początek strony"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-surface/80 transition-colors group-hover:bg-surface">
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
          <Button variant="primary" onPress={() => router.push("#kontakt")} size="sm" className="hidden sm:inline-flex">
            Napisz
            <ArrowUpRightIcon className="size-3.5" />
          </Button>

          <Button
            isIconOnly
            variant="ghost"
            aria-label="Otwórz menu"
            aria-expanded={menuOpen}
            className="lg:hidden"
            onPress={() => { setMenuOpen(true); document.documentElement.classList.add("overflow-hidden"); }}
          >
            <MenuToggle open={menuOpen} />
          </Button>
        </div>
      </div>

      <Drawer isOpen={menuOpen} onOpenChange={(open) => { setMenuOpen(open); if (!open) document.documentElement.classList.remove("overflow-hidden"); }}>
        <Drawer.Backdrop>
          <Drawer.Content placement="right" className="w-full max-w-full sm:max-w-md">
            <Drawer.Dialog className="h-full">
              <Drawer.Header>
                <Drawer.Heading className="text-[12px] font-medium tracking-[-.01em]">
                  FRAMES <span className="text-faint">BY</span> FOTEK
                </Drawer.Heading>
                <Drawer.CloseTrigger className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface/70 hover:bg-surface">
                  <MenuToggle open={true} />
                </Drawer.CloseTrigger>
              </Drawer.Header>
              <Drawer.Body className="overflow-y-auto px-6 py-8">
                <nav className="flex flex-col gap-0">
                  {navLinks.map((link, index) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => { setMenuOpen(false); document.documentElement.classList.remove("overflow-hidden"); }}
                      className="group flex items-center justify-between gap-4 py-5 hover:text-accent"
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
                  ))}
                </nav>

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
              </Drawer.Body>
              <Drawer.Footer className="shrink-0 px-6 py-5 font-mono text-[10px] uppercase tracking-[.2em] text-faint">
                FRAMES BY FOTEK — MAKE EVERY FRAME MATTER.
              </Drawer.Footer>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>
    </header>
  );
}
