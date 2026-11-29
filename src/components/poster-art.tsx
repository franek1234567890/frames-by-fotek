import type { CSSProperties } from "react";
import type { ProjectVariant } from "../lib/content";
import { cn } from "../lib/utils";

const gradients: Record<ProjectVariant, string> = {
  city: "radial-gradient(120% 100% at 18% 8%, #2a1d5e 0%, #0d0a1c 52%, #07070a 100%)",
  product:
    "radial-gradient(95% 95% at 72% 18%, #5a3410 0%, #1b1008 54%, #08070a 100%)",
  doc: "radial-gradient(95% 95% at 30% 18%, #2b2f36 0%, #111318 55%, #08080a 100%)",
  type: "linear-gradient(135deg, #1c1038 0%, #0c0814 55%, #07070a 100%)",
  sport:
    "radial-gradient(110% 110% at 82% 8%, #5b1626 0%, #1d0a11 54%, #08070a 100%)",
  brand:
    "radial-gradient(110% 110% at 18% 16%, #451a4a 0%, #1a0b1e 54%, #08070a 100%)",
};

function Corners({ accent }: { accent: string }) {
  return (
    <>
      <span
        className="absolute left-4 top-4 h-4 w-4 border-l border-t"
        style={{ borderColor: accent }}
      />
      <span
        className="absolute right-4 top-4 h-4 w-4 border-r border-t"
        style={{ borderColor: accent }}
      />
      <span
        className="absolute bottom-4 left-4 h-4 w-4 border-b border-l"
        style={{ borderColor: accent }}
      />
      <span
        className="absolute bottom-4 right-4 h-4 w-4 border-b border-r"
        style={{ borderColor: accent }}
      />
    </>
  );
}

export function PosterArt({
  variant,
  accent,
  className,
}: {
  variant: ProjectVariant;
  accent: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 overflow-hidden bg-bg",
        className,
      )}
      style={
        {
          "--poster-accent": accent,
          background: gradients[variant],
        } as CSSProperties
      }
    >
      <div className="grid-lines absolute inset-0 opacity-60" />
      <div className="noise absolute inset-0" />

      {variant === "city" ? (
        <>
          <div
            className="absolute -right-10 top-8 h-56 w-56 rounded-full blur-3xl"
            style={{ background: accent, opacity: 0.22 }}
          />
          <div className="absolute inset-x-8 bottom-0 flex h-[46%] items-end gap-1.5">
            {[38, 64, 46, 82, 58, 92, 44, 72, 52, 86, 40, 66].map(
              (height, index) => (
                <span
                  key={`${height}-${index}`}
                  className="flex-1 bg-white/10"
                  style={{
                    height: `${height}%`,
                    background:
                      index % 4 === 0
                        ? `linear-gradient(to top, ${accent}66, transparent)`
                        : undefined,
                  }}
                />
              ),
            )}
          </div>
          <div className="absolute inset-x-8 bottom-[46%] h-px bg-white/25" />
          <span
            className="absolute right-6 top-1/2 -translate-y-1/2 font-mono text-[7rem] font-medium leading-none tracking-[-.08em] text-transparent sm:text-[9rem]"
            style={{ WebkitTextStroke: `1px ${accent}66` }}
          >
            01
          </span>
          <p className="absolute bottom-7 left-8 font-mono text-[9px] uppercase tracking-[.24em] text-white/55">
            NIGHT / 24 FPS
          </p>
        </>
      ) : null}

      {variant === "product" ? (
        <>
          <div
            className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border"
            style={{ borderColor: `${accent}55` }}
          />
          <div
            className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border"
            style={{ borderColor: `${accent}88` }}
          />
          <div
            className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
            style={{ background: accent, opacity: 0.35 }}
          />
          <div className="absolute left-1/2 top-1/2 h-40 w-24 -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border border-white/25 bg-gradient-to-b from-white/25 to-white/5 shadow-2xl" />
          <div className="absolute left-1/2 top-1/2 h-16 w-10 -translate-x-1/2 -translate-y-[80%] rounded-full bg-white/20 blur-md" />
          <p className="absolute bottom-7 left-8 font-mono text-[9px] uppercase tracking-[.24em] text-white/55">
            PRODUCT / STUDY
          </p>
        </>
      ) : null}

      {variant === "doc" ? (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_42%,rgba(255,255,255,.12),transparent_70%)]" />
          <div className="absolute left-1/2 top-[42%] h-40 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
          <div className="absolute left-1/2 top-[42%] h-56 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />
          <div className="absolute inset-x-8 top-[42%] h-px bg-white/10" />
          <div className="absolute bottom-8 top-8 left-1/2 w-px bg-white/10" />
          <span className="absolute bottom-14 left-8 font-mono text-[9px] uppercase tracking-[.24em] text-white/55">
            VERITÉ
          </span>
          <span className="absolute right-8 top-12 font-mono text-[9px] uppercase tracking-[.24em] text-white/35">
            16:9
          </span>
        </>
      ) : null}

      {variant === "type" ? (
        <>
          <div className="absolute inset-x-8 top-1/2 h-px bg-white/10" />
          <div className="absolute inset-x-8 top-[62%] h-px bg-white/10" />
          <div className="absolute inset-x-8 top-[74%] h-px bg-white/10" />
          <span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-medium leading-none tracking-[-.08em] text-transparent"
            style={{
              fontSize: "clamp(6rem, 18vw, 11rem)",
              WebkitTextStroke: `1px ${accent}aa`,
            }}
          >
            Aa
          </span>
          <span
            className="absolute left-8 top-8 font-mono text-[9px] uppercase tracking-[.24em]"
            style={{ color: accent }}
          >
            KINETIC TYPE
          </span>
          <span className="absolute bottom-8 right-8 font-mono text-[9px] uppercase tracking-[.24em] text-white/35">
            24 FPS
          </span>
        </>
      ) : null}

      {variant === "sport" ? (
        <>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `repeating-linear-gradient(115deg, transparent 0 18px, ${accent}55 18px 20px, transparent 20px 42px)`,
            }}
          />
          <div className="absolute -right-8 bottom-0 h-[70%] w-[70%] rounded-full bg-gradient-to-t from-white/10 to-transparent blur-2xl" />
          <span
            className="absolute left-7 top-1/2 -translate-y-1/2 font-mono text-[6.5rem] font-medium leading-none tracking-[-.08em] text-white/90 sm:text-[8rem]"
          >
            05
          </span>
          <span className="absolute bottom-7 left-8 font-mono text-[9px] uppercase tracking-[.24em] text-white/55">
            SPEED / ENERGY
          </span>
        </>
      ) : null}

      {variant === "brand" ? (
        <>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.06) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />
          <div
            className="absolute right-6 top-6 h-20 w-20 rounded-full border"
            style={{ borderColor: `${accent}66` }}
          />
          <span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[4.5rem] font-medium leading-none tracking-[-.12em] sm:text-[6rem]"
            style={{ color: accent }}
          >
            FF
          </span>
          <span className="absolute bottom-7 left-8 font-mono text-[9px] uppercase tracking-[.24em] text-white/55">
            PERSONAL BRAND
          </span>
        </>
      ) : null}

      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
      <Corners accent={`${accent}88`} />
      <span className="absolute right-8 top-8 font-mono text-[9px] uppercase tracking-[.24em] text-white/40">
        F/F
      </span>
    </div>
  );
}
