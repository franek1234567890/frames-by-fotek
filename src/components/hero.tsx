"use client";

import { useEffect, useRef } from "react";
import { hero, stats } from "../lib/content";
import { ArrowRightIcon } from "./icons";
import { Counter } from "./motion";
import { PosterArt } from "./poster-art";
import { Showreel } from "./showreel";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function Timecode() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    let last = 0;
    const start = performance.now();

    const tick = (now: number) => {
      if (now - last >= 1000 / 24) {
        last = now;
        const totalFrames = Math.floor((now - start) / (1000 / 24)) + 12 * 24 + 8;
        const frames = totalFrames % 24;
        const totalSeconds = Math.floor(totalFrames / 24);
        const seconds = totalSeconds % 60;
        const minutes = Math.floor(totalSeconds / 60) % 60;
        const hours = Math.floor(totalSeconds / 3600) % 24;

        element.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
      }

      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="absolute right-4 top-4 font-mono text-[9px] tracking-[.12em] text-white/70"
    >
      00:00:12:08
    </span>
  );
}

function HeroMonitor() {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const canTilt = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!canTilt || reduced) return;

    let raf = 0;

    const onPointerMove = (event: PointerEvent) => {
      const rect = frame.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      if (raf) window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(() => {
        frame.style.setProperty("--ry", `${x * 7}deg`);
        frame.style.setProperty("--rx", `${-y * 7}deg`);
      });
    };

    const onPointerLeave = () => {
      if (raf) window.cancelAnimationFrame(raf);
      frame.style.setProperty("--ry", "0deg");
      frame.style.setProperty("--rx", "0deg");
    };

    frame.addEventListener("pointermove", onPointerMove);
    frame.addEventListener("pointerleave", onPointerLeave);

    return () => {
      frame.removeEventListener("pointermove", onPointerMove);
      frame.removeEventListener("pointerleave", onPointerLeave);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[2rem] bg-accent-strong/10 blur-3xl"
      />

      <div ref={frameRef} className="tilt-frame relative">
        <div className="relative overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[0_30px_90px_-30px_rgba(0,0,0,.9)]">
          <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500/80" />
              <span className="font-mono text-[9px] tracking-[.18em] text-muted">
                F/F — VIEWFINDER
              </span>
            </div>
            <span className="font-mono text-[9px] text-faint">4K / 24 FPS</span>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden">
            <PosterArt variant="city" accent="#a78bfa" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
            <div className="scanline" />

            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-2.5 py-1 backdrop-blur">
              <span className="blink h-1.5 w-1.5 rounded-full bg-red-500" />
              <span className="font-mono text-[8px] tracking-[.2em] text-white/80">
                REC
              </span>
            </div>

            <Timecode />

            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
              <div className="flex items-end gap-[3px]" aria-hidden="true">
                {[0.4, 0.7, 0.5, 0.9, 0.6, 1, 0.45, 0.8, 0.55, 0.95, 0.35, 0.75].map(
                  (height, index) => (
                    <span
                      key={`${height}-${index}`}
                      className="wave-bar w-[3px] rounded-full bg-accent/70"
                      style={{
                        height: `${height * 34}px`,
                        animationDelay: `${index * 0.08}s`,
                      }}
                    />
                  ),
                )}
              </div>
              <span className="text-right font-mono text-[8px] uppercase leading-relaxed tracking-[.18em] text-white/50">
                Montage
                <br />
                Color
                <br />
                Sound
              </span>
            </div>

            <Showreel
              iconOnly
              className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
            />
          </div>

          <div className="flex items-center justify-between border-t border-line px-4 py-3">
            <span className="font-mono text-[9px] tracking-[.12em] text-muted">
              SHOWREEL / 2026
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[.18em] text-faint">
              Koncepcja
            </span>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-4 z-10 hidden rounded-lg border border-line bg-bg/90 px-4 py-3 backdrop-blur sm:block">
        <p className="font-mono text-[8px] uppercase tracking-[.2em] text-faint">
          Aktualnie
        </p>
        <p className="mt-1 text-[11px] text-fg">Nowe projekty / 2026</p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] overflow-hidden pt-[72px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-accent-strong/15 blur-[130px]" data-parallax="0.16" />
        <div className="absolute -right-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-cyan-400/10 blur-[130px]" data-parallax="-0.1" />
        <div className="grid-lines absolute inset-0 opacity-40" />
        <div className="noise absolute inset-0" />
        <div className="absolute left-1/2 top-1/2 h-[70rem] w-[70rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[.04]" />
        <div className="absolute left-1/2 top-1/2 h-[48rem] w-[48rem] -translate-x-1/2 -translate-y-1/2">
          <div className="orbit h-full w-full rounded-full border border-dashed border-white/[.05]" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div
        className="container-page relative flex min-h-[calc(100svh-72px)] flex-col justify-center py-16 sm:py-20"
        data-hero-scroll
      >
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-10">
          <div>
            <div
              className="hero-fade flex items-center gap-3"
              style={{ animationDelay: "0.05s" }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <p className="eyebrow">{hero.eyebrow}</p>
            </div>

            <h1 className="display mt-7 text-[clamp(2.7rem,8.6vw,7.8rem)]">
              {hero.lines.map((line, index) => (
                <span className="hero-line" key={line}>
                  <span
                    className={index === 2 ? "text-gradient" : undefined}
                    style={{ animationDelay: `${0.12 + index * 0.1}s` }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p
              className="hero-fade mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
              style={{ animationDelay: "0.55s" }}
            >
              {hero.lead}
            </p>

            <div
              className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "0.68s" }}
            >
              <a href={hero.primaryCta.href} className="btn btn-primary group">
                {hero.primaryCta.label}
                <ArrowRightIcon className="btn-arrow h-4 w-4" />
              </a>
              <Showreel />
            </div>

            <div
              className="hero-fade mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-6"
              style={{ animationDelay: "0.8s" }}
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-mono text-xl tracking-[-.02em] text-fg sm:text-2xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[.12em] text-faint">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            className="hero-fade relative"
            style={{ animationDelay: "0.35s" }}
          >
            <HeroMonitor />
          </div>
        </div>

        <div
          className="hero-fade mt-14 flex items-center justify-between gap-6 border-t border-line pt-5"
          style={{ animationDelay: "0.95s" }}
        >
          <span className="eyebrow">Przewiń, aby zobaczyć więcej</span>
          <span className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[.2em] text-faint">
            Scroll
            <span className="relative block h-8 w-px overflow-hidden bg-line">
              <span className="scroll-line absolute inset-x-0 top-0 h-3 bg-accent" />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
