"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TIMELINE_ERAS, TIMELINE_MILESTONES } from "@/data/timeline";
import { CitationGroup } from "@/components/ui/CitationBadge";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

export function ScrollyTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineFillRef = useRef<HTMLDivElement | null>(null);
  const milestoneRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotionPreference();

  const activeMilestone = TIMELINE_MILESTONES[activeIndex] ?? TIMELINE_MILESTONES[0];
  const activeEra = useMemo(
    () =>
      TIMELINE_ERAS.find((era) => era.id === activeMilestone.eraId) ??
      TIMELINE_ERAS[0],
    [activeMilestone.eraId],
  );

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.style.setProperty(
        "--color-era-accent",
        activeEra.corAcentoHex,
      );
    }
  }, [activeEra.corAcentoHex]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (lineFillRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 35%",
              end: "bottom 75%",
              scrub: 0.25,
            },
          },
        );
      }

      milestoneRefs.current.forEach((cardEl, index) => {
        if (!cardEl) return;

        gsap.fromTo(
          cardEl,
          { opacity: 0.35, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cardEl,
              start: "top 82%",
              end: "top 40%",
              toggleActions: "play none none reverse",
            },
          },
        );

        ScrollTrigger.create({
          trigger: cardEl,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      if (lineFillRef.current) {
        gsap.set(lineFillRef.current, { scaleY: 1 });
      }
      milestoneRefs.current.forEach((cardEl, index) => {
        if (!cardEl) return;
        gsap.set(cardEl, { opacity: 1, y: 0 });
        ScrollTrigger.create({
          trigger: cardEl,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="cronologia"
      ref={sectionRef}
      aria-labelledby="timeline-heading"
      className="relative border-b border-[var(--color-border)] bg-[var(--color-surface-elevated)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
            Sala I · Scrollytelling Cronológico
          </p>
          <h2
            id="timeline-heading"
            className="mt-2 font-serif text-3xl font-medium tracking-tight text-[var(--color-ink)] sm:text-4xl lg:text-5xl"
          >
            Do cooperativismo operário à Lei Paul Singer
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
            Role para percorrer os marcos históricos e normativos que
            estruturam a Economia Solidária no Brasil. Cada registro traz suas
            respectivas fontes jurídicas e bibliográficas inspecionáveis.
          </p>
        </div>

        {/* Barra de Era compacta no mobile */}
        <div
          aria-live="polite"
          className="sticky top-[96px] z-20 mt-8 rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-card)]/95 px-4 py-3 backdrop-blur-md lg:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <span
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: activeEra.corAcentoHex }}
              >
                {activeEra.codigo} · {activeEra.intervalo}
              </span>
              <p className="font-serif text-base font-medium text-[var(--color-ink)]">
                {activeMilestone.anoExibicao} — {activeMilestone.titulo}
              </p>
            </div>
            <span className="shrink-0 font-mono text-xs text-[var(--color-ink-muted)]">
              {activeMilestone.numeroCuratorial}/0{TIMELINE_MILESTONES.length}
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Painel Sticky Desktop */}
          <aside className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] p-7">
              <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
                <span
                  className="font-mono text-xs font-semibold uppercase tracking-[0.16em]"
                  style={{ color: activeEra.corAcentoHex }}
                >
                  {activeEra.codigo} · {activeEra.intervalo}
                </span>
                <span className="font-mono text-xs text-[var(--color-ink-muted)]">
                  Marco {activeMilestone.numeroCuratorial} de{" "}
                  {String(TIMELINE_MILESTONES.length).padStart(2, "0")}
                </span>
              </div>

              <p
                className="mt-6 font-serif text-5xl font-medium tracking-tight transition-colors duration-300"
                style={{ color: activeEra.corAcentoHex }}
              >
                {activeMilestone.anoExibicao}
              </p>

              <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-[var(--color-ink)]">
                {activeEra.titulo}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {activeEra.subtitulo}
              </p>

              <div className="mt-6 border-t border-[var(--color-border)] pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
                  Navegação por Eras
                </p>
                <ol className="mt-3 space-y-2">
                  {TIMELINE_ERAS.map((era) => {
                    const isCurrent = era.id === activeEra.id;
                    return (
                      <li
                        key={era.id}
                        className={`flex items-center justify-between rounded-sm border px-3 py-2 text-xs transition-colors ${
                          isCurrent
                            ? "border-[var(--color-ink)] bg-[var(--color-surface-elevated)] font-semibold text-[var(--color-ink)]"
                            : "border-transparent text-[var(--color-ink-muted)]"
                        }`}
                      >
                        <span>
                          {era.codigo}: {era.titulo}
                        </span>
                        <span className="font-mono text-[11px]">
                          {era.intervalo}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </aside>

          {/* Fio Narrativo & Marcos */}
          <div className="relative pl-7 sm:pl-10 lg:col-span-7">
            <div
              className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-[var(--color-border-strong)] sm:left-3.5"
              aria-hidden="true"
            >
              <div
                ref={lineFillRef}
                className="h-full w-full origin-top scale-y-0 will-change-transform"
                style={{ backgroundColor: activeEra.corAcentoHex }}
              />
            </div>

            <ol className="space-y-8 sm:space-y-12">
              {TIMELINE_MILESTONES.map((milestone, index) => {
                const era = TIMELINE_ERAS.find(
                  (item) => item.id === milestone.eraId,
                );
                const isActive = index === activeIndex;

                return (
                  <li
                    key={milestone.id}
                    ref={(el) => {
                      milestoneRefs.current[index] = el;
                    }}
                    className="relative will-change-transform"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-6 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 bg-[var(--color-surface-card)] transition-transform sm:-left-[33px] ${
                        isActive ? "scale-125" : "scale-100"
                      }`}
                      style={{
                        borderColor: isActive
                          ? (era?.corAcentoHex ?? "var(--color-accent)")
                          : "var(--color-border-strong)",
                      }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                          backgroundColor: isActive
                            ? (era?.corAcentoHex ?? "var(--color-accent)")
                            : "transparent",
                        }}
                      />
                    </span>

                    <article
                      className={`rounded-sm border p-5 transition-colors sm:p-7 ${
                        isActive
                          ? "border-[var(--color-ink)] bg-[var(--color-surface-card)]"
                          : "border-[var(--color-border)] bg-[var(--color-surface-card)]/85"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--color-ink-muted)]">
                          REGISTRO {milestone.numeroCuratorial} ·{" "}
                          {milestone.eixoTematico}
                        </span>
                        {milestone.marcadorEspecial && (
                          <span
                            className="rounded-sm px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white"
                            style={{
                              backgroundColor:
                                era?.corAcentoHex ?? "var(--color-accent)",
                            }}
                          >
                            {milestone.marcadorEspecial}
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span
                          className="font-serif text-2xl font-semibold sm:text-3xl"
                          style={{
                            color: era?.corAcentoHex ?? "var(--color-accent)",
                          }}
                        >
                          {milestone.anoExibicao}
                        </span>
                        {milestone.dataCompleta && (
                          <span className="font-mono text-xs text-[var(--color-ink-muted)]">
                            ({milestone.dataCompleta})
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[var(--color-ink)]">
                        {milestone.titulo}
                      </h3>
                      <p className="mt-1 font-serif text-base italic text-[var(--color-ink-muted)]">
                        {milestone.subtitulo}
                      </p>

                      <p className="mt-4 text-base leading-relaxed text-[var(--color-ink)]">
                        {milestone.resumoNarrativo}
                      </p>

                      <div className="mt-4 border-l-2 border-[var(--color-border-strong)] pl-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
                          Relevância Histórica e Científica
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                          {milestone.significadoCientifico}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-[var(--color-border)] pt-4">
                        <CitationGroup
                          referenceIds={milestone.referenceIds}
                          contextLabel={`Fontes · ${milestone.anoExibicao}: ${milestone.titulo}`}
                        />
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
