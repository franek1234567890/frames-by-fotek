import { testimonialsCopy } from "../lib/content/hero";
import { testimonials } from "../lib/content/testimonials";
import { revealDelay } from "../lib/utils";
import { SectionHeading } from "./section-heading";
import { SpotlightGrid } from "./spotlight-grid";

/**
 * Opinie klientów renderują się tylko wtedy, gdy w `testimonials.ts`
 * znajdują się prawdziwe wpisy. Pusta lista = brak sekcji (żadnych
 * wymyślonych cytatów).
 */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="opinie" className="section border-t border-line">
      <div className="shell">
        <SectionHeading
          index="—"
          label={testimonialsCopy.label}
          title={testimonialsCopy.title}
        />

        <SpotlightGrid>
          <ul className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2 lg:gap-5">
            {testimonials.map((item, index) => (
              <li
                key={`${item.author}-${index}`}
                data-spotlight
                className="spotlight-card flex flex-col justify-between gap-8 rounded-[14px] border border-line bg-ink-2 p-6 transition-colors duration-300 hover:border-line-strong sm:p-8"
                data-reveal
                style={revealDelay(index * 70)}
              >
                <blockquote className="text-lg leading-relaxed tracking-[-.01em] text-paper sm:text-xl">
                  <p>„{item.quote}”</p>
                </blockquote>
                <div className="border-t border-line pt-5">
                  <p className="text-sm font-medium text-paper">{item.author}</p>
                  {item.role ? (
                    <p className="label mt-1 text-dim">{item.role}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </SpotlightGrid>
      </div>
    </section>
  );
}
