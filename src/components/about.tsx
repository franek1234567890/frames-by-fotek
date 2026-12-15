import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { about } from "../lib/content/hero";
import { revealDelay } from "../lib/utils";
import { ArrowUpRightIcon } from "./icons";
import { SectionHeading } from "./section-heading";
import { SpotlightGrid } from "./spotlight-grid";

/**
 * Portret pojawia się automatycznie, gdy w `public/` znajdzie się plik
 * `portrait.jpg` (albo .jpeg/.png/.webp). Dopóki go nie ma, w tym miejscu
 * stoi znak studia — bez podrabianego zdjęcia czy portretu AI.
 */
function findPortrait(): string | null {
  const candidates = [
    "portrait.jpg",
    "portrait.jpeg",
    "portrait.png",
    "portrait.webp",
  ];

  for (const file of candidates) {
    if (existsSync(path.join(process.cwd(), "public", file))) {
      return `/${file}`;
    }
  }

  return null;
}

function PortraitPlate() {
  const portrait = findPortrait();

  if (portrait) {
    return (
      <figure className="relative mx-auto max-w-[22rem] lg:mx-0 lg:max-w-none">
        <div
          data-spotlight
          className="spotlight-card group relative aspect-[4/5] overflow-hidden rounded-[14px] border border-line bg-ink-2"
        >
          <Image
            src={portrait}
            alt="Frames by Fotek — portret"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-[1.03]"
          />
          <span
            aria-hidden="true"
            className="absolute left-4 top-4 z-10 size-2.5 border-l border-t border-white/50 transition-colors duration-300 group-hover:border-lavender"
          />
          <span
            aria-hidden="true"
            className="absolute right-4 top-4 z-10 size-2.5 border-r border-t border-white/50 transition-colors duration-300 group-hover:border-lavender"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-4 z-10 size-2.5 border-b border-l border-white/50 transition-colors duration-300 group-hover:border-lavender"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-4 right-4 z-10 size-2.5 border-b border-r border-white/50 transition-colors duration-300 group-hover:border-lavender"
          />
        </div>
        <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] text-dim">
          <span>Kadr 01 — portret</span>
          <span className="tabular-nums">F/F</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="relative mx-auto max-w-[22rem] lg:mx-0 lg:max-w-none">
      <div
        aria-hidden="true"
        data-spotlight
        className="spotlight-card group relative aspect-[4/5] overflow-hidden rounded-[14px] border border-line bg-ink-2"
      >
        <div className="absolute inset-y-0 left-1/3 w-px bg-white/[.04]" />
        <div className="absolute inset-y-0 left-2/3 w-px bg-white/[.04]" />
        <div className="absolute inset-x-0 top-1/3 h-px bg-white/[.04]" />
        <div className="absolute inset-x-0 top-2/3 h-px bg-white/[.04]" />

        <span className="absolute left-4 top-4 h-3 w-3 border-l border-t border-white/25 transition-[border-color,translate] duration-300 ease-[var(--ease-brand)] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-lavender" />
        <span className="absolute right-4 top-4 h-3 w-3 border-r border-t border-white/25 transition-[border-color,translate] duration-300 ease-[var(--ease-brand)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-lavender" />
        <span className="absolute bottom-4 left-4 h-3 w-3 border-b border-l border-white/25 transition-[border-color,translate] duration-300 ease-[var(--ease-brand)] group-hover:-translate-x-0.5 group-hover:translate-y-0.5 group-hover:border-lavender" />
        <span className="absolute bottom-4 right-4 h-3 w-3 border-b border-r border-white/25 transition-[border-color,translate] duration-300 ease-[var(--ease-brand)] group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:border-lavender" />

        <span className="absolute left-8 top-5 font-mono text-[11px] text-dim">
          FRAMES BY FOTEK
        </span>
        <span className="absolute right-8 top-5 font-mono text-[11px] text-dim tabular-nums">
          25 fps
        </span>

        <span className="absolute inset-0 grid place-items-center">
          <span
            className="font-mono text-[clamp(4.5rem,11vw,7.5rem)] font-medium leading-none tracking-[-.12em] text-transparent"
            style={{ WebkitTextStroke: "1px rgba(245,245,247,.2)" }}
          >
            F/F
          </span>
        </span>

        <span className="absolute bottom-5 left-5 flex items-center gap-2.5 font-mono text-[11px] text-muted">
          <span className="size-1.5 bg-violet-light" />
          Video editing · Motion · Content
        </span>
      </div>
      <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] text-dim">
        <span>Kadr 01 — znak studia</span>
        <span className="tabular-nums">F/F</span>
      </figcaption>
    </figure>
  );
}

export function About() {
  const [lead, ...rest] = about.paragraphs;

  return (
    <section id="o-mnie" className="section border-t border-line">
      <div className="shell">
        <SectionHeading
          index="03"
          label={about.label}
          title={about.title}
          meta="Fotek"
        />

        <div className="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28" data-reveal="scale">
              <SpotlightGrid>
                <PortraitPlate />
              </SpotlightGrid>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p
              className="max-w-[40ch] text-xl leading-[1.5] tracking-[-.015em] text-paper sm:text-2xl"
              data-reveal
            >
              {lead}
            </p>

            <div className="mt-7 space-y-5">
              {rest.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className="max-w-[56ch] text-base leading-relaxed text-muted"
                  data-reveal
                  style={revealDelay(80 + index * 70)}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div
              className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6"
              data-reveal
              style={revealDelay(160)}
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-8 w-px bg-violet-light"
                />
                <div>
                  <p className="text-sm font-medium text-paper">
                    {about.signature}
                  </p>
                  <p className="label mt-0.5 text-dim">
                    {about.signatureNote}
                  </p>
                </div>
              </div>

              <a
                href="#narzedzia"
                className="link-line group inline-flex items-center gap-2 text-sm text-paper"
              >
                Premiere Pro · After Effects
                <ArrowUpRightIcon className="size-3.5 text-lavender transition-transform duration-300 ease-[var(--ease-brand)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-3">
              {about.facts.map((fact) => (
                <div key={fact.label} data-reveal>
                  <dt className="label text-dim">{fact.label}</dt>
                  <dd className="mt-1.5 text-sm leading-snug text-paper">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
