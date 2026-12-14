import type { ReactNode } from "react";
import { cn, revealDelay } from "../lib/utils";

export function SectionHeading({
  index,
  label,
  title,
  description,
  meta,
  className,
}: {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("flex flex-col", className)}>
      <div
        className="flex items-center justify-between gap-6 border-t border-line pt-4"
        data-reveal="fade"
      >
        <div className="flex items-center gap-3">
          <span className="frame-index">{index}</span>
          <span className="label">{label}</span>
        </div>
        {meta ? <span className="label hidden text-dim sm:inline">{meta}</span> : null}
      </div>

      <h2
        className="display mt-8 max-w-[18ch] text-[clamp(2.5rem,5.6vw,4.5rem)]"
        data-reveal
        style={revealDelay(60)}
      >
        {title}
      </h2>

      {description ? (
        <p
          className="mt-6 max-w-[54ch] text-base leading-relaxed text-muted"
          data-reveal
          style={revealDelay(120)}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
