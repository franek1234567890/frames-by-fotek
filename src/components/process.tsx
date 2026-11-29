import { process } from "../lib/content";
import { revealDelay } from "../lib/utils";
import { SectionHeading } from "./section-heading";

export function Process() {
  return (
    <section id="proces" className="section">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="05"
            label="Proces"
            title={
              <>
                Prosty proces.{" "}
                <span className="text-gradient">Zero zgadywania</span>.
              </>
            }
            description="Wiesz, na jakim etapie jesteśmy i co dalej. Każdy krok ma jasny cel, a Ty zachowujesz kontrolę nad efektem."
          />
          <p
            className="shrink-0 font-mono text-[10px] uppercase tracking-[.2em] text-faint"
            data-reveal="fade"
            style={revealDelay(220)}
          >
            05 / Kroki
          </p>
        </div>

        <div className="relative mt-16" data-reveal="fade">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-5 hidden h-px bg-line lg:block"
          >
            <div className="process-line h-px w-full bg-accent" />
          </div>
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-px bg-line lg:hidden"
          />

          <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
            {process.map((item, index) => (
              <li
                key={item.step}
                data-reveal
                style={revealDelay(index * 90)}
                className="relative pl-14 lg:pl-0"
              >
                <span className="absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg font-mono text-[10px] tracking-[.08em] text-accent lg:relative lg:mb-6">
                  {item.step}
                </span>
                <h3 className="text-base font-medium tracking-[-.02em] text-fg">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
