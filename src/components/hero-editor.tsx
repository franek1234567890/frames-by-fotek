"use client";

import { useEffect, useRef } from "react";
import { TransportIcon } from "./icons";

const TIMELINE_SECONDS = 30;
const FPS = 25;
const LOOP_MS = 18_000; // slowed from 12s → 18s per loop (30s timeline)

type Tone = "video" | "nest" | "graphic" | "audio";

type ClipSpec = {
  id: string;
  label: string;
  tone: Tone;
  /** Początek / koniec na osi czasu, w sekundach (0–30). */
  start: number;
  end: number;
};

type PositionedClip = ClipSpec & { row: number };
type TrackSpec = { label: string; clips: PositionedClip[]; rows: number };

function layoutTrack(clips: ClipSpec[]): Pick<TrackSpec, "clips" | "rows"> {
  const rowEnds: number[] = [];
  const positioned = [...clips]
    .sort((a, b) => a.start - b.start || a.end - b.end || a.id.localeCompare(b.id))
    .map((clip) => {
      let row = rowEnds.findIndex((end) => end <= clip.start);
      if (row === -1) row = rowEnds.length;
      rowEnds[row] = clip.end;
      return { ...clip, row };
    });
  return { clips: positioned, rows: rowEnds.length };
}

/** Fikcyjne, dekoracyjne nazwy — makieta nie udaje prawdziwej realizacji. */
const NEST_CLIPS: ClipSpec[] = [
  { id: "v3-a", label: "NEST_INTRO", tone: "nest", start: 3.0, end: 8.4 },
  { id: "v3-b", label: "NEST_OUTRO", tone: "nest", start: 22.0, end: 28.2 },
];

const GRAPHIC_CLIPS: ClipSpec[] = [
  { id: "v2-a", label: "TITLE_01.mogrt", tone: "graphic", start: 1.5, end: 7.0 },
  { id: "v2-b", label: "LOGO.mogrt", tone: "graphic", start: 15.6, end: 20.1 },
  { id: "v2-c", label: "CTA_02.mogrt", tone: "graphic", start: 23.4, end: 28.2 },
  { id: "v2-d", label: "TRANS_01.wave", tone: "graphic", start: 9.0, end: 11.0 },
  { id: "v2-e", label: "TRANS_02.wave", tone: "graphic", start: 18.5, end: 20.5 },
];

const VIDEO_CLIPS: ClipSpec[] = [
  { id: "v1-a", label: "A001_C012", tone: "video", start: 0.2, end: 3.8 },
  { id: "v1-b", label: "A001_C013", tone: "video", start: 3.8, end: 8.6 },
  { id: "v1-c", label: "A001_C014", tone: "video", start: 8.6, end: 12.5 },
  { id: "v1-d", label: "B002_C001", tone: "video", start: 15.0, end: 21.0 },
  { id: "v1-e", label: "B002_C002", tone: "video", start: 21.0, end: 25.2 },
  { id: "v1-f", label: "C003_C001", tone: "video", start: 25.2, end: 29.4 },
  { id: "v1-g", label: "D001_C001", tone: "video", start: 0.8, end: 2.5 },
  { id: "v1-h", label: "D001_C002", tone: "video", start: 2.5, end: 5.0 },
  { id: "v1-i", label: "D001_C003", tone: "video", start: 5.0, end: 7.5 },
];

const AUDIO_CLIPS: ClipSpec[] = [
  { id: "a1-a", label: "music_master.wav", tone: "audio", start: 0.2, end: 18.0 },
  { id: "a1-b", label: "room_tone.wav", tone: "audio", start: 19.2, end: 26.4 },
  { id: "a1-c", label: "sfx_bang.wav", tone: "audio", start: 3.0, end: 3.4 },
  { id: "a1-d", label: "sfx_ring.wav", tone: "audio", start: 7.5, end: 8.0 },
  { id: "a1-e", label: "sfx_click.wav", tone: "audio", start: 12.5, end: 12.9 },
];

const TRACKS: TrackSpec[] = [
  { label: "V3", clips: NEST_CLIPS },
  { label: "V2", clips: GRAPHIC_CLIPS },
  { label: "V1", clips: VIDEO_CLIPS },
  { label: "A1", clips: AUDIO_CLIPS },
].map((track) => ({ label: track.label, ...layoutTrack(track.clips) }));

/** Znaczniki (cienkie linie) w sekundach osi czasu. */
const MARKERS = [3.8, 5.0, 7.5, 8.6, 12.5, 15.2, 18.0, 21.0, 25.2];

/** Kolory.tracking (ikony targetowania ścieżek / małe kafelki maskujące). */
const TRACK_TARGETS = [
  { track: "V1", start: 1.0, color: "rgba(148,170,214,0.4)" },
  { track: "V1", start: 4.0, color: "rgba(148,170,214,0.4)" },
  { track: "V1", start: 9.0, color: "rgba(148,170,214,0.4)" },
  { track: "V2", start: 2.0, color: "rgba(167,139,250,0.4)" },
  { track: "V2", start: 6.0, color: "rgba(167,139,250,0.4)" },
  { track: "V2", start: 14.0, color: "rgba(167,139,250,0.4)" },
  { track: "V3", start: 3.5, color: "rgba(129,140,248,0.4)" },
  { track: "V3", start: 10.0, color: "rgba(129,140,248,0.4)" },
  { track: "V3", start: 17.0, color: "rgba(129,140,248,0.4)" },
  { track: "A1", start: 0.5, color: "rgba(196,181,253,0.4)" },
  { track: "A1", start: 6.0, color: "rgba(196,181,253,0.4)" },
  { track: "A1", start: 13.0, color: "rgba(196,181,253,0.4)" },
];

/** Projekt — panel po lewej; kolory kropek odpowiadają kategoriom klipów. */
const PROJECT_ITEMS = [
  { label: "A001_C012", swatch: "bg-[#9aa8c6]" },
  { label: "A001_C013", swatch: "bg-[#9aa8c6]" },
  { label: "NEST_INTRO", swatch: "bg-[#8792de]" },
  { label: "TITLE_01.mogrt", swatch: "bg-[#a692e0]" },
  { label: "LOGO.mogrt", swatch: "bg-[#a692e0]" },
  { label: "music_master.wav", swatch: "bg-[#beb6e8]" },
];

/** Deterministyczne słupki waveformu (stałe — bez losowości przy hydracji). */
const WAVE_BARS = Array.from({ length: 40 }, (_, index) =>
  Math.round(24 + 64 * Math.abs(Math.sin(index * 1.31) * Math.cos(index * 0.47))),
);

/** Kolory kategorii: chłodny błękit (wideo), indygo (nest), fiolet (mogrt). */
const TONE_CLASSES: Record<Exclude<Tone, "audio">, string> = {
  video:
    "border-[rgba(150,166,198,0.38)] bg-[rgba(150,166,198,0.16)] text-[#d0d9eb]",
  nest: "border-[rgba(132,142,226,0.42)] bg-[rgba(104,114,200,0.2)] text-[#d0d5ff]",
  graphic:
    "border-[rgba(166,146,228,0.44)] bg-[rgba(132,108,210,0.2)] text-[#e0d7ff]",
};

const STATIC_FULL = "00:00:14:12";
const STATIC_SHORT = "00:14 / 00:30";
const STATIC_ACTIVE = "SEKWENCJA_01";

function popDelay(seconds: number) {
  return Math.round((seconds / TIMELINE_SECONDS) * LOOP_MS);
}

function timecode(frames: number) {
  const frame = frames % FPS;
  const totalSeconds = Math.floor(frames / FPS);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frame)}`;
}

function TimelineClip({ clip, row, rows }: { clip: PositionedClip; row: number; rows: number }) {
  const tone = clip.tone;
  const left = (clip.start / TIMELINE_SECONDS) * 100;
  const width = ((clip.end - clip.start) / TIMELINE_SECONDS) * 100;

  return (
    <div
      data-at={popDelay(clip.start)}
      className="absolute z-[1]"
      style={{ left: `${left}%`, width: `${width}%`, top: `${(row / rows) * 100}%`, height: `${100 / rows}%` }}
    >
      {tone === "audio" ? (
        <div className="editor-tile flex h-full items-center gap-px overflow-hidden rounded-[4px] border border-line-soft bg-ink px-1.5">
          {WAVE_BARS.map((height, index) => (
            <span
              key={index}
              className="min-w-0 flex-1 bg-[rgba(190,182,238,0.52)]"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      ) : (
        <div
          className={`editor-tile flex h-full items-center overflow-hidden rounded-[4px] border px-1 ${TONE_CLASSES[tone]}`}
        >
          <span className="editor-clip-label truncate font-mono text-[10px] leading-none">
            {clip.label}
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Animowany, dekoracyjny workspace w stylu Premiere Pro.
 *
 * Statyczny HTML (no-JS, prefers-reduced-motion) pokazuje pełną oś czasu
 * z czasem 00:00:14:12. Gdy ruch jest dozwolony, efekt uruchamia pętlę:
 * głowica przechodzi od 00:00 do 00:30, a klipy, nesty, mogrty i znaczniki
 * wyskakują w rytm jej pozycji (atrybuty `data-on` ustawiane bez renderów
 * Reacta). Czas w podglądzie i na dole liczy się razem z głowicą.
 */
export function HeroEditor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const laneRef = useRef<HTMLDivElement>(null);
  const playheadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const lane = laneRef.current;
    const playhead = playheadRef.current;
    if (!root || !lane || !playhead) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const popEvents = Array.from(
      root.querySelectorAll<HTMLElement>("[data-at]"),
    ).map((el) => ({ el, at: Number(el.dataset.at ?? "0") }));
    const fullTimecodes = Array.from(
      root.querySelectorAll<HTMLElement>("[data-tc-full]"),
    );
    const shortTimecodes = Array.from(
      root.querySelectorAll<HTMLElement>("[data-tc-short]"),
    );
    const activeClipEl = root.querySelector<HTMLElement>("[data-active-clip]");

    let laneWidth = lane.getBoundingClientRect().width;
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) laneWidth = entry.contentRect.width;
    });
    resizeObserver.observe(lane);

    let visible = true;
    const visibilityObserver = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
    });
    visibilityObserver.observe(root);

    let raf = 0;
    let started = 0;
    let lastFull = "";
    let lastShort = "";
    let lastActive = "";
    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      if (!visible || laneWidth <= 0) return;

      const elapsed = (now - started) % LOOP_MS;
      const progress = elapsed / LOOP_MS;
      const timeSeconds = progress * TIMELINE_SECONDS;
      const frames = Math.min(
        Math.floor(timeSeconds * FPS),
        TIMELINE_SECONDS * FPS,
      );

      playhead.style.transform = `translate3d(${(progress * laneWidth).toFixed(2)}px, 0, 0)`;

      for (const event of popEvents) {
        const on = elapsed >= event.at ? "true" : "false";
        if (event.el.dataset.on !== on) event.el.dataset.on = on;
      }

      const full = timecode(frames);
      if (full !== lastFull) {
        lastFull = full;
        for (const el of fullTimecodes) el.textContent = full;
      }

      const short = `00:${String(Math.floor(timeSeconds)).padStart(2, "0")} / 00:${TIMELINE_SECONDS}`;
      if (short !== lastShort) {
        lastShort = short;
        for (const el of shortTimecodes) el.textContent = short;
      }

      if (activeClipEl) {
        const active =
          VIDEO_CLIPS.find(
            (clip) => timeSeconds >= clip.start && timeSeconds < clip.end,
          )?.label ?? STATIC_ACTIVE;
        if (active !== lastActive) {
          lastActive = active;
          activeClipEl.textContent = active;
        }
      }
    };

    const stopMotion = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      delete root.dataset.anim;
      playhead.style.removeProperty("transform");
      for (const event of popEvents) delete event.el.dataset.on;
      for (const el of fullTimecodes) el.textContent = STATIC_FULL;
      for (const el of shortTimecodes) el.textContent = STATIC_SHORT;
      if (activeClipEl) activeClipEl.textContent = STATIC_ACTIVE;
    };

    const startMotion = () => {
      if (raf || motionQuery.matches) return;
      root.dataset.anim = "true";
      started = performance.now();
      raf = requestAnimationFrame(render);
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) stopMotion();
      else startMotion();
    };
    motionQuery.addEventListener("change", onMotionChange);
    startMotion();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
      delete root.dataset.anim;
      playhead.style.removeProperty("transform");
      for (const event of popEvents) delete event.el.dataset.on;
    };
  }, []);

  return (
    <figure className="relative">
      <div
        ref={rootRef}
        aria-hidden="true"
        className="editor-window relative overflow-hidden rounded-[14px] border border-line bg-ink-2"
      >
        {/* Pasek projektu + obszary robocze */}
        <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2.5 sm:px-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid size-[22px] shrink-0 place-items-center rounded-[4px] border border-[rgba(167,139,250,0.32)] bg-[rgba(139,92,246,0.16)] font-mono text-[10px] font-medium leading-none text-lavender">
              Pr
            </span>
            <span className="truncate font-mono text-[11px] text-paper">
              FRAMES_BY_FOTEK.prproj
            </span>
          </div>

          <div className="editor-tabs shrink-0 font-mono text-[10px] leading-none">
            {["Import", "Edit", "Color", "Effects", "Graphics"].map((tab) => (
              <span
                key={tab}
                className={
                  tab === "Edit"
                    ? "rounded-[3px] bg-surface px-1.5 py-1 text-paper"
                    : "px-1.5 py-1 text-dim"
                }
              >
                {tab}
              </span>
            ))}
          </div>

          <span className="shrink-0 font-mono text-[11px] text-dim tabular-nums">
            4K · 25 fps
          </span>
        </div>

        <div className="p-3 sm:p-4">
          <div className="flex gap-3">
            {/* Panel Project (szersze okno) */}
            <aside className="editor-project w-[126px] shrink-0 flex-col border-r border-line pr-3">
              <p className="flex items-center justify-between font-mono text-[10px] leading-none text-muted">
                Project
                <span className="text-dim">07</span>
              </p>
              <ul className="mt-2 space-y-0.5 font-mono text-[10px] leading-none">
                <li className="-mx-1.5 flex items-center gap-1.5 rounded-[3px] bg-surface px-1.5 py-1.5 text-paper">
                  <span className="size-1.5 shrink-0 rounded-[1px] bg-violet-light" />
                  <span className="truncate">SEKWENCJA_01</span>
                </li>
                {PROJECT_ITEMS.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-1.5 py-1 pl-1 text-muted"
                  >
                    <span
                      className={`size-[5px] shrink-0 rounded-[1px] ${item.swatch}`}
                    />
                    <span className="truncate">{item.label}</span>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Program monitor */}
            <div className="min-w-0 flex-1">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-ink ring-1 ring-line-soft">
                <div className="absolute inset-y-0 left-1/3 w-px bg-white/[.05]" />
                <div className="absolute inset-y-0 left-2/3 w-px bg-white/[.05]" />
                <div className="absolute inset-x-0 top-1/3 h-px bg-white/[.04]" />
                <div className="absolute inset-x-0 top-2/3 h-px bg-white/[.04]" />

                <span className="absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-white/25" />
                <span className="absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-white/25" />
                <span className="absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-white/25" />
                <span className="absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-white/25" />

                <div className="absolute inset-x-7 top-3 flex items-center justify-between gap-3 font-mono text-[10px] leading-none">
                  <span className="flex min-w-0 items-center gap-1.5 text-dim">
                    <span className="shrink-0">Program</span>
                    <span className="shrink-0 text-line-strong">/</span>
                    <span
                      data-active-clip
                      className="truncate text-muted"
                    >
                      {STATIC_ACTIVE}
                    </span>
                  </span>
                  <span
                    data-tc-full
                    className="shrink-0 text-dim tabular-nums"
                  >
                    {STATIC_FULL}
                  </span>
                </div>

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
                    <p className="font-mono text-[10px] text-muted">
                      YOUR VISION.
                    </p>
                    <p className="mt-1 text-lg font-medium tracking-[-.03em] text-paper sm:text-xl">
                      MY EDIT<span className="text-violet-light">.</span>
                    </p>
                  </div>
                  <span
                    data-tc-short
                    className="font-mono text-[10px] text-dim tabular-nums"
                  >
                    {STATIC_SHORT}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Oś czasu */}
        <div className="border-t border-line px-3 pb-3 pt-2.5 sm:px-4 sm:pb-4 sm:pt-3">
          <div className="flex gap-2">
            <div className="flex w-5 shrink-0 flex-col font-mono text-[10px] leading-none text-dim tabular-nums">
              <span className="h-5" />
              <div className="mt-1 space-y-1">
                {TRACKS.map((track) => (
                  <span
                    key={track.label}
                    className="flex items-center"
                    style={{ height: `${track.rows * 22}px` }}
                  >
                    {track.label}
                  </span>
                ))}
              </div>
            </div>

            <div ref={laneRef} className="relative min-w-0 flex-1">
              <div className="editor-ruler flex h-5 items-start justify-between font-mono text-[10px] leading-none text-dim tabular-nums">
                <span>00:00</span>
                <span className="hidden sm:inline">00:05</span>
                <span>00:10</span>
                <span className="hidden sm:inline">00:15</span>
                <span>00:20</span>
                <span className="hidden sm:inline">00:25</span>
                <span>00:30</span>
              </div>

              <div className="mt-1 space-y-1">
                {TRACKS.map((track) => (
                  <div
                    key={track.label}
                    className={`editor-track relative${track.rows > 1 ? " editor-track--stacked" : ""}`}
                    style={{ height: `${track.rows * 22}px` }}
                  >
                    {track.clips.map((clip) => (
                      <TimelineClip key={clip.id} clip={clip} row={clip.row} rows={track.rows} />
                    ))}
                    {/* Track target / mask icons */}
                    {TRACK_TARGETS.filter((t) => t.track === track.label).map((t) => (
                      <div
                        key={t.start}
                        data-at={popDelay(t.start)}
                        className="pointer-events-none absolute inset-y-0 left-0 z-0 w-px track-target"
                        style={{
                          left: `${(t.start / TIMELINE_SECONDS) * 100}%`,
                          borderLeft: `2px solid ${t.color}`,
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>

              {MARKERS.map((seconds) => (
                <div
                  key={seconds}
                  data-at={popDelay(seconds)}
                  data-kind="line"
                  className="pointer-events-none absolute inset-y-0 z-0 w-px"
                  style={{
                    left: `${(seconds / TIMELINE_SECONDS) * 100}%`,
                  }}
                >
                  <span className="absolute inset-y-0 left-0 w-px bg-[rgba(226,170,238,0.32)]" />
                  <span className="absolute left-1/2 top-[15px] size-[6px] -translate-x-1/2 rotate-45 rounded-[1px] bg-[#e2aaee]" />
                </div>
              ))}

              <div
                ref={playheadRef}
                className="editor-playhead pointer-events-none absolute inset-y-0 z-30 w-px"
              >
                <span className="absolute inset-y-0 left-0 w-px bg-violet-light" />
                <span className="absolute -left-[4px] top-0 h-[11px] w-[9px] rounded-[2px] bg-violet-light" />
              </div>
            </div>
          </div>
        </div>

        {/* Pasek transportu */}
        <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-2.5">
          <span className="flex items-center gap-2 font-mono text-[11px] text-muted">
            <TransportIcon className="h-3 w-3 text-paper" />
            <span data-tc-full className="tabular-nums">
              {STATIC_FULL}
            </span>
          </span>
          <span className="font-mono text-[11px] text-dim">1920 × 1080</span>
        </div>
      </div>

      <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-[11px] text-dim">
        <span>Premiere Pro — układ roboczy</span>
        <span className="tabular-nums">01 / 01</span>
      </figcaption>
    </figure>
  );
}
