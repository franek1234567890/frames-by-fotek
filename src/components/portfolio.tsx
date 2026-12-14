"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { worksCopy } from "../lib/content/hero";
import {
  workCategories,
  works,
  type Work,
  type WorkCategory,
} from "../lib/content/works";
import { setScrollLocked } from "../lib/scroll";
import { cn, revealDelay } from "../lib/utils";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  ExternalLinkIcon,
  PlayIcon,
} from "./icons";
import { SectionHeading } from "./section-heading";

const ALL = "All" as const;
type Filter = typeof ALL | WorkCategory;

/** Pliki wideo odtwarzamy natywnie, resztę (YouTube/Vimeo) przez iframe. */
function isVideoFile(src: string) {
  return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(src);
}

function projectsCount(count: number) {
  const ten = count % 10;
  const hundred = count % 100;

  if (count === 1) return "1 projekt";
  if (ten >= 2 && ten <= 4 && !(hundred >= 12 && hundred <= 14)) {
    return `${count} projekty`;
  }
  return `${count} projektów`;
}

function availableFilters(): Filter[] {
  const used = workCategories.filter((category) =>
    works.some((work) => work.category === category),
  );
  return [ALL, ...used];
}

function WorkCard({
  work,
  index,
  onOpen,
}: {
  work: Work;
  index: number;
  onOpen: (work: Work) => void;
}) {
  const featured = Boolean(work.featured);

  return (
    <li
      className={cn(featured ? "sm:col-span-2" : "sm:col-span-1")}
      data-reveal
      style={revealDelay(index * 70)}
    >
      <article className="group relative">
        <button
          type="button"
          onClick={() => onOpen(work)}
          aria-label={`Otwórz projekt: ${work.title}`}
          className={cn(
            "relative block w-full overflow-hidden rounded-[10px] border border-line bg-ink-2 text-left transition-colors duration-300 hover:border-line-strong",
            featured ? "aspect-[16/10]" : "aspect-[4/5]",
          )}
        >
          <Image
            src={work.thumbnail}
            alt={`Miniatura projektu: ${work.title}`}
            fill
            sizes={
              featured
                ? "(min-width: 1024px) 66vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            }
            className="object-cover transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-[1.03]"
          />

          <span
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
          />

          <span
            aria-hidden="true"
            className="absolute left-4 top-4 font-mono text-[10px] text-paper/80 tabular-nums"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <span
            aria-hidden="true"
            className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ink/60 px-2.5 py-1 font-mono text-[10px] text-paper backdrop-blur-sm"
          >
            <PlayIcon className="size-2.5 text-lavender" />
            {work.video ? "Odtwórz" : "Zobacz"}
          </span>

          <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
            <span className="min-w-0">
              <span className="block font-mono text-[10px] text-lavender">
                {work.category}
              </span>
              <span className="mt-1.5 block truncate text-lg font-medium tracking-[-.02em] text-paper sm:text-xl">
                {work.title}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 bg-ink/60 text-paper transition-colors duration-300 group-hover:border-violet-light group-hover:text-lavender"
            >
              <ArrowUpRightIcon className="size-4" />
            </span>
          </span>
        </button>
      </article>
    </li>
  );
}

function WorkDialog({
  work,
  onClose,
}: {
  work: Work | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (work && !dialog.open) {
      dialog.showModal();
      setScrollLocked(true);
    }
  }, [work]);

  const handleClose = () => {
    setScrollLocked(false);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="dialog"
      aria-label={work ? `Projekt: ${work.title}` : "Projekt"}
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current.close();
      }}
    >
      {work ? (
        <div className="flex flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <p className="font-mono text-[10px] text-lavender">
                {work.category}
              </p>
              <h3 className="mt-1 text-lg font-medium tracking-[-.02em] text-paper sm:text-xl">
                {work.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Zamknij podgląd projektu"
              className="grid size-10 shrink-0 place-items-center rounded-[6px] border border-line text-paper transition-colors hover:border-line-strong hover:bg-surface"
            >
              <CloseIcon className="size-4" />
            </button>
          </div>

          <div className="grid lg:grid-cols-[1.35fr_.65fr]">
            <div className="flex items-center justify-center bg-black">
              {work.video ? (
                isVideoFile(work.video) ? (
                  <video
                    key={work.video}
                    src={work.video}
                    poster={work.thumbnail}
                    controls
                    playsInline
                    preload="metadata"
                    className="max-h-[62dvh] w-full object-contain"
                  >
                    Twoja przeglądarka nie obsługuje odtwarzania wideo.
                  </video>
                ) : (
                  <iframe
                    key={work.video}
                    src={work.video}
                    title={`Film: ${work.title}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                    className="aspect-video max-h-[62dvh] w-full border-0"
                  />
                )
              ) : (
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={work.thumbnail}
                    alt={`Miniatura projektu: ${work.title}`}
                    fill
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="object-contain"
                  />
                </div>
              )}
            </div>

            <div className="flex flex-col gap-5 border-t border-line p-5 sm:p-6 lg:border-l lg:border-t-0">
              {work.description ? (
                <p className="text-sm leading-relaxed text-muted">
                  {work.description}
                </p>
              ) : null}

              <dl className="grid grid-cols-2 gap-4 border-t border-line pt-5">
                <div>
                  <dt className="label text-dim">Kategoria</dt>
                  <dd className="mt-1 text-sm text-paper">{work.category}</dd>
                </div>
                <div>
                  <dt className="label text-dim">Format</dt>
                  <dd className="mt-1 text-sm text-paper">
                    {work.video ? "Wideo" : "Realizacja"}
                  </dd>
                </div>
              </dl>

              {work.externalUrl ? (
                <a
                  href={work.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline btn-sm mt-auto w-fit"
                >
                  Zobacz publikację
                  <ExternalLinkIcon className="size-3.5" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

/**
 * Pusty stan portfolio: zamiast wymyślać projekty, pokazujemy pas filmu
 * z podpisami klatek, które zostaną tu dodane.
 */
function EmptyPortfolio() {
  const frames = ["FRAME 01", "FRAME 02", "FRAME 03", "FRAME 04"];

  return (
    <div
      className="relative mt-12 overflow-hidden rounded-[14px] border border-line bg-ink-2 sm:mt-16"
      data-reveal
    >
      <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_.85fr] lg:items-center lg:gap-14 lg:p-14">
        <div className="min-w-0">
          <p className="flex items-center gap-2.5 font-mono text-[11px] text-lavender">
            <span aria-hidden="true" className="size-[5px] bg-violet-light" />
            {worksCopy.emptyLabel}
          </p>
          <h3 className="display mt-5 max-w-[16ch] text-[clamp(1.9rem,4vw,3rem)]">
            {worksCopy.emptyTitle}
          </h3>
          <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-muted sm:text-base">
            {worksCopy.emptyText}
          </p>
          <a href="#kontakt" className="btn btn-primary mt-8">
            {worksCopy.emptyCta}
            <ArrowRightIcon className="btn-arrow size-4" />
          </a>
          <p className="mt-8 font-mono text-[10px] leading-relaxed text-dim">
            {worksCopy.emptyMeta}
          </p>
        </div>

        <div aria-hidden="true" className="relative min-w-0">
          <div className="overflow-hidden rounded-[8px] border border-line-soft bg-[#08080b]">
            <div className="flex items-center gap-1.5 border-b border-line-soft px-4 py-3">
              {Array.from({ length: 14 }).map((_, index) => (
                <span
                  key={index}
                  className="h-1.5 w-3 shrink-0 rounded-[1px] bg-white/[.08]"
                />
              ))}
            </div>

            <div className="flex gap-3 px-4 py-5">
              {frames.map((frame, index) => (
                <div
                  key={frame}
                  className="relative aspect-[3/4] min-w-0 flex-1 overflow-hidden rounded-[3px] border border-line bg-ink"
                  style={{ opacity: 1 - index * 0.18 }}
                >
                  <span className="absolute left-1.5 top-1.5 font-mono text-[7px] tracking-[.08em] text-dim">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="absolute inset-0 grid place-items-center font-mono text-xs font-medium tracking-[-.08em] text-transparent"
                    style={{ WebkitTextStroke: "1px rgba(245,245,247,.22)" }}
                  >
                    F/F
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-line-soft px-4 py-3 font-mono text-[9px] text-dim tabular-nums">
              <span>00:00:00:00</span>
              <span className="flex items-center gap-2">
                <span className="h-[3px] w-20 overflow-hidden rounded-full bg-line">
                  <span className="block h-full w-1/3 bg-violet-light/70" />
                </span>
                25 fps
              </span>
            </div>
          </div>
          <p className="mt-3 flex items-center justify-between font-mono text-[10px] text-dim">
            <span>Nadchodzące realizacje</span>
            <span className="tabular-nums">00 / 00</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function Portfolio() {
  const [filter, setFilter] = useState<Filter>(ALL);
  const [selected, setSelected] = useState<Work | null>(null);

  const filters = useMemo(() => availableFilters(), []);
  const visible = useMemo(
    () => (filter === ALL ? works : works.filter((w) => w.category === filter)),
    [filter],
  );

  const hasWorks = works.length > 0;

  return (
    <section id="portfolio" className="section border-t border-line">
      <div className="shell">
        <SectionHeading
          index="02"
          label={worksCopy.label}
          title={worksCopy.title}
          description={worksCopy.description}
          meta={hasWorks ? projectsCount(works.length) : "00 / 00"}
        />

        {hasWorks ? (
          <>
            <div
              className="mt-10 flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filtruj projekty według kategorii"
              data-reveal="fade"
            >
              {filters.map((item) => {
                const active = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(item)}
                    className={cn(
                      "h-9 rounded-full border px-4 text-[13px] transition-colors duration-200",
                      active
                        ? "border-paper bg-paper text-ink"
                        : "border-line text-muted hover:border-line-strong hover:text-paper",
                    )}
                  >
                    {item}
                  </button>
                );
              })}
              <span className="ml-auto hidden font-mono text-[10px] text-dim tabular-nums sm:inline">
                {String(visible.length).padStart(2, "0")} /{" "}
                {String(works.length).padStart(2, "0")}
              </span>
            </div>

            <ul
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
              aria-live="polite"
            >
              {visible.map((work, index) => (
                <WorkCard
                  key={work.id}
                  work={work}
                  index={index}
                  onOpen={setSelected}
                />
              ))}
            </ul>

            {visible.length === 0 ? (
              <p className="mt-10 rounded-[10px] border border-dashed border-line p-8 text-center text-sm text-muted">
                Brak realizacji w tej kategorii. Wybierz inny filtr.
              </p>
            ) : null}

            <WorkDialog work={selected} onClose={() => setSelected(null)} />
          </>
        ) : (
          <EmptyPortfolio />
        )}
      </div>
    </section>
  );
}
