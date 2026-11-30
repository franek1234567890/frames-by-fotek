import { revealDelay } from "../lib/utils";

export function Manifesto() {
  return (
    <section
      id="manifest"
      className="relative overflow-hidden border-y border-line py-24 md:py-36"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(80%_80%_at_20%_20%,rgba(124,58,237,.10),transparent_60%)]"
        data-parallax="-0.14"
      />
      <div className="noise absolute inset-0" />

      <div className="container-page relative">
        <p className="eyebrow" data-reveal="fade">
          Manifest / 06
        </p>

        <blockquote className="mt-8 max-w-5xl text-[clamp(2rem,5.2vw,4.6rem)] font-medium leading-[1.04] tracking-[-.045em]">
          <span data-reveal className="inline-block">
            Nie montuję
          </span>{" "}
          <span
            data-reveal
            className="inline-block text-muted"
            style={revealDelay(70)}
          >
            przypadkowych cięć.
          </span>{" "}
          <span
            data-reveal
            className="inline-block"
            style={revealDelay(140)}
          >
            Buduję rytm,
          </span>{" "}
          <span
            data-reveal
            className="text-gradient inline-block"
            style={revealDelay(210)}
          >
            który trzyma uwagę.
          </span>
        </blockquote>

        <div
          className="mt-10 flex items-center gap-4"
          data-reveal="fade"
          style={revealDelay(300)}
        >
          <span aria-hidden="true" className="h-px w-12 bg-accent" />
          <p className="eyebrow">Franek — FRAMES BY FOTEK</p>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 right-0 select-none font-mono text-[16rem] leading-none tracking-[-.1em] text-white/[.025] sm:text-[22rem]"
      >
        FF
      </span>
    </section>
  );
}
