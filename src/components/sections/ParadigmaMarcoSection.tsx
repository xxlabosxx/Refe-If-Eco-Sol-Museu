"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeftRight,
  CheckCircle2,
  Pause,
  Play,
  RefreshCw,
  Scale,
  XCircle,
} from "lucide-react";
import {
  LEI_PAUL_SINGER_PILLARS,
  PARADIGM_AXES,
  SOLIDARITY_CIRCUIT_STAGES,
} from "@/data/paradigmaLei";
import { CitationBadge, CitationGroup } from "@/components/ui/CitationBadge";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

export function ParadigmaMarcoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const legalCardsRef = useRef<Array<HTMLElement | null>>([]);
  const prefersReducedMotion = useReducedMotionPreference();

  const [activeAxisIndex, setActiveAxisIndex] = useState(0);
  const [showAllAxes, setShowAllAxes] = useState(false);
  const [activeCircuitIndex, setActiveCircuitIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  const activeAxis = PARADIGM_AXES[activeAxisIndex] ?? PARADIGM_AXES[0];
  const activeStage =
    SOLIDARITY_CIRCUIT_STAGES[activeCircuitIndex] ??
    SOLIDARITY_CIRCUIT_STAGES[0];

  useEffect(() => {
    if (prefersReducedMotion || !autoCycle) return;

    const timer = window.setInterval(() => {
      setActiveCircuitIndex(
        (prev) => (prev + 1) % SOLIDARITY_CIRCUIT_STAGES.length,
      );
    }, 4600);

    return () => window.clearInterval(timer);
  }, [autoCycle, prefersReducedMotion]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = legalCardsRef.current.filter(Boolean);
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cards[0],
              start: "top 85%",
            },
          },
        );
      }
    }, sectionEl);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleSpotlightMove = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spot-x",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--spot-y",
      `${event.clientY - rect.top}px`,
    );
  };

  const circuitCoords = [
    { x: 190, y: 44 },
    { x: 334, y: 160 },
    { x: 190, y: 276 },
    { x: 46, y: 160 },
  ];

  return (
    <section
      id="paradigma-lei"
      ref={sectionRef}
      aria-labelledby="paradigma-heading"
      className="relative overflow-hidden border-b border-white/10 bg-[#121715] py-16 text-[#F4F0E6] sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,_rgba(224,122,95,0.12),_transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-32 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,_rgba(82,163,125,0.10),_transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E07A5F]">
              Sala III · Paradigma Econômico &amp; Marco Legal Contemporâneo
            </p>
            <h2
              id="paradigma-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#F4F0E6] sm:text-4xl lg:text-5xl"
            >
              A Outra Economia em Movimento &amp; a Lei Paul Singer
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#C7C2B6] sm:text-lg">
              Contraste estrutural entre a empresa heterogestionária e o
              empreendimento solidário, o circuito sistêmico de colaboração
              (Mance) e a inflexão jurídica da Lei nº 15.068/2024.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAllAxes((prev) => !prev)}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-sm border border-white/20 bg-[#19211E] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F4F0E6] transition-colors hover:border-[#E07A5F] hover:text-[#E07A5F] lg:self-auto"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {showAllAxes
                ? "Modo Interativo por Dimensão"
                : "Expandir Todas as 5 Dimensões"}
            </span>
          </button>
        </div>

        <div className="mt-10">
          {!showAllAxes ? (
            <div className="rounded-sm border border-white/15 bg-[#171F1B] p-5 sm:p-7">
              <LayoutGroup id="paradigm-tabs">
                <div
                  role="tablist"
                  aria-label="Dimensões estruturais comparadas"
                  className="flex gap-2 overflow-x-auto pb-2"
                >
                  {PARADIGM_AXES.map((axis, idx) => {
                    const isSelected = idx === activeAxisIndex;
                    return (
                      <button
                        key={axis.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveAxisIndex(idx)}
                        className={`relative min-h-10 shrink-0 rounded-sm px-3.5 py-2 font-mono text-xs transition-colors ${
                          isSelected
                            ? "text-[#121715]"
                            : "border border-white/12 bg-[#121715]/60 text-[#C7C2B6] hover:border-white/30 hover:text-white"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="paradigm-active-pill"
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.28,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute inset-0 rounded-sm bg-[#E07A5F]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10 font-medium">
                          0{idx + 1} · {axis.dimensao}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeAxis.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 14 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -10 }
                  }
                  transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
                  className="mt-6"
                >
                  <div className="border-b border-white/10 pb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E07A5F]">
                      {activeAxis.codigo}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-medium text-[#F4F0E6] sm:text-3xl">
                      {activeAxis.perguntaNorteadora}
                    </h3>
                  </div>

                  <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <div className="rounded-sm border border-white/12 bg-[#121715] p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#A8A298]">
                          <XCircle
                            className="h-3.5 w-3.5 text-[#C96A50]"
                            aria-hidden="true"
                          />
                          Paradigma Convencional
                        </span>
                        <span className="rounded-xs border border-white/15 px-2 py-0.5 font-mono text-[10px] text-[#B8B2A6]">
                          {activeAxis.modeloHeterogestionario.marcador}
                        </span>
                      </div>
                      <h4 className="mt-3 font-serif text-xl font-medium text-[#E2DDD2]">
                        {activeAxis.modeloHeterogestionario.titulo}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#B2ACA0] sm:text-base">
                        {activeAxis.modeloHeterogestionario.descricao}
                      </p>
                    </div>

                    <div className="rounded-sm border border-[#69B38D]/45 bg-[#16271F] p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8CD4AF]">
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[#8CD4AF]"
                            aria-hidden="true"
                          />
                          Economia Solidária
                        </span>
                        <span className="rounded-xs bg-[#8CD4AF]/15 px-2 py-0.5 font-mono text-[10px] font-medium text-[#A9E5C5]">
                          {activeAxis.modeloSolidario.marcador}
                        </span>
                      </div>
                      <h4 className="mt-3 font-serif text-xl font-medium text-[#F4F0E6]">
                        {activeAxis.modeloSolidario.titulo}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#DCE7E0] sm:text-base">
                        {activeAxis.modeloSolidario.descricao}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="font-mono text-[11px] text-[#9EA8A2]">
                      Fundamentação teórica desta dimensão:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeAxis.referenceIds.map((refId) => (
                        <CitationBadge
                          key={refId}
                          referenceId={refId}
                          contextLabel={`Paradigma Comparado · ${activeAxis.dimensao}`}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            <div className="grid gap-4">
              {PARADIGM_AXES.map((axis) => (
                <article
                  key={axis.id}
                  className="rounded-sm border border-white/15 bg-[#171F1B] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <h3 className="font-serif text-xl font-medium text-[#F4F0E6]">
                      <span className="mr-2 font-mono text-xs text-[#E07A5F]">
                        {axis.codigo}
                      </span>
                      {axis.dimensao}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {axis.referenceIds.map((refId) => (
                        <CitationBadge
                          key={refId}
                          referenceId={refId}
                          compact
                          contextLabel={`Paradigma · ${axis.dimensao}`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div className="rounded-sm border border-white/10 bg-[#121715] p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#B8B2A6]">
                        {axis.modeloHeterogestionario.titulo}
                      </p>
                      <p className="mt-1.5 text-sm text-[#B8B2A6]">
                        {axis.modeloHeterogestionario.descricao}
                      </p>
                    </div>
                    <div className="rounded-sm border border-[#69B38D]/40 bg-[#16271F] p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#8CD4AF]">
                        {axis.modeloSolidario.titulo}
                      </p>
                      <p className="mt-1.5 text-sm text-[#E6F0EA]">
                        {axis.modeloSolidario.descricao}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="mt-14 grid gap-8 rounded-sm border border-white/15 bg-[#161E1A] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8CD4AF]">
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Circuito Sistêmico de Mance
              </span>

              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setAutoCycle((prev) => !prev)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-sm border border-white/20 bg-[#121715] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#D8D3C7] hover:border-[#E07A5F]"
                  aria-label={
                    autoCycle
                      ? "Pausar rotação automática dos elos do circuito"
                      : "Retomar rotação automática dos elos do circuito"
                  }
                >
                  {autoCycle ? (
                    <>
                      <Pause className="h-3 w-3" aria-hidden="true" />
                      <span>Pausar giro</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3" aria-hidden="true" />
                      <span>Animar giro</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <svg
              viewBox="0 0 380 320"
              role="img"
              aria-label="Diagrama cíclico da realimentação entre Produção em Autogestão, Comércio Justo, Consumo Ético e Finanças Solidárias"
              className="mx-auto mt-4 h-auto w-full max-w-[360px]"
            >
              <ellipse
                cx="190"
                cy="160"
                rx="144"
                ry="116"
                fill="none"
                stroke="rgba(244, 240, 230, 0.14)"
                strokeWidth="2"
              />
              <ellipse
                cx="190"
                cy="160"
                rx="144"
                ry="116"
                fill="none"
                stroke="#E07A5F"
                strokeWidth="2.5"
                strokeDasharray="10 8"
                className="dash-flow-animated"
              />

              <circle
                cx="190"
                cy="160"
                r="46"
                fill="#121715"
                stroke="rgba(140, 212, 175, 0.35)"
                strokeWidth="1.5"
              />
              <text
                x="190"
                y="155"
                textAnchor="middle"
                fill="#8CD4AF"
                fontSize="9"
                fontFamily="var(--font-mono), monospace"
                letterSpacing="1.2"
              >
                EXCEDENTE
              </text>
              <text
                x="190"
                y="170"
                textAnchor="middle"
                fill="#F4F0E6"
                fontSize="10"
                fontWeight="600"
                fontFamily="var(--font-mono), monospace"
              >
                NO TERRITÓRIO
              </text>

              {SOLIDARITY_CIRCUIT_STAGES.map((stage, idx) => {
                const pos = circuitCoords[idx];
                const isSelected = idx === activeCircuitIndex;

                return (
                  <g
                    key={stage.id}
                    onClick={() => {
                      setActiveCircuitIndex(idx);
                      setAutoCycle(false);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setActiveCircuitIndex(idx);
                        setAutoCycle(false);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isSelected}
                    aria-label={`Inspecionar ${stage.ordem}: ${stage.titulo}`}
                    className="cursor-pointer focus:outline-none"
                  >
                    {isSelected && (
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r="30"
                        fill="none"
                        stroke="#E07A5F"
                        strokeWidth="1.5"
                        className="pulse-beacon"
                      />
                    )}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isSelected ? 28 : 23}
                      fill={isSelected ? "#E07A5F" : "#1D2823"}
                      stroke={isSelected ? "#F4F0E6" : "#8CD4AF"}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 4}
                      textAnchor="middle"
                      fill={isSelected ? "#121715" : "#F4F0E6"}
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono), monospace"
                    >
                      {stage.ordem}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap gap-2">
              {SOLIDARITY_CIRCUIT_STAGES.map((stage, idx) => {
                const active = idx === activeCircuitIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      setActiveCircuitIndex(idx);
                      setAutoCycle(false);
                    }}
                    className={`rounded-sm border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                      active
                        ? "border-[#E07A5F] bg-[#E07A5F] font-semibold text-[#121715]"
                        : "border-white/15 bg-[#121715] text-[#C7C2B6] hover:border-white/35"
                    }`}
                  >
                    {stage.ordem}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 14 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -10 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
                className="mt-5 rounded-sm border border-white/12 bg-[#121715] p-6"
              >
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-[#E07A5F]">
                  {activeStage.ordem} · Referencial: {activeStage.autorBase}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[#F4F0E6] sm:text-3xl">
                  {activeStage.titulo}
                </h3>
                <p className="mt-1 font-serif text-base italic text-[#9EA8A2]">
                  {activeStage.subtitulo}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#DDD8CC] sm:text-base">
                  {activeStage.descricao}
                </p>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <CitationGroup
                    referenceIds={activeStage.referenceIds}
                    contextLabel={`Circuito Solidário · ${activeStage.titulo}`}
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E07A5F]">
                <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                Anatomia Normativa · 23 de Dezembro de 2024
              </span>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[#F4F0E6] sm:text-3xl">
                Os Três Pilares da Lei nº 15.068/2024 (Lei Paul Singer)
              </h3>
            </div>
            <CitationBadge
              referenceId="brasil-lei-paul-singer-2024"
              contextLabel="Texto Legal · Lei nº 15.068/2024"
            />
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {LEI_PAUL_SINGER_PILLARS.map((pillar, idx) => (
              <article
                key={pillar.id}
                ref={(el) => {
                  legalCardsRef.current[idx] = el;
                }}
                onPointerMove={handleSpotlightMove}
                className="museum-spotlight-dark flex flex-col justify-between rounded-sm border border-white/15 bg-[#171F1B] p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-[#E07A5F]/60"
              >
                <div className="relative z-10">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8CD4AF]">
                    {pillar.dispositivo}
                  </span>
                  <h4 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#F4F0E6]">
                    {pillar.titulo}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#D0CBBF]">
                    {pillar.impactoEstrutural}
                  </p>
                  <div className="mt-4 border-l-2 border-[#E07A5F] pl-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#E07A5F]">
                      Efeito nos Territórios e IFs
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#B8B2A6]">
                      {pillar.desdobramentoPratico}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-6 border-t border-white/10 pt-4">
                  <CitationGroup
                    referenceIds={pillar.referenceIds}
                    contextLabel={`Lei Paul Singer · ${pillar.titulo}`}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

