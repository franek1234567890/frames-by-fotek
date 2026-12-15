"use client";

import { useEffect, useRef } from "react";
import { processCopy } from "../lib/content/hero";
import { processSteps } from "../lib/content/process";
import { subscribeScrollEffect } from "../lib/scroll-fx";
import { revealDelay } from "../lib/utils";
import { SectionHeading } from "./section-heading";

/**
 * Proces współpracy jako oś czasu: pozioma na desktopie, pionowa na mobile.
 * Fioletowa linia „głowicy” wypełnia się w rytm przewijania sekcji
 * (przez CSS custom property `--progress`, bez przerysowań Reacta).
 */
export function Process() {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    return subscribeScrollEffect(({ viewport }) => {
      const rect = list.getBoundingClientRect();
      const anchor = viewport * 0.72;
      const progress = Math.min(
        Math.max((anchor - rect.top) / Math.max(rect.height, 1), 0),
        1,
      );

      list.style.setProperty("--progress", progress.toFixed(4));
    });
  }, []);

  return (
    <section id="proces" className="section border-t border-line bg-ink-2">
      <div className="shell">
        <SectionHeading
          index="06"
          label={processCopy.label}
          title={processCopy.title}
          description={processCopy.description}
          meta="05 kroków"
        />

        <ol
          ref={listRef}
          className="relative mt-12 grid gap-9 sm:mt-16 lg:grid-cols-5 lg:gap-6"
        >
          {/* Pozioma oś — desktop */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-[5px] hidden h-px bg-line lg:block"
          >
            <div className="process-fill-h h-px w-full bg-violet-light" />
          </div>

          {/* Pionowa oś — mobile/tablet */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[5px] top-2 w-px bg-line lg:hidden"
          >
            <div className="process-fill-v h-full w-px bg-violet-light" />
          </div>

          {processSteps.map((step, index) => (
            <li
              key={step.step}
              className="group relative pl-9 lg:pl-0 lg:pt-9"
              data-reveal
              style={revealDelay(index * 70)}
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-[3px] grid size-[11px] place-items-center rounded-full border border-violet-light bg-ink transition-[scale,box-shadow] duration-300 ease-[var(--ease-brand)] group-hover:scale-125 group-hover:shadow-[0_0_0_4px_rgba(167,139,250,0.16)] lg:top-0"
              >
                <span className="size-[3px] rounded-full bg-violet-light transition-transform duration-300 group-hover:scale-150" />
              </span>

              <p className="font-mono text-[11px] text-dim tabular-nums transition-colors duration-300 group-hover:text-lavender">
                {step.step}
              </p>
              <h3 className="mt-2.5 text-xl font-medium tracking-[-.02em] text-paper transition-transform duration-300 ease-[var(--ease-brand)] group-hover:translate-x-0.5 sm:text-2xl">
                {step.title}
              </h3>
              <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
