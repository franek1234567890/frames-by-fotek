"use client";

import { useState, type FormEvent } from "react";
import { contact, services } from "../lib/content";
import { revealDelay } from "../lib/utils";
import { Button } from "@heroui/react";
import { ArrowUpRightIcon } from "./icons";
import { Parallax } from "./parallax";
import { SectionHeading } from "./section-heading";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const service = String(data.get("service") ?? "");
    const project = String(data.get("project") ?? "");

    const subject = `Zapytanie o projekt — ${service || "współpraca"}`;
    const body = [
      `Imię: ${name}`,
      `E-mail: ${email}`,
      `Usługa: ${service}`,
      "",
      project,
    ].join("\n");

    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setStatus("sent");
  };

  return (
    <section id="kontakt" className="section relative overflow-hidden">
      <Parallax
        speed={0.12}
        className="pointer-events-none absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-accent-strong/10 blur-[130px]"
      />
      <div className="noise absolute inset-0" />

      <div className="container-page relative grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            index="08"
            label="Kontakt"
            title={
              <>
                Zróbmy coś, co{" "}
                <span className="text-gradient">zostanie w pamięci</span>.
              </>
            }
            description="Masz pomysł, materiał albo dopiero go szukasz? Napisz. Ustalimy zakres, termin i format, który ma sens."
          />

          <div className="mt-10 space-y-8" data-reveal style={revealDelay(160)}>
            <div>
              <p className="eyebrow">E-mail</p>
              <a
                href={`mailto:${contact.email}`}
                className="link-underline mt-2 inline-block text-xl tracking-[-.02em] text-fg sm:text-2xl"
              >
                {contact.email}
              </a>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="eyebrow">Lokalizacja</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {contact.location}
                </p>
              </div>
              <div>
                <p className="eyebrow">Instagram</p>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline mt-2 inline-flex items-center gap-2 text-sm text-fg"
                >
                  {contact.instagram}
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-accent" />
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-white/[.035] p-4">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <div>
                <p className="text-sm text-fg">{contact.availability}</p>
                <p className="mt-0.5 text-xs text-faint">{contact.responseTime}</p>
              </div>
            </div>
          </div>
        </div>

        <div data-reveal="right" style={revealDelay(120)}>
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-surface/55 p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block font-mono text-[10px] uppercase tracking-[.16em] text-muted">
                  Imię
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Jak się nazywasz?"
                  className="w-full rounded-lg bg-field-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted outline-none transition-colors ring-1 ring-inset ring-border/50 hover:bg-field-hover focus:bg-field-focus focus:ring-accent/60"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block font-mono text-[10px] uppercase tracking-[.16em] text-muted">
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="twoj@email.pl"
                  className="w-full rounded-lg bg-field-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted outline-none transition-colors ring-1 ring-inset ring-border/50 hover:bg-field-hover focus:bg-field-focus focus:ring-accent/60"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="service" className="mb-2 block font-mono text-[10px] uppercase tracking-[.16em] text-muted">
                Czego potrzebujesz?
              </label>
              <select
                id="service"
                name="service"
                required
                defaultValue=""
                className="w-full rounded-lg bg-field-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted outline-none transition-colors ring-1 ring-inset ring-border/50 hover:bg-field-hover focus:bg-field-focus focus:ring-accent/60"
              >
                <option value="" disabled>
                  Wybierz usługę
                </option>
                {services.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option value="Inne / nie wiem">Inne / nie wiem</option>
              </select>
            </div>

            <div className="mt-4">
              <label htmlFor="project" className="mb-2 block font-mono text-[10px] uppercase tracking-[.16em] text-muted">
                Opis projektu
              </label>
              <textarea
                id="project"
                name="project"
                rows={4}
                required
                placeholder="Opisz pomysł, cel i termin. Im więcej konkretów, tym lepiej."
                className="w-full resize-none rounded-lg bg-field-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted outline-none transition-colors ring-1 ring-inset ring-border/50 hover:bg-field-hover focus:bg-field-focus focus:ring-accent/60"
              />
            </div>

            <Button type="submit" variant="primary" fullWidth className="mt-5">
              Wyślij wiadomość
              <ArrowUpRightIcon className="size-4" />
            </Button>

            <p className="mt-3 text-center text-[10px] leading-relaxed text-faint">
              Wysyłając formularz, zgadzasz się na kontakt w sprawie projektu.
              Bez newslettera.
            </p>

            <div aria-live="polite">
              {status === "sent" ? (
                <div
                  role="status"
                  className="mt-4 rounded-xl bg-emerald-400/10 p-4 text-sm leading-relaxed text-emerald-200"
                >
                  Otworzyłem Twój program pocztowy. Jeśli się nie uruchomił,
                  napisz bezpośrednio na{" "}
                  <a
                    href={`mailto:${contact.email}`}
                    className="link-underline text-emerald-100"
                  >
                    {contact.email}
                  </a>
                  .
                </div>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
