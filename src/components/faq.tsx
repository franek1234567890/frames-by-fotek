"use client";

import { contact, faq } from "../lib/content";
import { revealDelay } from "../lib/utils";
import { Accordion, Button } from "@heroui/react";
import { ArrowUpRightIcon, ChevronDown } from "./icons";
import { SectionHeading } from "./section-heading";

export function Faq() {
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
            className="mt-8 rounded-2xl bg-white/[.035] p-6"
            data-reveal="fade"
            style={revealDelay(180)}
          >
            <p className="eyebrow">Nie ma Twojego pytania?</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Opisz projekt w wiadomości. Wrócę z konkretną odpowiedzią i
              propozycją kolejnego kroku.
            </p>
            <Button
              variant="ghost"
              onPress={() => (window.location.href = `mailto:${contact.email}`)}
              size="sm"
              className="mt-5"
            >
              Napisz do mnie
              <ArrowUpRightIcon className="size-3.5" />
            </Button>
          </div>
        </div>

        <Accordion className="w-full" variant="surface">
          {faq.map((item) => (
            <Accordion.Item key={item.question}>
              <Accordion.Heading>
                <Accordion.Trigger>
                  <span className="me-3 flex-1 text-base font-medium tracking-[-.02em] text-fg sm:text-lg">
                    {item.question}
                  </span>
                  <Accordion.Indicator>
                    <ChevronDown className="size-3 text-muted" />
                  </Accordion.Indicator>
                </Accordion.Trigger>
              </Accordion.Heading>
              <Accordion.Panel>
                <Accordion.Body>
                  <p className="max-w-xl pb-6 pr-8 text-sm leading-relaxed text-muted">
                    {item.answer}
                  </p>
                </Accordion.Body>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>
    </section>
  );
}