"use client";

import { useRouter } from "next/navigation";
import { whoIWorkWith } from "../lib/content";
import { revealDelay } from "../lib/utils";
import { Button, Surface } from "@heroui/react";
import { ArrowUpRightIcon } from "./icons";
import { SectionHeading } from "./section-heading";

export function WhoIWorkWith() {
  const router = useRouter();
  return (
    <section id="dla-kogo" className="section section-soft">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              index="04"
              label="Dla kogo"
              title={
                <>
                  Dla tych, którzy chcą się{" "}
                  <span className="text-gradient">wyróżnić</span>.
                </>
              }
              description="Tworzę dla firm, twórców i marek, którym zależy na spójnym, dopracowanym obrazie — nie na kolejnym materiale, który zniknie w feedzie."
            />

            <div
              className="mt-8"
              data-reveal="fade"
              style={revealDelay(200)}
            >
              <Button variant="ghost" onPress={() => router.push("#kontakt")}>
                Sprawdźmy, czy to Ty
                <ArrowUpRightIcon className="size-4" />
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {whoIWorkWith.map((item, index) => (
              <Surface key={item.title} variant="default"
                className="group relative flex min-h-[15rem] flex-col justify-between overflow-hidden p-6"
                data-reveal
                style={revealDelay(index * 80)}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-6 right-3 font-mono text-[7rem] leading-none text-white/[.025] transition-colors duration-500 group-hover:text-white/[.05]"
                >
                  0{index + 1}
                </span>

                <div className="relative flex items-start justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-[.18em] text-faint">
                    0{index + 1}
                  </span>
                  <ArrowUpRightIcon className="h-4 w-4 text-faint transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
                </div>

                <div className="relative mt-10">
                  <h3 className="text-xl font-medium leading-tight tracking-[-.03em] text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </Surface>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
