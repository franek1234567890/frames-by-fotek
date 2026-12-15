"use client";

import Link from "next/link";
import {
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { contactCopy } from "../lib/content/hero";
import { services } from "../lib/content/services";
import {
  hasEmail,
  hasFormEndpoint,
  hasInstagram,
  site,
} from "../lib/site";
import { revealDelay } from "../lib/utils";
import {
  ArrowUpRightIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  InstagramIcon,
  MailIcon,
} from "./icons";
import { SpotlightGrid } from "./spotlight-grid";

type FieldName = "name" | "email" | "service" | "message";
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;
type FormStatus = "idle" | "prepared" | "sending" | "sent" | "error";
type CopyState = "idle" | "ok" | "fail";

const EMPTY_VALUES: FormValues = {
  name: "",
  email: "",
  service: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FIELD_ORDER: FieldName[] = ["name", "email", "service", "message"];

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Podaj imię (co najmniej 2 znaki).";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Podaj poprawny adres e-mail, np. jan@przyklad.pl.";
  }
  if (!values.service) {
    errors.service = "Wybierz rodzaj usługi.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Opisz krótko projekt (co najmniej 10 znaków).";
  }

  return errors;
}

function composeMessage(values: FormValues) {
  return [
    `Imię: ${values.name.trim()}`,
    `E-mail: ${values.email.trim()}`,
    `Rodzaj usługi: ${values.service}`,
    "",
    values.message.trim(),
  ].join("\n");
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Brak zgody na schowek — spróbujemy metody awaryjnej niżej.
  }

  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    return copied;
  } catch {
    return false;
  }
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [preparedText, setPreparedText] = useState("");
  const [preparedSubject, setPreparedSubject] = useState("");
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const messageRef = useRef<HTMLPreElement>(null);

  const updateField =
    (field: FieldName) =>
    (
      event: ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      const { value } = event.target;
      setValues((previous) => ({ ...previous, [field]: value }));
      setErrors((previous) =>
        previous[field] ? { ...previous, [field]: undefined } : previous,
      );
      if (status === "prepared" || status === "sent" || status === "error") {
        setStatus("idle");
      }
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setStatus("idle");
      document.getElementById(`form-${firstInvalid}`)?.focus();
      return;
    }

    const text = composeMessage(values);
    const subject = `Zapytanie o współpracę — ${values.service}`;

    if (hasFormEndpoint) {
      setStatus("sending");
      setErrorMessage("");

      try {
        const response = await fetch(site.contact.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            service: values.service,
            message: values.message.trim(),
          }),
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        setValues(EMPTY_VALUES);
        setStatus("sent");
      } catch {
        setErrorMessage(
          "Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę.",
        );
        setStatus("error");
      }
      return;
    }

    // Brak podłączonej wysyłki: nigdy nie udajemy wysłania. Przygotowujemy
    // gotową treść, którą można skopiować i wysłać wybranym kanałem.
    setPreparedText(text);
    setPreparedSubject(subject);
    setCopyState("idle");
    setStatus("prepared");
  };

  const handleCopy = async () => {
    const ok = await copyText(preparedText);
    setCopyState(ok ? "ok" : "fail");

    // Gdy przeglądarka odmówi dostępu do schowka, zaznaczamy treść, żeby
    // wystarczyło nacisnąć Ctrl/Cmd + C.
    if (!ok && messageRef.current) {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(messageRef.current);
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  };

  const mailtoHref = hasEmail
    ? `mailto:${site.contact.email}?subject=${encodeURIComponent(
        preparedSubject,
      )}&body=${encodeURIComponent(preparedText)}`
    : "";

  const fieldErrorId = (field: FieldName) =>
    errors[field] ? `form-${field}-error` : undefined;

  return (
    <section id="kontakt" className="section border-t border-line">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <div
            className="flex items-center justify-between gap-6 border-t border-line pt-4"
            data-reveal="fade"
          >
            <div className="flex items-center gap-3">
              <span className="frame-index">09</span>
              <span className="label">{contactCopy.label}</span>
            </div>
            {hasEmail || hasInstagram ? (
              <span className="label hidden text-dim sm:inline">
                Odpowiedź: {hasEmail ? "e-mail" : "Instagram"}
                {hasEmail && hasInstagram ? " lub Instagram" : ""}
              </span>
            ) : null}
          </div>

          <h2
            className="display mt-8 text-[clamp(2.6rem,7vw,5.25rem)]"
            data-reveal
          >
            LET&apos;S CREATE
            <br />
            <span className="text-violet-light">SOMETHING.</span>
          </h2>

          <p
            className="mt-7 text-2xl font-medium tracking-[-.03em] text-paper sm:text-3xl"
            data-reveal
            style={revealDelay(60)}
          >
            {contactCopy.title}
          </p>

          <p
            className="mt-4 max-w-[48ch] text-base leading-relaxed text-muted"
            data-reveal
            style={revealDelay(110)}
          >
            {contactCopy.description}
          </p>

          <div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            data-reveal
            style={revealDelay(160)}
          >
            <a
              href={hasEmail ? `mailto:${site.contact.email}` : "#kontakt-form"}
              className="btn btn-primary"
            >
              {contactCopy.primaryCta}
              <ArrowUpRightIcon className="btn-arrow btn-arrow-up size-4" />
            </a>

            {hasInstagram ? (
              <a
                href={site.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <InstagramIcon className="size-4" />
                Instagram
              </a>
            ) : null}
          </div>

          <dl
            className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-2"
            data-reveal
            style={revealDelay(200)}
          >
            {hasEmail ? (
              <div>
                <dt className="label text-dim">E-mail</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="link-line break-all text-base text-paper"
                  >
                    {site.contact.email}
                  </a>
                </dd>
              </div>
            ) : null}

            {hasInstagram ? (
              <div>
                <dt className="label text-dim">Instagram</dt>
                <dd className="mt-2">
                  <a
                    href={site.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-line group inline-flex items-center gap-1.5 break-all text-base text-paper"
                  >
                    {site.contact.instagramHandle}
                    <ArrowUpRightIcon className="size-3.5 text-lavender transition-transform duration-300 ease-[var(--ease-brand)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </dd>
              </div>
            ) : null}

            <div>
              <dt className="label text-dim">Tryb pracy</dt>
              <dd className="mt-2 text-sm text-paper">{site.contact.location}</dd>
            </div>

            <div>
              <dt className="label text-dim">Kanał</dt>
              <dd className="mt-2 text-sm text-paper">
                {hasFormEndpoint
                  ? "Formularz obok"
                  : hasEmail || hasInstagram
                    ? "Formularz obok lub wiadomość prywatna"
                    : "Formularz obok — przygotowuje treść wiadomości"}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6">
          <SpotlightGrid>
            <div
              id="kontakt-form"
              data-spotlight
              className="spotlight-card scroll-mt-28 rounded-[14px] border border-line bg-ink-2 p-5 sm:p-8"
              data-reveal
              style={revealDelay(120)}
            >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="label text-dim">Formularz</p>
                <h3 className="mt-2 text-xl font-medium tracking-[-.02em] text-paper">
                  {contactCopy.formTitle}
                </h3>
              </div>
              <span className="frame-index" aria-hidden="true">
                F/F
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="form-name" className="field-label">
                    Imię
                  </label>
                  <input
                    id="form-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Jak masz na imię?"
                    value={values.name}
                    onChange={updateField("name")}
                    aria-invalid={errors.name ? "true" : undefined}
                    aria-describedby={fieldErrorId("name")}
                    className="field"
                  />
                  {errors.name ? (
                    <p id="form-name-error" className="field-error">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="form-email" className="field-label">
                    E-mail
                  </label>
                  <input
                    id="form-email"
                    name="email"
                    type="email"
                    required
                    inputMode="email"
                    autoComplete="email"
                    placeholder="twoj@email.pl"
                    value={values.email}
                    onChange={updateField("email")}
                    aria-invalid={errors.email ? "true" : undefined}
                    aria-describedby={fieldErrorId("email")}
                    className="field"
                  />
                  {errors.email ? (
                    <p id="form-email-error" className="field-error">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="form-service" className="field-label">
                  {contactCopy.servicesLabel}
                </label>
                <div className="relative">
                  <select
                    id="form-service"
                    name="service"
                    required
                    value={values.service}
                    onChange={updateField("service")}
                    aria-invalid={errors.service ? "true" : undefined}
                    aria-describedby={fieldErrorId("service")}
                    className="field"
                  >
                    <option value="" disabled>
                      {contactCopy.servicesPlaceholder}
                    </option>
                    {services.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value={contactCopy.servicesOther}>
                      {contactCopy.servicesOther}
                    </option>
                  </select>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
                  />
                </div>
                {errors.service ? (
                  <p id="form-service-error" className="field-error">
                    {errors.service}
                  </p>
                ) : null}
              </div>

              <div className="mt-4">
                <label htmlFor="form-message" className="field-label">
                  {contactCopy.messageLabel}
                </label>
                <textarea
                  id="form-message"
                  name="message"
                  rows={5}
                  required
                  placeholder={contactCopy.messagePlaceholder}
                  value={values.message}
                  onChange={updateField("message")}
                  aria-invalid={errors.message ? "true" : undefined}
                  aria-describedby={fieldErrorId("message")}
                  className="field"
                />
                {errors.message ? (
                  <p id="form-message-error" className="field-error">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="btn btn-primary mt-5 w-full"
              >
                {status === "sending" ? "Wysyłanie…" : contactCopy.submit}
                <ArrowUpRightIcon className="btn-arrow btn-arrow-up size-4" />
              </button>

              <p className="mt-4 text-xs leading-relaxed text-dim">
                {hasFormEndpoint
                  ? contactCopy.formNote
                  : "Formularz nie wysyła danych automatycznie. Po kliknięciu przygotuje treść wiadomości, którą skopiujesz i wyślesz wybranym kanałem."}{" "}
                <Link
                  href="/polityka-prywatnosci"
                  className="link-line text-muted"
                >
                  Polityka prywatności
                </Link>
                .
              </p>

              <div aria-live="polite" aria-atomic="true">
                {status === "prepared" ? (
                  <div className="mt-5 rounded-[10px] border border-line bg-surface/50 p-4 sm:p-5">
                    <p className="flex items-center gap-2 text-sm font-medium text-paper">
                      <CheckIcon className="size-4 shrink-0 text-lavender" />
                      Wiadomość gotowa do wysłania
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      Skopiuj poniższą treść i wyślij ją wybranym kanałem.
                      Formularz nie przekazał jej nigdzie automatycznie.
                    </p>

                    <pre
                      ref={messageRef}
                      className="mt-4 max-h-56 overflow-auto whitespace-pre-wrap break-words rounded-[8px] border border-line bg-ink p-4 font-mono text-[11px] leading-relaxed text-muted"
                    >
                      {preparedText}
                    </pre>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="btn btn-primary btn-sm"
                      >
                        {copyState === "ok" ? (
                          <CheckIcon className="size-3.5" />
                        ) : (
                          <CopyIcon className="size-3.5" />
                        )}
                        {copyState === "ok"
                          ? "Skopiowano"
                          : "Skopiuj wiadomość"}
                      </button>

                      {hasEmail ? (
                        <a href={mailtoHref} className="btn btn-outline btn-sm">
                          <MailIcon className="size-3.5" />
                          Otwórz w programie pocztowym
                        </a>
                      ) : null}

                      {hasInstagram ? (
                        <a
                          href={site.contact.instagramUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-outline btn-sm"
                        >
                          <InstagramIcon className="size-3.5" />
                          Instagram
                        </a>
                      ) : null}
                    </div>

                    {copyState === "fail" ? (
                      <p className="mt-3 text-xs leading-relaxed text-danger">
                        Nie udało się skopiować automatycznie. Treść powyżej
                        została zaznaczona — skopiuj ją skrótem Ctrl/Cmd + C.
                      </p>
                    ) : null}
                  </div>
                ) : null}

                {status === "sent" ? (
                  <div
                    role="status"
                    className="mt-5 rounded-[10px] border border-line bg-surface/50 p-4 text-sm leading-relaxed text-paper sm:p-5"
                  >
                    Wiadomość została wysłana. Odezwę się najszybciej, jak to
                    możliwe.
                  </div>
                ) : null}

                {status === "error" ? (
                  <div
                    role="alert"
                    className="mt-5 rounded-[10px] border border-danger/40 bg-danger/[.08] p-4 text-sm leading-relaxed text-danger sm:p-5"
                  >
                    {errorMessage}
                  </div>
                ) : null}
              </div>
            </form>
            </div>
          </SpotlightGrid>
        </div>
      </div>
    </section>
  );
}
