import { services } from "../lib/content";
import { revealDelay } from "../lib/utils";
import { ArrowUpRightIcon } from "./icons";
import { SectionHeading } from "./section-heading";
import { ServiceIcon } from "./service-icon";
import { SpotlightGrid } from "./spotlight-grid";

export function Services() {
  return (
    <section id="uslugi" className="section">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            label="Usługi"
            title={
              <>
                Od pomysłu do{" "}
                <span className="text-gradient">gotowego materiału</span>.
              </>
            }
            description="Możesz oddać mi materiał i odebrać gotowy film — albo dołączyć na dowolnym etapie. Zakres dopasowuję do celu, platformy i budżetu."
          />
          <p
            className="shrink-0 font-mono text-[10px] uppercase tracking-[.2em] text-faint"
            data-reveal="fade"
            style={revealDelay(220)}
          >
            06 / Zakres
          </p>
        </div>

        <SpotlightGrid className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.id}
              data-spotlight
              data-reveal
              style={revealDelay(index * 70)}
              className="spotlight-card group relative flex min-h-[18rem] flex-col justify-between overflow-hidden rounded-lg border border-line bg-surface/60 p-6 transition-colors duration-500 hover:border-line-strong"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-[10px] tracking-[.18em] text-faint">
                  0{service.id}
                </span>
                <ServiceIcon
                  name={service.icon}
                  className="h-6 w-6 text-accent transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                />
              </div>

              <div className="mt-12">
                <h3 className="text-lg font-medium tracking-[-.02em] text-fg">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-700 group-hover:w-full"
              />
            </article>
          ))}
        </SpotlightGrid>

        <div
          className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center"
          data-reveal="fade"
          style={revealDelay(120)}
        >
          <p className="text-sm text-muted">
            Nie widzisz swojej usługi? Opowiedz mi o projekcie — znajdziemy
            rozwiązanie.
          </p>
          <a
            href="#kontakt"
            className="link-underline inline-flex items-center gap-2 text-sm font-medium text-fg"
          >
            Napisz do mnie
            <ArrowUpRightIcon className="h-4 w-4 text-accent" />
          </a>
        </div>
      </div>
    </section>
  );
}
