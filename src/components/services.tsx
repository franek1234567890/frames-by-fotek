import { servicesCopy } from "../lib/content/hero";
import { services } from "../lib/content/services";
import { revealDelay } from "../lib/utils";
import { ServiceIcon } from "./service-icon";
import { SpotlightGrid } from "./spotlight-grid";
import { SectionHeading } from "./section-heading";

/**
 * Usługi jako redakcyjna lista wierszy (nie sześć identycznych kart):
 * numer, nazwa, opis i znak po prawej. Hover delikatnie rozjaśnia wiersz.
 */
export function Services() {
  return (
    <section id="uslugi" className="section border-t border-line bg-ink-2">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              index="04"
              label={servicesCopy.label}
              title={servicesCopy.title}
              description={servicesCopy.description}
              meta="06 usług"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <SpotlightGrid>
            <ul>
              {services.map((service, index) => (
                <li
                  key={service.id}
                  className="group border-t border-line last:border-b"
                  data-reveal
                  style={revealDelay(index * 50)}
                >
                  <div
                    data-spotlight
                    className="spotlight-card -mx-3 grid grid-cols-[1fr_auto] items-start gap-x-4 gap-y-4 px-3 py-6 transition-colors duration-300 group-hover:bg-surface/40 sm:grid-cols-[2.25rem_1fr_auto] sm:gap-x-5 sm:py-7"
                  >
                    <span className="hidden pt-1.5 font-mono text-[11px] text-dim tabular-nums sm:block">
                      {service.index}
                    </span>

                    <div>
                      <h3 className="flex items-baseline gap-3 text-lg font-medium tracking-[-.02em] text-paper transition-transform duration-300 ease-[var(--ease-brand)] group-hover:translate-x-1 sm:text-xl">
                        <span className="font-mono text-[11px] text-dim tabular-nums sm:hidden">
                          {service.index}
                        </span>
                        {service.title}
                      </h3>
                      <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted">
                        {service.description}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="grid size-10 place-items-center rounded-[8px] border border-line text-muted transition-colors duration-300 group-hover:border-line-strong group-hover:bg-surface group-hover:text-lavender"
                    >
                      <ServiceIcon
                        name={service.icon}
                        className="size-5 transition-transform duration-500 ease-[var(--ease-brand)] group-hover:-rotate-6 group-hover:scale-110"
                      />
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </SpotlightGrid>
        </div>
      </div>
    </section>
  );
}
