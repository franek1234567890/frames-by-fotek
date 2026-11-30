"use client";

import { useState, type FormEvent } from "react";
import { contact, services } from "../lib/content";
import { revealDelay } from "../lib/utils";
import { ArrowUpRightIcon } from "./icons";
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-accent-strong/10 blur-[130px]"
        data-parallax="0.12"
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

            <div className="flex items-center gap-3 rounded-lg border border-line bg-bg/40 p-4">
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
            className="rounded-xl border border-line bg-surface/60 p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,.9)] sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[.16em] text-muted"
                >
                  Imię
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Jak się nazywasz?"
                  className="field"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[.16em] text-muted"
                >
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="twoj@email.pl"
                  className="field"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="service"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[.16em] text-muted"
              >
                Czego potrzebujesz?
              </label>
              <select
                id="service"
                name="service"
                required
                defaultValue=""
                className="field appearance-none pr-10"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23a1a1aa' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 1rem center",
                  backgroundSize: "12px",
                }}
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
              <label
                htmlFor="project"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[.16em] text-muted"
              >
                Opis projektu
              </label>
              <textarea
                id="project"
                name="project"
                rows={4}
                required
                placeholder="Opisz pomysł, cel i termin. Im więcej konkretów, tym lepiej."
                className="field resize-none"
              />
            </div>

            <button type="submit" className="btn btn-primary group mt-5 w-full">
              Wyślij wiadomość
              <ArrowUpRightIcon className="btn-arrow h-4 w-4" />
            </button>

            <p className="mt-3 text-center text-[10px] leading-relaxed text-faint">
              Wysyłając formularz, zgadzasz się na kontakt w sprawie projektu.
              Bez newslettera.
            </p>

            <div aria-live="polite">
              {status === "sent" ? (
                <div
                  role="status"
                  className="mt-4 rounded-md border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm leading-relaxed text-emerald-200"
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
