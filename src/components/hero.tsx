import { hero } from "../lib/content/hero";
import { ArrowDownIcon, ArrowRightIcon } from "./icons";
import { HeroEditor } from "./hero-editor";

export function Hero() {
  return (
    <section id="start" className="relative pt-[72px]">
      <div className="shell flex min-h-[calc(100svh-72px)] flex-col justify-center py-14 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <p
              className="hero-fade flex items-center gap-2.5 font-mono text-[11px] tracking-[.02em] text-muted"
              style={{ animationDelay: "0.05s" }}
            >
              <span aria-hidden="true" className="size-[5px] bg-violet-light" />
              {hero.eyebrow}
            </p>

            <h1 className="display mt-6 text-[clamp(2.1rem,10vw,5.5rem)]">
              {hero.lines.map((line, lineIndex) => (
                <span className="hero-clip" key={lineIndex}>
                  <span
                    className="hero-rise"
                    style={{ animationDelay: `${0.1 + lineIndex * 0.09}s` }}
                  >
                    {line.map((part) => (
                      <span
                        key={part.text}
                        className={part.accent ? "text-violet-light" : undefined}
                      >
                        {part.text}
                      </span>
                    ))}
                  </span>
                </span>
              ))}
            </h1>

            <p
              className="hero-fade mt-7 max-w-[54ch] text-base leading-relaxed text-muted sm:text-lg"
              style={{ animationDelay: "0.34s" }}
            >
              {hero.lead}
            </p>

            <div
              className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "0.44s" }}
            >
              <a href={hero.primaryCta.href} className="btn btn-primary">
                {hero.primaryCta.label}
                <ArrowRightIcon className="btn-arrow size-4" />
              </a>
              <a href={hero.secondaryCta.href} className="btn btn-outline">
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>

          <div
            className="hero-fade min-w-0 lg:col-span-5 lg:-mr-4 xl:-mr-8"
            style={{ animationDelay: "0.26s" }}
          >
            <HeroEditor />
          </div>
        </div>

        <div
          className="hero-fade mt-14 border-t border-line pt-5 sm:mt-16"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="flex flex-wrap items-start justify-between gap-6">
            <dl className="grid flex-1 grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-3">
              {hero.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="label text-dim">{fact.label}</dt>
                  <dd className="mt-1.5 text-sm text-paper">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <a
              href="#portfolio"
              className="hidden items-center gap-3 self-center text-xs text-muted transition-colors hover:text-paper sm:flex"
            >
              Przewiń
              <span className="flex h-8 w-5 items-center justify-center rounded-full border border-line">
                <ArrowDownIcon className="size-3" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
