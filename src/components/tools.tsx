import { toolsCopy } from "../lib/content/hero";
import { tools } from "../lib/content/tools";
import { revealDelay } from "../lib/utils";
import { SectionHeading } from "./section-heading";
import { SpotlightGrid } from "./spotlight-grid";

/**
 * Dwa narzędzia, w których powstaje materiał. Zamiast logotypów — duże
 * znaki typograficzne (Pr / Ae) w rozpoznawalnym fiolecie Adobe.
 */
export function Tools() {
  return (
    <section id="narzedzia" className="section border-t border-line">
      <div className="shell">
        <SectionHeading
          index="07"
          label={toolsCopy.label}
          title={toolsCopy.title}
          description={toolsCopy.description}
          meta="02 programy"
        />

        <SpotlightGrid>
          <ul className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2 lg:gap-5">
            {tools.map((tool, index) => (
              <li
                key={tool.id}
                data-reveal
                data-spotlight
                style={revealDelay(index * 90)}
                className="spotlight-card group relative overflow-hidden rounded-[14px] border border-line bg-ink-2 transition-colors duration-300 hover:border-line-strong"
              >
              <div className="flex flex-col gap-8 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
                <div className="flex items-start gap-5">
                  <span
                    aria-hidden="true"
                    className="font-mono text-[clamp(4.25rem,9vw,7rem)] font-medium leading-[.8] tracking-[-.08em] text-violet-light transition-transform duration-500 ease-[var(--ease-brand)] group-hover:-translate-y-1 group-hover:scale-[1.04]"
                  >
                    {tool.short}
                  </span>
                </div>

                <div className="min-w-0 lg:max-w-[24rem]">
                  <div className="flex items-center justify-between gap-4">
                    <p className="label text-dim">Adobe</p>
                    <span className="frame-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-medium tracking-[-.02em] text-paper sm:text-2xl">
                    {tool.name}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] text-muted transition-colors duration-300 group-hover:text-paper">
                    {tool.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {tool.description}
                  </p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-violet-light transition-transform duration-500 ease-[var(--ease-brand)] group-hover:scale-x-100"
              />
            </li>
          ))}
          </ul>
        </SpotlightGrid>
      </div>
    </section>
  );
}
