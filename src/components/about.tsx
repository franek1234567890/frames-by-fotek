import { stats, tools } from "../lib/content";
import { revealDelay } from "../lib/utils";
import { ArrowUpRightIcon } from "./icons";
import { Counter } from "./motion";
import { Marquee } from "./marquee";
import { SectionHeading } from "./section-heading";

function PortraitCard() {
  return (
    <div className="group relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-surface">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_100%_at_30%_10%,#241a45_0%,#0d0b16_55%,#07070a_100%)]"
      />
      <div className="grid-lines absolute inset-0 opacity-50" />
      <div className="noise absolute inset-0" />

      <div className="absolute inset-5 border border-white/10" />
      <div className="absolute inset-8 border border-white/5" />

      <div className="absolute left-5 top-5 font-mono text-[9px] uppercase tracking-[.2em] text-white/55">
        Franek / Editor
      </div>
      <div className="absolute right-5 top-5 font-mono text-[9px] uppercase tracking-[.2em] text-white/35">
        PL
      </div>

      <div className="absolute left-1/2 top-1/2 flex h-44 w-44 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <div className="orbit absolute inset-0 rounded-full border border-dashed border-accent/30" />
        <div className="absolute inset-6 rounded-full border border-white/10" />
        <span className="font-mono text-[5.5rem] font-medium leading-none tracking-[-.14em] text-white/90">
          FF
        </span>
      </div>

      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[.2em] text-white/45">
            Warszawa
          </p>
          <p className="mt-1 text-sm text-white/85">Montaż / Kolor / Motion</p>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[.2em] text-white/35">
          24 FPS
        </span>
      </div>

      <div
        aria-hidden="true"
        className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-strong/25 blur-3xl transition-transform duration-700 group-hover:scale-125"
      />
    </div>
  );
}

export function About() {
  return (
    <section id="o-mnie" className="section section-soft">
      <div className="container-page">
        <SectionHeading
          index="02"
          label="O mnie"
          title={
            <>
              Za każdym cięciem stoi{" "}
              <span className="text-gradient">decyzja</span>.
            </>
          }
          description="Nie składam przypadkowych kadrów. Szukam rytmu, emocji i detalu, który sprawia, że materiał zostaje w pamięci."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
          <div data-reveal="left">
            <div className="lg:sticky lg:top-28">
              <PortraitCard />
              <div className="mt-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[.18em] text-faint">
                <span>Portrait / 2026</span>
                <span>FF—01</span>
              </div>
            </div>
          </div>

          <div>
            <p
              className="text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium leading-[1.35] tracking-[-.03em] text-fg"
              data-reveal
            >
              Montaż to dla mnie nie tylko sklejanie klipów. To budowanie
              napięcia, prowadzenie wzroku i podejmowanie decyzji o tym, co
              zostawić, a co oddać ciszy.
            </p>

            <p
              className="mt-6 text-sm leading-relaxed text-muted sm:text-base"
              data-reveal
              style={revealDelay(80)}
            >
              Pracuję w Premiere Pro i After Effects, stale rozwijając warsztat
              z zakresu montażu, animacji i motion designu. Interesuje mnie
              kreatywna strona obrazu: dynamika cięć, kolor i detale, które
              zamieniają zwykły materiał w historię.
            </p>

            <p
              className="mt-4 text-sm leading-relaxed text-muted sm:text-base"
              data-reveal
              style={revealDelay(140)}
            >
              Współpracuję z firmami, twórcami i markami osobistymi. Każdy
              projekt zaczynam od zrozumienia celu — bo dopiero wtedy montaż
              ma kierunek.
            </p>

            <div
              className="mt-10 grid grid-cols-3 gap-4 border-y border-line py-6"
              data-reveal
              style={revealDelay(180)}
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-mono text-2xl tracking-[-.02em] text-fg">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-[10px] uppercase leading-relaxed tracking-[.12em] text-faint">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <div
                className="flex items-center justify-between gap-4"
                data-reveal="fade"
              >
                <p className="eyebrow">Narzędzia</p>
                <p className="font-mono text-[9px] uppercase tracking-[.18em] text-faint">
                  Workflow
                </p>
              </div>

              <div
                className="mt-4 overflow-hidden will-change-transform"
                data-reveal="fade"
                style={revealDelay(80)}
              >
                <div className="slide-in">
                  <Marquee duration={26} reverse>
                    {tools.map((tool) => (
                      <span key={tool} className="flex items-center gap-6">
                        <span className="font-mono text-[11px] uppercase tracking-[.18em] text-muted">
                          {tool}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rounded-full bg-accent"
                        />
                      </span>
                    ))}
                  </Marquee>
                </div>
              </div>

              <div className="mt-8" data-reveal style={revealDelay(140)}>
                <a href="#kontakt" className="btn btn-ghost group">
                  Porozmawiajmy o projekcie
                  <ArrowUpRightIcon className="btn-arrow h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
