"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";
import { CloseIcon, PauseIcon, PlayIcon } from "./icons";

type Scene = {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  background: string;
  art: "bars" | "rings" | "frame" | "type" | "speed" | "grid";
  timecode: string;
};

const scenes: Scene[] = [
  {
    id: "rytm",
    title: "RYTM",
    subtitle: "Reels / Shorts",
    accent: "#a78bfa",
    background:
      "radial-gradient(110% 100% at 20% 10%, #2a1d5e 0%, #0c0a1a 55%, #07070a 100%)",
    art: "bars",
    timecode: "00:00:03:12",
  },
  {
    id: "produkt",
    title: "PRODUKT",
    subtitle: "Reklama",
    accent: "#f59e0b",
    background:
      "radial-gradient(100% 100% at 75% 15%, #5a3410 0%, #1b1008 55%, #08070a 100%)",
    art: "rings",
    timecode: "00:00:08:04",
  },
  {
    id: "historia",
    title: "HISTORIA",
    subtitle: "Dokument",
    accent: "#94a3b8",
    background:
      "radial-gradient(100% 100% at 30% 18%, #2b2f36 0%, #111318 55%, #08080a 100%)",
    art: "frame",
    timecode: "00:00:14:21",
  },
  {
    id: "typografia",
    title: "TYPOGRAFIA",
    subtitle: "Motion design",
    accent: "#c4b5fd",
    background:
      "linear-gradient(135deg, #1c1038 0%, #0c0814 55%, #07070a 100%)",
    art: "type",
    timecode: "00:00:19:09",
  },
  {
    id: "energia",
    title: "ENERGIA",
    subtitle: "Sport",
    accent: "#fb7185",
    background:
      "radial-gradient(110% 110% at 82% 8%, #5b1626 0%, #1d0a11 55%, #08070a 100%)",
    art: "speed",
    timecode: "00:00:24:16",
  },
  {
    id: "marka",
    title: "MARKA",
    subtitle: "Social media",
    accent: "#f0abfc",
    background:
      "radial-gradient(110% 110% at 18% 16%, #451a4a 0%, #1a0b1e 55%, #08070a 100%)",
    art: "grid",
    timecode: "00:00:29:02",
  },
];

const SCENE_DURATION = 2800;

function SceneArt({ scene }: { scene: Scene }) {
  return (
    <div
      className="absolute inset-0"
      style={{ background: scene.background }}
      aria-hidden="true"
    >
      <div className="grid-lines absolute inset-0 opacity-50" />

      {scene.art === "bars" ? (
        <div className="absolute inset-x-6 bottom-0 flex h-[42%] items-end gap-1.5 opacity-70">
          {[36, 62, 48, 84, 55, 92, 42, 74, 50, 88, 40, 68].map(
            (height, index) => (
              <span
                key={`${height}-${index}`}
                className="flex-1 bg-white/10"
                style={{
                  height: `${height}%`,
                  background:
                    index % 4 === 0
                      ? `linear-gradient(to top, ${scene.accent}66, transparent)`
                      : undefined,
                }}
              />
            ),
          )}
        </div>
      ) : null}

      {scene.art === "rings" ? (
        <>
          <div
            className="absolute left-1/2 top-1/2 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full border"
            style={{ borderColor: `${scene.accent}55` }}
          />
          <div
            className="absolute left-1/2 top-1/2 h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full border"
            style={{ borderColor: `${scene.accent}88` }}
          />
          <div
            className="absolute left-1/2 top-1/2 h-[18%] w-[18%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
            style={{ background: scene.accent, opacity: 0.4 }}
          />
        </>
      ) : null}

      {scene.art === "frame" ? (
        <>
          <div className="absolute inset-6 border border-white/10" />
          <div className="absolute left-1/2 top-1/2 h-[42%] w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
          <div className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
        </>
      ) : null}

      {scene.art === "type" ? (
        <span
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-medium leading-none tracking-[-.08em] text-transparent"
          style={{
            fontSize: "clamp(7rem, 22vw, 15rem)",
            WebkitTextStroke: `1px ${scene.accent}99`,
          }}
        >
          Aa
        </span>
      ) : null}

      {scene.art === "speed" ? (
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `repeating-linear-gradient(115deg, transparent 0 22px, ${scene.accent}66 22px 24px, transparent 24px 50px)`,
          }}
        />
      ) : null}

      {scene.art === "grid" ? (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.06) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />
      ) : null}

      <div className="noise absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25" />
      <div className="scanline" />
    </div>
  );
}

export function Showreel({
  className,
  label = "Showreel 2026",
  iconOnly = false,
}: {
  className?: string;
  label?: string;
  iconOnly?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [scene, setScene] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openDialog = () => {
    setScene(0);
    setPlaying(true);
    setOpen(true);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.documentElement.classList.add("overflow-hidden");
  };

  const closeDialog = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    else setOpen(false);
  };

  const onDialogClose = () => {
    setOpen(false);
    setPlaying(false);
    document.documentElement.classList.remove("overflow-hidden");
  };

  // Autoplay scen.
  useEffect(() => {
    if (!open || !playing) return;
    const timer = window.setInterval(() => {
      setScene((previous) => (previous + 1) % scenes.length);
    }, SCENE_DURATION);
    return () => window.clearInterval(timer);
  }, [open, playing]);

  // Sterowanie klawiaturą: spacja, strzałki.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        event.preventDefault();
        setPlaying((previous) => !previous);
      }
      if (event.key === "ArrowRight") {
        setScene((previous) => (previous + 1) % scenes.length);
      }
      if (event.key === "ArrowLeft") {
        setScene(
          (previous) => (previous - 1 + scenes.length) % scenes.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Klik w tło zamyka dialog.
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };

    dialog.addEventListener("click", handleBackdropClick);
    return () => dialog.removeEventListener("click", handleBackdropClick);
  }, [open]);

  useEffect(() => {
    return () => document.documentElement.classList.remove("overflow-hidden");
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-haspopup="dialog"
        aria-label={iconOnly ? "Odtwórz showreel 2026" : undefined}
        className={cn(
          iconOnly
            ? "group flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-white/50 hover:bg-black/60"
            : "btn btn-ghost group",
          className,
        )}
      >
        {iconOnly ? (
          <PlayIcon className="ml-0.5 h-4 w-4" />
        ) : (
          <>
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current/30">
              <PlayIcon className="ml-0.5 h-2.5 w-2.5" />
            </span>
            {label}
          </>
        )}
      </button>

      <dialog
        ref={dialogRef}
        className="modal"
        aria-labelledby="showreel-title"
        onClose={onDialogClose}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-line font-mono text-[9px] text-fg">
              F/F
            </span>
            <div>
              <h2
                id="showreel-title"
                className="text-[12px] font-medium tracking-[.08em] text-fg"
              >
                SHOWREEL / 2026
              </h2>
              <p className="font-mono text-[9px] uppercase tracking-[.2em] text-faint">
                Koncepcja motion
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Zamknij showreel"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((previous) => !previous)}
          aria-label={playing ? "Pauza showreelu" : "Odtwórz showreel"}
          className="group relative block aspect-video w-full overflow-hidden bg-bg text-left"
        >
          {scenes.map((item, index) => (
            <div
              key={item.id}
              className="reel-scene absolute inset-0 transition-opacity duration-700"
              data-active={index === scene ? "true" : "false"}
              aria-hidden={index !== scene}
            >
              <SceneArt scene={item} />
              <div
                key={`${item.id}-${index === scene ? "active" : "idle"}`}
                className="absolute inset-x-0 bottom-0 p-5 sm:p-8"
              >
                <p className="eyebrow text-white/60">
                  {item.subtitle} / {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="reel-title mt-2 text-[clamp(2.5rem,8vw,5.5rem)] font-medium leading-[.9] tracking-[-.05em] text-white">
                  {item.title}
                </h3>
                <div
                  className="reel-line mt-4 h-px w-24"
                  style={{ background: item.accent }}
                />
              </div>
              <span className="absolute right-5 top-5 font-mono text-[9px] uppercase tracking-[.2em] text-white/50 sm:right-8 sm:top-8">
                {item.timecode}
              </span>
            </div>
          ))}

          <div
            className={cn(
              "absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-300",
              playing ? "opacity-0 group-hover:opacity-100" : "opacity-100",
            )}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
              {playing ? (
                <PauseIcon className="h-5 w-5" />
              ) : (
                <PlayIcon className="ml-1 h-6 w-6" />
              )}
            </span>
          </div>
        </button>

        <div className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPlaying((previous) => !previous)}
              aria-label={playing ? "Pauza" : "Odtwórz"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-accent hover:text-accent"
            >
              {playing ? (
                <PauseIcon className="h-3.5 w-3.5" />
              ) : (
                <PlayIcon className="ml-0.5 h-3.5 w-3.5" />
              )}
            </button>
            <span className="font-mono text-[10px] tracking-[.16em] text-muted">
              {String(scene + 1).padStart(2, "0")} /{" "}
              {String(scenes.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex flex-1 items-center gap-1.5 sm:mx-8">
            {scenes.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setScene(index)}
                aria-label={`Scena ${index + 1}: ${item.title}`}
                className="group relative h-4 flex-1"
              >
                <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 overflow-hidden rounded-full bg-white/15">
                  {index < scene ? (
                    <span className="block h-full w-full bg-accent" />
                  ) : index === scene ? (
                    <span
                      key={scene}
                      className="block h-full bg-accent"
                      style={{
                        animation: `progress-bar ${SCENE_DURATION}ms linear forwards`,
                        animationPlayState: playing ? "running" : "paused",
                      }}
                    />
                  ) : null}
                </span>
              </button>
            ))}
          </div>

          <span className="hidden font-mono text-[9px] uppercase tracking-[.2em] text-faint sm:block">
            SPACJA / ← →
          </span>
        </div>
      </dialog>
    </>
  );
}
