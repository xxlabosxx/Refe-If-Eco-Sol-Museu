"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Network, Sparkles } from "lucide-react";
import {
  REDE_GRAPH_CONNECTIONS,
  REDE_GRAPH_NODES,
  REDE_IF_ECOSOL_PILLARS,
  TERRITORIAL_DIMENSIONS,
} from "@/data/redeEcosol";
import { CitationGroup } from "@/components/ui/CitationBadge";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

export function RedeIfEcosolSection() {
  const [selectedNodeId, setSelectedNodeId] = useState(
    REDE_GRAPH_NODES[0].id,
  );
  const prefersReducedMotion = useReducedMotionPreference();
  const sectionRef = useRef<HTMLElement | null>(null);
  const pillarRefs = useRef<Array<HTMLElement | null>>([]);

  const activeNode =
    REDE_GRAPH_NODES.find((node) => node.id === selectedNodeId) ??
    REDE_GRAPH_NODES[0];

  const nodeMap = new Map(REDE_GRAPH_NODES.map((n) => [n.id, n]));

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = pillarRefs.current.filter(Boolean);
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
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

  return (
    <section
      id="rede-if-ecosol"
      ref={sectionRef}
      aria-labelledby="rede-heading"
      className="bg-[var(--color-surface)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-forest)]">
            Sala IV · Rede IF-EcoSol &amp; História Atual (2022–Presente)
          </p>
          <h2
            id="rede-heading"
            className="mt-2 font-serif text-3xl font-medium tracking-tight text-[var(--color-ink)] sm:text-4xl lg:text-5xl"
          >
            Indissociabilidade Científica na Rede Federal EPCT
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
            Criada em 2022, a Rede IF-EcoSol articula Institutos Federais,
            incubadoras, pós-graduação (como o SICOOPES no IFPA — Campus
            Castanhal) e comunidades para produzir Tecnologias Sociais e
            autonomia territorial.
          </p>
        </div>

        {/* Grafo Interativo Vivo da Rede */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] p-4 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--color-ink)]">
                <Network
                  className="h-4 w-4 text-[var(--color-forest)]"
                  aria-hidden="true"
                />
                Topologia Viva de Colaboração Solidária
              </span>
              <span className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                Toque ou clique nos nós para explorar os fluxos
              </span>
            </div>

            {/* Seletor rápido em pílulas para acessibilidade e mobile */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {REDE_GRAPH_NODES.map((node) => {
                const selected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`rounded-sm border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      selected
                        ? "border-[var(--color-forest)] bg-[var(--color-forest)] font-semibold text-white"
                        : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
                    }`}
                  >
                    {node.sigla}
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <svg
                viewBox="0 0 520 350"
                role="img"
                aria-label="Diagrama interativo da Rede IF-EcoSol conectando Ensino, Pesquisa, Extensão, SICOOPES e Empreendimentos Solidários"
                className="h-auto w-full"
              >
                {REDE_GRAPH_CONNECTIONS.map((conn) => {
                  const fromNode = nodeMap.get(conn.from);
                  const toNode = nodeMap.get(conn.to);
                  if (!fromNode || !toNode) return null;

                  const isHighlighted =
                    conn.from === activeNode.id || conn.to === activeNode.id;
                  const midX = (fromNode.x + toNode.x) / 2;
                  const midY = (fromNode.y + toNode.y) / 2;

                  return (
                    <g key={`${conn.from}-${conn.to}`}>
                      <line
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke={
                          isHighlighted
                            ? "rgba(158, 59, 36, 0.25)"
                            : "rgba(22, 27, 24, 0.16)"
                        }
                        strokeWidth={isHighlighted ? 4 : 1.25}
                      />
                      {isHighlighted && (
                        <line
                          x1={fromNode.x}
                          y1={fromNode.y}
                          x2={toNode.x}
                          y2={toNode.y}
                          stroke="#9E3B24"
                          strokeWidth="2.2"
                          strokeDasharray="7 5"
                          className="dash-flow-animated"
                        />
                      )}
                      {isHighlighted && (
                        <g>
                          <rect
                            x={midX - 48}
                            y={midY - 9}
                            width="96"
                            height="16"
                            rx="2"
                            fill="#FAF8F4"
                            stroke="rgba(158, 59, 36, 0.35)"
                            strokeWidth="0.8"
                          />
                          <text
                            x={midX}
                            y={midY + 2}
                            textAnchor="middle"
                            fill="#9E3B24"
                            fontSize="7.5"
                            fontWeight="600"
                            fontFamily="var(--font-mono), monospace"
                          >
                            {conn.rotuloFluxo}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {REDE_GRAPH_NODES.map((node) => {
                  const isSelected = node.id === activeNode.id;
                  const fillByCat =
                    node.categoria === "nucleo"
                      ? "#1F513F"
                      : node.categoria === "evento"
                        ? "#9E3B24"
                        : node.categoria === "territorio"
                          ? "#7C4D25"
                          : "#234B61";

                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedNodeId(node.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSelectedNodeId(node.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-pressed={isSelected}
                      aria-label={`Selecionar nó ${node.titulo}`}
                      className="cursor-pointer focus:outline-none"
                    >
                      {isSelected && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="36"
                          fill="none"
                          stroke={fillByCat}
                          strokeWidth="1.5"
                          className="pulse-beacon"
                        />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isSelected ? 34 : 28}
                        fill={isSelected ? fillByCat : "#FAF8F4"}
                        stroke={fillByCat}
                        strokeWidth={isSelected ? 3 : 2}
                      />
                      <text
                        x={node.x}
                        y={node.y + 4}
                        textAnchor="middle"
                        fill={isSelected ? "#FAF8F4" : "#161B18"}
                        fontSize="10"
                        fontWeight="600"
                        fontFamily="var(--font-mono), monospace"
                      >
                        {node.sigla}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <aside className="flex flex-col justify-between rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] p-6 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--color-accent)]">
                    Nó em Inspeção · {activeNode.sigla}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[var(--color-ink)] sm:text-3xl">
                    {activeNode.titulo}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink)] sm:text-base">
                    {activeNode.descricao}
                  </p>

                  <div className="mt-5 rounded-sm border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-forest)]">
                      Fundamentação Teórica e Normativa
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {activeNode.baseTeorica}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                  <CitationGroup
                    referenceIds={activeNode.referenceIds}
                    contextLabel={`Rede IF-EcoSol · ${activeNode.titulo}`}
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>

        {/* 4 Pilares de Atuação */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {REDE_IF_ECOSOL_PILLARS.map((pillar, idx) => (
            <article
              key={pillar.id}
              ref={(el) => {
                pillarRefs.current[idx] = el;
              }}
              onPointerMove={handleSpotlightMove}
              className="museum-spotlight flex flex-col justify-between rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-ink)] hover:shadow-sm"
            >
              <div className="relative z-10">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-forest)]">
                  {pillar.codigo}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[var(--color-ink)]">
                  {pillar.titulo}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
                  {pillar.descricao}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[var(--color-border)] pt-4 text-sm text-[var(--color-ink)]">
                  {pillar.entregaveisAcademicos.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Sparkles
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-5 border-t border-[var(--color-border)] pt-4">
                <CitationGroup
                  referenceIds={pillar.referenceIds}
                  contextLabel={`Eixo · ${pillar.titulo}`}
                />
              </div>
            </article>
          ))}
        </div>

        {/* Frentes de Enraizamento Territorial (Pronto para Publicação) */}
        <div className="mt-12 rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] p-6 sm:p-8">
          <div className="flex flex-col gap-2 border-b border-[var(--color-border)] pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-forest)]">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Horizonte Institucional Contemporâneo
              </span>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[var(--color-ink)] sm:text-3xl">
                Frentes de Enraizamento Territorial nos Campi
              </h3>
            </div>
            <span className="font-mono text-xs text-[var(--color-ink-muted)]">
              Rede Federal EPCT · Sinaes · SICOOPES
            </span>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {TERRITORIAL_DIMENSIONS.map((dim) => (
              <article
                key={dim.id}
                onPointerMove={handleSpotlightMove}
                className="museum-spotlight flex flex-col justify-between rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] p-5 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="relative z-10">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
                    {dim.codigo} · {dim.frente}
                  </span>
                  <h4 className="mt-2 font-serif text-xl font-medium text-[var(--color-ink)]">
                    {dim.titulo}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {dim.descricao}
                  </p>
                </div>

                <div className="relative z-10 mt-5 border-t border-[var(--color-border)] pt-3.5">
                  <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-forest)]">
                    {dim.baseDocumental}
                  </p>
                  <CitationGroup
                    referenceIds={dim.referenceIds}
                    contextLabel={`Frente Territorial · ${dim.titulo}`}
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
