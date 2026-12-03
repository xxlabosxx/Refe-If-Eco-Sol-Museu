"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, BookOpenCheck, ShieldCheck } from "lucide-react";
import { CitationBadge } from "@/components/ui/CitationBadge";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { useReferenceDrawer } from "@/context/ReferenceDrawerContext";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

export function HeroExhibition() {
  const { scrollToTarget } = useSmoothScroll();
  const { openReferences } = useReferenceDrawer();
  const prefersReducedMotion = useReducedMotionPreference();

  const sectionRef = useRef<HTMLElement | null>(null);
  const watermarkRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const watermarkEl = watermarkRef.current;
    if (!sectionEl || !watermarkEl || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(watermarkEl, {
        yPercent: 32,
        ease: "none",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: "bottom top",
          scrub: 0.4,
        },
      });
    }, sectionEl);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const easeCurve = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="portico"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface)] pt-10 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Marca d'água monumental com parallax em GPU */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-2 select-none font-serif text-[6.5rem] leading-none font-semibold tracking-tighter text-[var(--color-ink)]/[0.045] sm:right-8 sm:text-[11rem] lg:text-[15rem] will-change-transform"
      >
        15·XII
      </div>

      {/* Rosácea Geométrica de Cooperação no fundo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -right-28 bottom-4 hidden h-[360px] w-[360px] opacity-25 lg:block"
      >
        <g className="orbit-slow">
          <circle
            cx="200"
            cy="200"
            r="175"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="0.75"
            strokeDasharray="6 6"
          />
          <circle
            cx="200"
            cy="200"
            r="128"
            fill="none"
            stroke="var(--color-forest)"
            strokeWidth="0.75"
          />
          <polygon
            points="200,32 345,116 345,284 200,368 55,284 55,116"
            fill="none"
            stroke="var(--color-ink)"
            strokeOpacity="0.35"
            strokeWidth="0.75"
          />
        </g>
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                ease: easeCurve,
              }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-accent)] bg-[var(--color-accent)]/8 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
                  aria-hidden="true"
                />
                Exposição Digital Permanente · 15 de Dezembro
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
                Acesso Curatorial Mobile &amp; Desktop
              </span>
            </motion.div>

            <h1
              id="hero-title"
              className="mt-6 font-serif text-4xl font-medium tracking-[-0.02em] text-[var(--color-ink)] sm:text-5xl lg:text-[3.85rem] lg:leading-[1.05]"
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={
                    prefersReducedMotion ? false : { y: "100%", opacity: 0 }
                  }
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.65,
                    delay: prefersReducedMotion ? 0 : 0.05,
                    ease: easeCurve,
                  }}
                >
                  Dia Nacional da{" "}
                  <span className="italic text-[var(--color-accent)]">
                    Economia Solidária
                  </span>
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={
                    prefersReducedMotion ? false : { y: "100%", opacity: 0 }
                  }
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.65,
                    delay: prefersReducedMotion ? 0 : 0.16,
                    ease: easeCurve,
                  }}
                >
                  &amp; a Rede IF-EcoSol
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.6,
                delay: prefersReducedMotion ? 0 : 0.28,
                ease: easeCurve,
              }}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-ink-muted)] sm:text-xl"
            >
              Percurso histórico, epistemológico e jurídico da economia
              autogestionária no Brasil: da resistência extrativista de Chico
              Mendes à consolidação da Rede Federal EPCT e à Lei nº 15.068/2024
              (Lei Paul Singer).
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.55,
                delay: prefersReducedMotion ? 0 : 0.38,
                ease: easeCurve,
              }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <CitationBadge
                referenceId="brasil-dia-ecosol-2019"
                contextLabel="Fundamentação Legal do 15 de Dezembro"
              />
              <CitationBadge
                referenceId="brasil-lei-paul-singer-2024"
                contextLabel="Marco Jurídico Contemporâneo"
              />
              <CitationBadge
                referenceId="rede-if-ecosol-2022"
                contextLabel="Origem Institucional da Rede IF-EcoSol"
              />
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.55,
                delay: prefersReducedMotion ? 0 : 0.46,
                ease: easeCurve,
              }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.button
                type="button"
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                onClick={() => scrollToTarget("#cronologia")}
                className="group inline-flex min-h-12 items-center gap-2.5 rounded-sm bg-[var(--color-ink)] px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-surface)] transition-all hover:-translate-y-0.5 hover:bg-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                <span>Iniciar Percurso Histórico</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1"
                  aria-hidden="true"
                />
              </motion.button>

              <motion.button
                type="button"
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                onClick={(event) =>
                  openReferences({
                    contextLabel: "Protocolo Bibliográfico e Marcos Legais",
                    triggerElement: event.currentTarget,
                  })
                }
                className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                <BookOpenCheck
                  className="h-4 w-4 text-[var(--color-forest)]"
                  aria-hidden="true"
                />
                <span>Inspecionar Fontes (ABNT)</span>
              </motion.button>
            </motion.div>
          </div>

          <motion.aside
            aria-label="Ficha técnica da exposição"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
              delay: prefersReducedMotion ? 0 : 0.25,
              ease: easeCurve,
            }}
            className="museum-spotlight rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] p-5 shadow-xs sm:p-6 lg:col-span-4"
            onPointerMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              event.currentTarget.style.setProperty(
                "--spot-x",
                `${event.clientX - rect.left}px`,
              );
              event.currentTarget.style.setProperty(
                "--spot-y",
                `${event.clientY - rect.top}px`,
              );
            }}
          >
            <div className="relative z-10 flex items-center justify-between border-b border-[var(--color-border)] pb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
                Ficha Curatorial · 04 Salas
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--color-forest)]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Fontes Auditadas
              </span>
            </div>

            <dl className="relative z-10 mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
                  Efeméride Nacional
                </dt>
                <dd className="mt-1 font-serif text-lg font-medium text-[var(--color-ink)]">
                  15 de dezembro — Lei nº 13.928/2019
                </dd>
                <dd className="text-xs leading-relaxed text-[var(--color-ink-muted)]">
                  Homenagem ao natalício de Chico Mendes (1944–1988).
                </dd>
              </div>

              <div className="border-t border-[var(--color-border)] pt-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
                  Inflexão Jurídica Recente
                </dt>
                <dd className="mt-1 font-serif text-lg font-medium text-[var(--color-ink)]">
                  Lei nº 15.068/2024 (Lei Paul Singer)
                </dd>
                <dd className="text-xs leading-relaxed text-[var(--color-ink-muted)]">
                  Institui a Política Nacional, o Sinaes e altera o Código
                  Civil.
                </dd>
              </div>

              <div className="border-t border-[var(--color-border)] pt-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
                  Articulação na Rede Federal
                </dt>
                <dd className="mt-1 font-serif text-lg font-medium text-[var(--color-ink)]">
                  Rede IF-EcoSol (2022–Atual)
                </dd>
                <dd className="text-xs leading-relaxed text-[var(--color-ink-muted)]">
                  Ensino, pesquisa, extensão e Tecnologia Social nos Institutos
                  Federais.
                </dd>
              </div>
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
