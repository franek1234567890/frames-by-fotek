"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "../lib/content";
import { contact, projects } from "../lib/content";
import { cn, revealDelay } from "../lib/utils";
import { ArrowUpRightIcon, CloseIcon } from "./icons";
import { PosterArt } from "./poster-art";
import { SectionHeading } from "./section-heading";

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}) {
  const featured = index === 0 || index === 5;

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-label={`Zobacz szczegóły: ${project.title}`}
      data-reveal="scale"
      style={revealDelay(index * 70)}
      className={cn(
        "group relative overflow-hidden rounded-lg border border-line bg-surface text-left transition-[border-color,transform] duration-500 hover:border-line-strong focus-visible:border-accent",
        featured
          ? "aspect-[16/11] md:col-span-2 md:aspect-[16/10]"
          : "aspect-[4/5]",
      )}
    >
      <PosterArt
        variant={project.variant}
        accent={project.accent}
        className="transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.045]"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/20 transition-opacity duration-700 group-hover:opacity-80" />

      <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[.18em] text-white/60">
            Koncepcja / {project.year}
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white/80 backdrop-blur transition-all duration-300 group-hover:border-white/45 group-hover:bg-white group-hover:text-black">
            <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>

        <div>
          <p
            className="font-mono text-[9px] uppercase tracking-[.2em]"
            style={{ color: project.accent }}
          >
            {project.category}
          </p>
          <h3 className="mt-2 text-2xl font-medium tracking-[-.035em] text-white sm:text-3xl">
            {project.title}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/15 bg-black/20 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[.08em] text-white/65 backdrop-blur"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-700 group-hover:w-full"
      />
    </button>
  );
}

function ContactTile() {
  return (
    <a
      href="#kontakt"
      data-reveal="scale"
      style={revealDelay(420)}
      className="group relative flex min-h-[18rem] flex-col justify-between overflow-hidden rounded-lg border border-accent/30 bg-accent-strong/10 p-6 transition-colors duration-500 hover:border-accent/60 hover:bg-accent-strong/15 md:col-span-2 lg:col-span-1"
    >
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-strong/30 blur-3xl transition-transform duration-700 group-hover:scale-125"
      />
      <div className="relative">
        <p className="eyebrow text-accent-soft">Nowy projekt</p>
        <h3 className="mt-4 text-3xl font-medium leading-[1.05] tracking-[-.04em] text-fg">
          Masz coś do zmontowania?
        </h3>
      </div>
      <div className="relative">
        <p className="max-w-xs text-sm leading-relaxed text-muted">
          Opowiedz mi o pomyśle. Razem znajdziemy format, rytm i sposób, w
          jaki historia ma działać.
        </p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">
          Zacznijmy
          <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  );
}

export function Portfolio() {
  const [active, setActive] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openProject = (project: Project) => {
    setActive(project);
    document.documentElement.classList.add("overflow-hidden");
  };

  useEffect(() => {
    if (!active) return;
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, [active]);

  const closeDialog = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    else setActive(null);
  };

  const onDialogClose = () => {
    setActive(null);
    document.documentElement.classList.remove("overflow-hidden");
  };

  useEffect(() => {
    if (!active) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };

    dialog.addEventListener("click", handleBackdropClick);
    return () => dialog.removeEventListener("click", handleBackdropClick);
  }, [active]);

  useEffect(() => {
    return () => document.documentElement.classList.remove("overflow-hidden");
  }, []);

  const mailto = active
    ? `mailto:${contact.email}?subject=${encodeURIComponent(
        `Podobny projekt: ${active.title}`,
      )}`
    : `mailto:${contact.email}`;

  return (
    <section id="portfolio" className="section relative">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="01"
            label="Portfolio"
            title={
              <>
                Wybrane <span className="text-gradient">kierunki</span>.
              </>
            }
            description="Każdy projekt to inny rytm, kolor i sposób opowiadania. Poniżej kierunki, które rozwijam — od krótkich form po motion design."
          />
          <p
            className="shrink-0 font-mono text-[10px] uppercase tracking-[.2em] text-faint"
            data-reveal="fade"
            style={revealDelay(220)}
          >
            01 — 06 / 2026
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpen={openProject}
            />
          ))}
          <ContactTile />
        </div>

        <p
          className="mt-8 max-w-2xl font-mono text-[10px] leading-relaxed uppercase tracking-[.14em] text-faint"
          data-reveal="fade"
          style={revealDelay(120)}
        >
          Kierunki i koncepcje autorskie. Pełne realizacje pokazuję na życzenie
          podczas rozmowy.
        </p>
      </div>

      <dialog
        ref={dialogRef}
        className="modal"
        aria-labelledby="project-dialog-title"
        onClose={onDialogClose}
      >
        {active ? (
          <div className="relative">
            <button
              type="button"
              onClick={closeDialog}
              aria-label="Zamknij szczegóły projektu"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-md transition-colors hover:border-white/40 hover:bg-black/70"
            >
              <CloseIcon className="h-4 w-4" />
            </button>

            <div className="grid md:grid-cols-[1.05fr_.95fr]">
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[32rem]">
                <PosterArt variant={active.variant} accent={active.accent} />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 backdrop-blur">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: active.accent }}
                  />
                  <span className="font-mono text-[9px] uppercase tracking-[.2em] text-white/70">
                    Koncepcja / {active.year}
                  </span>
                </div>
              </div>

              <div className="flex flex-col p-6 sm:p-8">
                <p className="eyebrow text-accent-soft">{active.category}</p>
                <h2
                  id="project-dialog-title"
                  className="display mt-3 text-[clamp(2rem,4vw,2.75rem)]"
                >
                  {active.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {active.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {active.tags.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <a href={mailto} className="btn btn-primary w-full">
                    Zapytaj o podobny projekt
                    <ArrowUpRightIcon className="btn-arrow h-4 w-4" />
                  </a>
                  <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[.18em] text-faint">
                    {contact.responseTime}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
