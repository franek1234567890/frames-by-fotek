"use client";

import { useState } from "react";
import { contact, faq } from "../lib/content";
import { cn, revealDelay } from "../lib/utils";
import { ArrowUpRightIcon } from "./icons";
import { SectionHeading } from "./section-heading";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section section-soft">
      <div className="container-page grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            index="07"
            label="FAQ"
            title={
              <>
                Pytania, które{" "}
                <span className="text-gradient">padają najczęściej</span>.
              </>
            }
            description="Krótko i konkretnie. Jeśli czegoś tu brakuje — napisz, odpowiem."
          />

          <div
            className="mt-8 rounded-lg border border-line bg-bg/40 p-6"
            data-reveal="fade"
            style={revealDelay(180)}
          >
            <p className="eyebrow">Nie ma Twojego pytania?</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Opisz projekt w wiadomości. Wrócę z konkretną odpowiedzią i
              propozycją kolejnego kroku.
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="btn btn-ghost group mt-5 h-10 px-4 text-xs"
            >
              Napisz do mnie
              <ArrowUpRightIcon className="btn-arrow h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faq.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const triggerId = `faq-trigger-${index}`;

            return (
              <div
                key={item.question}
                data-reveal="fade"
                style={revealDelay(index * 55)}
              >
                <h3>
                  <button
                    type="button"
                    id={triggerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                  >
                    <span className="text-base font-medium tracking-[-.02em] text-fg transition-colors duration-200 group-hover:text-accent sm:text-lg">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="relative mt-1 flex h-4 w-4 shrink-0 items-center justify-center text-accent"
                    >
                      <span className="absolute h-px w-4 bg-current" />
                      <span
                        className={cn(
                          "absolute h-4 w-px bg-current transition-transform duration-300",
                          isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100",
                        )}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  className={cn("faq-panel", isOpen && "is-open")}
                >
                  <div>
                    <p className="max-w-xl pb-6 pr-8 text-sm leading-relaxed text-muted">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
