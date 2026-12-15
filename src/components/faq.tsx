"use client";

import { useState } from "react";
import { faq } from "../lib/content/faq";
import { faqCopy } from "../lib/content/hero";
import { cn, revealDelay } from "../lib/utils";
import { ArrowUpRightIcon, PlusIcon } from "./icons";
import { SectionHeading } from "./section-heading";
import { SpotlightGrid } from "./spotlight-grid";

/**
 * Akordeon FAQ: jeden otwarty panel naraz, płynne rozwijanie na
 * `grid-template-rows`, pełna obsługa klawiatury (natywne <button>).
 */
export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="section border-t border-line bg-ink-2">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              index="08"
              label={faqCopy.label}
              title={faqCopy.title}
              description={faqCopy.description}
            />

            <SpotlightGrid>
              <div
                data-spotlight
                className="spotlight-card mt-10 rounded-[14px] border border-line bg-ink p-6"
                data-reveal
                style={revealDelay(180)}
              >
                <p className="text-base font-medium tracking-[-.01em] text-paper">
                  {faqCopy.asideTitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {faqCopy.asideText}
                </p>
                <a href="#kontakt" className="btn btn-outline btn-sm mt-5">
                  {faqCopy.asideCta}
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
              </div>
            </SpotlightGrid>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="border-b border-line">
            {faq.map((item, index) => {
              const open = openIndex === index;
              const questionId = `faq-question-${index}`;
              const answerId = `faq-answer-${index}`;

              return (
                <div
                  key={item.question}
                  className="border-t border-line first:border-t-0"
                  data-reveal
                  style={revealDelay(index * 40)}
                >
                  <h3>
                    <button
                      type="button"
                      id={questionId}
                      aria-expanded={open}
                      aria-controls={answerId}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="group flex w-full items-start justify-between gap-6 py-5 text-left sm:py-6"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] text-dim tabular-nums transition-colors duration-200 group-hover:text-muted">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "text-base font-medium tracking-[-.01em] transition-[color,translate] duration-200 ease-[var(--ease-brand)] group-hover:translate-x-1 sm:text-lg",
                            open ? "text-paper" : "text-paper/90 group-hover:text-paper",
                          )}
                        >
                          {item.question}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={cn(
                          "faq-sign mt-0.5 grid size-6 shrink-0 place-items-center rounded-[6px] border border-line transition-colors duration-200",
                          open
                            ? "border-line-strong text-lavender"
                            : "text-muted group-hover:border-line-strong group-hover:text-lavender",
                        )}
                      >
                        <PlusIcon className="size-3.5" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    className="faq-panel"
                    data-open={open}
                  >
                    <div>
                      <p className="max-w-[60ch] pb-6 pl-8 pr-10 text-sm leading-relaxed text-muted sm:text-[15px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
