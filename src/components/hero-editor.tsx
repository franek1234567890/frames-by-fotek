import { TransportIcon } from "./icons";

type ClipTone = "video" | "graphic" | "audio";

function Clip({
  tone = "video",
  width,
  label,
}: {
  tone?: ClipTone;
  width: string;
  label: string;
}) {
  if (tone === "audio") {
    const bars = [
      28, 52, 36, 74, 44, 88, 58, 32, 66, 48, 80, 40, 60, 30, 72, 46, 86, 54,
      38, 68, 42, 78, 34, 58,
    ];

    return (
      <div
        className="flex h-full items-center gap-px overflow-hidden rounded-[3px] border border-line-soft bg-ink-2 px-1.5"
        style={{ width }}
      >
        {bars.map((height, index) => (
          <span
            key={`${height}-${index}`}
            className="w-px shrink-0 bg-lavender/60"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`flex h-full items-center overflow-hidden rounded-[3px] border px-1.5 ${
        tone === "graphic"
          ? "border-violet/35 bg-violet/20"
          : "border-line-soft bg-surface-2"
      }`}
      style={{ width }}
    >
      <span
        className={`truncate font-mono text-[9px] leading-none ${
          tone === "graphic" ? "text-lavender" : "text-dim"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function Track({
  label,
  children,
  muted,
}: {
  label: string;
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <div className={muted ? "flex items-center gap-2 opacity-60" : "flex items-center gap-2"}>
      <span className="w-4 shrink-0 font-mono text-[9px] leading-none text-dim">
        {label}
      </span>
      <div className="flex h-[22px] flex-1 gap-px">{children}</div>
    </div>
  );
}

/**
 * Dekoracyjna makieta okna edycyjnego. To nie zrzut prawdziwego projektu —
 * pokazuje układ pracy (podgląd, os czasu, transport) bez udawania realizacji.
 */
export function HeroEditor() {
  return (
    <figure className="relative">
      <div
        aria-hidden="true"
        className="overflow-hidden rounded-[14px] border border-line bg-ink-2"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="size-2 shrink-0 rounded-[1px] bg-violet-light" />
            <span className="truncate font-mono text-[10px] text-paper">
              FRAMES_BY_FOTEK.prproj
            </span>
          </div>
          <span className="shrink-0 font-mono text-[10px] text-dim tabular-nums">
            4K · 25 fps
          </span>
        </div>

        <div className="p-3 sm:p-4">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-[#08080b] ring-1 ring-line-soft">
            <div className="absolute inset-y-0 left-1/3 w-px bg-white/[.05]" />
            <div className="absolute inset-y-0 left-2/3 w-px bg-white/[.05]" />
            <div className="absolute inset-x-0 top-1/3 h-px bg-white/[.04]" />
            <div className="absolute inset-x-0 top-2/3 h-px bg-white/[.04]" />

            <span className="absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-white/25" />
            <span className="absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-white/25" />
            <span className="absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-white/25" />
            <span className="absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-white/25" />

            <span className="absolute left-3 top-3 font-mono text-[9px] tracking-[.08em] text-dim">
              PREVIEW
            </span>
            <span className="absolute right-3 top-3 font-mono text-[9px] text-dim tabular-nums">
              00:00:14:12
            </span>

            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className="font-mono text-[clamp(3.25rem,7vw,4.75rem)] font-medium leading-none tracking-[-.1em] text-transparent"
                style={{ WebkitTextStroke: "1px rgba(245,245,247,.2)" }}
              >
                F/F
              </span>
            </div>

            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[9px] tracking-[.1em] text-muted">
                  YOUR VISION.
                </p>
                <p className="mt-1 text-lg font-medium tracking-[-.03em] text-paper sm:text-xl">
                  MY EDIT<span className="text-violet-light">.</span>
                </p>
              </div>
              <span className="font-mono text-[9px] text-dim tabular-nums">
                00:14 / 00:30
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-line px-3 pb-3 sm:px-4 sm:pb-4">
          <div className="flex items-center justify-between py-2 font-mono text-[9px] text-dim tabular-nums">
            <span>00:00</span>
            <span className="hidden sm:inline">00:05</span>
            <span>00:10</span>
            <span className="hidden sm:inline">00:15</span>
            <span>00:20</span>
            <span className="hidden sm:inline">00:25</span>
            <span>00:30</span>
          </div>

          <div className="relative mt-1 space-y-1">
            <div className="hidden sm:block">
              <Track label="V2">
                <span style={{ width: "9%" }} />
                <Clip tone="graphic" width="26%" label="TITLE_01.mogrt" />
                <span style={{ width: "24%" }} />
                <Clip tone="graphic" width="18%" label="LOGO.mogrt" />
              </Track>
            </div>

            <Track label="V1">
              <Clip width="18%" label="A001_C012" />
              <Clip width="22%" label="A001_C013" />
              <Clip width="14%" label="A001_C014" />
              <span style={{ width: "6%" }} />
              <Clip width="20%" label="B002_C001" />
            </Track>

            <div className="hidden sm:block">
              <Track label="A1">
                <Clip tone="audio" width="60%" label="music_master.wav" />
                <span style={{ width: "7%" }} />
                <Clip tone="audio" width="24%" label="room_tone.wav" />
              </Track>
            </div>

            <div className="pointer-events-none absolute -top-1 bottom-0 left-[38%] w-px bg-violet-light">
              <span className="absolute -left-[3px] -top-[2px] size-[7px] rounded-[1px] bg-violet-light" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-2.5">
          <span className="flex items-center gap-2 font-mono text-[10px] text-muted">
            <TransportIcon className="h-3 w-3 text-paper" />
            <span className="tabular-nums">00:00:14:12</span>
          </span>
          <span className="font-mono text-[10px] text-dim">1920 × 1080</span>
        </div>
      </div>

      <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-[10px] text-dim">
        <span>Timeline — układ roboczy</span>
        <span className="tabular-nums">01 / 01</span>
      </figcaption>
    </figure>
  );
}
