import { process } from "../lib/content";
import { revealDelay } from "../lib/utils";
import { Surface } from "@heroui/react";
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
          <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
            {process.map((item, index) => (
              <li
                key={item.step}
                data-reveal
                style={revealDelay(index * 90)}
                className="relative pl-14 lg:pl-0"
              >
                <Surface variant="default" className="absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full lg:relative lg:mb-6">
                  <span className="font-mono text-[10px] tracking-[.08em] text-accent">{item.step}</span>
                </Surface>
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
