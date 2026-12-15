import { audiences } from "../lib/content/audiences";
import { audiencesCopy } from "../lib/content/hero";
import { cn, revealDelay } from "../lib/utils";
import { ArrowUpRightIcon } from "./icons";
import { SectionHeading } from "./section-heading";
import { SpotlightGrid } from "./spotlight-grid";

/**
 * Cztery grupy odbiorców w naprzemiennej, asymetrycznej siatce:
 * szeroki panel, wąski, wąski, szeroki — zamiast czterech równych kart.
 */
const spans = [
  "lg:col-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-2",
];

export function WhoIWorkWith() {
  return (
    <section id="dla-kogo" className="section border-t border-line">
      <div className="shell">
        <SectionHeading
          index="05"
          label={audiencesCopy.label}
          title={audiencesCopy.title}
          description={audiencesCopy.description}
        />

        <SpotlightGrid>
          <ul className="mt-12 grid gap-x-6 gap-y-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
            {audiences.map((audience, index) => (
              <li
                key={audience.id}
                data-spotlight
                className={cn(
                  "spotlight-card group relative flex flex-col border-t border-line pt-6 transition-colors duration-300 hover:border-line-strong",
                  spans[index % spans.length],
                )}
                data-reveal
                style={revealDelay(index * 70)}
              >
              <span
                aria-hidden="true"
                className="absolute -top-px left-0 h-px w-16 origin-left scale-x-0 bg-violet-light transition-transform duration-500 ease-[var(--ease-brand)] group-hover:scale-x-100"
              />

              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] text-dim tabular-nums transition-colors duration-300 group-hover:text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="size-4 text-dim transition-[translate,color] duration-300 ease-[var(--ease-brand)] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-paper"
                />
              </div>

              <h3 className="mt-6 text-xl font-medium tracking-[-.02em] text-paper sm:text-2xl">
                {audience.title}
              </h3>

              <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-muted">
                {audience.description}
              </p>
            </li>
          ))}
          </ul>
        </SpotlightGrid>
      </div>
    </section>
  );
}
