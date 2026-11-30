import type { ReactNode } from "react";
import { cn, revealDelay } from "../lib/utils";

export function SectionHeading({
  index,
  label,
  title,
  description,
  align = "left",
  className,
}: {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <header
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      <div
        className="flex items-center gap-3"
        data-reveal="fade"
      >
        <span className="eyebrow text-faint">{index}</span>
        <span className="h-px w-10 bg-line" aria-hidden="true" />
        <span className="eyebrow text-accent">{label}</span>
      </div>

      <h2
        className="display mt-5 max-w-4xl text-[clamp(2.4rem,6vw,4.75rem)]"
        data-reveal="blur"
        style={revealDelay(60)}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg",
            align === "center" && "mx-auto",
          )}
          data-reveal
          style={revealDelay(140)}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
