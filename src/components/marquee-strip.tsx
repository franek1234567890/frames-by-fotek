import { marqueeItems } from "../lib/content/hero";

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {marqueeItems.map((item) => (
        <span key={item} className="flex items-center gap-10">
          <span className="whitespace-nowrap font-mono text-[11px] tracking-[.08em] text-paper">
            {item}
          </span>
          <span
            aria-hidden="true"
            className="size-[5px] shrink-0 rotate-45 bg-violet-light"
          />
        </span>
      ))}
    </div>
  );
}

export function MarqueeStrip() {
  return (
    <div className="marquee border-y border-line bg-ink-2">
      <div className="marquee-track py-4">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  );
}
