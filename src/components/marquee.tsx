import type { CSSProperties, ReactNode } from "react";
import { cn } from "../lib/utils";

export function Marquee({
  children,
  reverse = false,
  duration = 40,
  className,
}: {
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
  className?: string;
}) {
  return (
    <div className={cn("marquee-mask", className)}>
      <div
        className="marquee"
        data-reverse={reverse ? "true" : undefined}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
