"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowUpRight, BookOpen, Layers, X } from "lucide-react";
import { ACERVO_CATEGORIES, ACERVO_ITEMS } from "@/data/acervo";
import { CitationGroup } from "@/components/ui/CitationBadge";
import { useReferenceDrawer } from "@/context/ReferenceDrawerContext";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import type { AcervoCategory, AcervoItem } from "@/types/ecosol";

export function AcervoMuseum() {
  const [selectedCategory, setSelectedCategory] = useState<
    "Todas" | AcervoCategory
  >("Todas");
  const [selectedItem, setSelectedItem] = useState<AcervoItem | null>(null);
  const { openReferences } = useReferenceDrawer();
  const prefersReducedMotion = useReducedMotionPreference();
  const modalCloseRef = useRef<HTMLButtonElement | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "Todas") return ACERVO_ITEMS;
    return ACERVO_ITEMS.filter((item) => item.categoria === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (!selectedItem) return;
    modalCloseRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedItem(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedItem]);

  return (
    <section
      id="acervo"
      aria-labelledby="acervo-heading"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-forest)]">
              Sala II · Museu de Conceitos e Práticas
            </p>
            <h2
              id="acervo-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-tight text-[var(--color-ink)] sm:text-4xl lg:text-5xl"
            >
              Acervo Epistemológico da Economia Solidária
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
              Categorias analíticas de Paul Singer, José Luis Coraggio,
              Euclides André Mance e Renato Dagnino articuladas às práticas
              territoriais e ao novo marco jurídico brasileiro.
            </p>
          </div>

          <LayoutGroup id="acervo-filter-tabs">
            <div
              role="tablist"
              aria-label="Filtrar peças do acervo por eixo"
              className="flex flex-wrap gap-2"
            >
              {(["Todas", ...ACERVO_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative min-h-10 rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors ${
                      active
                        ? "border-[var(--color-ink)] text-[var(--color-surface)]"
                        : "border-[var(--color-border-strong)] bg-[var(--color-surface-card)] text-[var(--color-ink-muted)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="acervo-active-tab"
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.25,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute inset-0 rounded-sm bg-[var(--color-ink)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <motion.div
          layout={!prefersReducedMotion}
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const shortNum = item.numeroAcervo.replace("PEÇA ", "");
              return (
                <motion.article
                  key={item.id}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 18, scale: 0.97 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.95 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.28,
                    delay: prefersReducedMotion ? 0 : idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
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
                  className="museum-spotlight group flex flex-col justify-between rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-ink)] hover:shadow-md"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 bottom-16 select-none font-serif text-7xl font-semibold text-[var(--color-ink)]/[0.045] transition-transform duration-300 group-hover:-translate-y-2 group-hover:text-[var(--color-accent)]/[0.09]"
                  >
                    {shortNum}
                  </span>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--color-accent)]">
                        {item.numeroAcervo}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                        {item.categoria}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)]">
                      {item.titulo}
                    </h3>

                    <p className="mt-1 font-mono text-xs text-[var(--color-forest)]">
                      {item.autorOuOrigem}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {item.sinteseCuratorial}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 space-y-4 border-t border-[var(--color-border)] pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--color-ink-muted)]">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.conceitoChave}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="group/btn inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-[var(--color-ink)] bg-[var(--color-surface)] px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--color-ink)] transition-colors hover:bg-[var(--color-ink)] hover:text-[var(--color-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                      >
                        <span>Aprofundar Peça</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={(event) =>
                          openReferences({
                            referenceIds: item.referenceIds,
                            contextLabel: `Fonte Científica · ${item.titulo}`,
                            triggerElement: event.currentTarget,
                          })
                        }
                        className="inline-flex min-h-10 items-center gap-1.5 font-mono text-[11px] text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-ink)]"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Fonte ({item.referenceIds.length})</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal de Aprofundamento da Peça */}
      <AnimatePresence>
        {selectedItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="acervo-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-[#121715]/65 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 18, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.97 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-6 text-[var(--color-ink)] shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--color-accent)]">
                    {selectedItem.numeroAcervo} · {selectedItem.categoria}
                  </span>
                  <h3
                    id="acervo-modal-title"
                    className="mt-1 font-serif text-2xl font-medium sm:text-3xl"
                  >
                    {selectedItem.titulo}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--color-forest)]">
                    {selectedItem.autorOuOrigem} — {selectedItem.conceitoChave}
                  </p>
                </div>

                <button
                  ref={modalCloseRef}
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  aria-label="Fechar ficha de aprofundamento"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-5 text-sm leading-relaxed sm:text-base">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
                    Síntese Conceitual Referenciada
                  </h4>
                  <p className="mt-1.5 text-[var(--color-ink)]">
                    {selectedItem.aprofundamentoTeorico}
                  </p>
                </div>

                <div className="rounded-sm border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-forest)]">
                    Implicação Territorial &amp; Práxis
                  </h4>
                  <p className="mt-1.5 text-sm text-[var(--color-ink)]">
                    {selectedItem.implicacaoTerritorial}
                  </p>
                </div>

                <div className="border-l-2 border-[var(--color-accent)] pl-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-accent)]">
                    Agenda de Pesquisa (Mestrado &amp; Doutorado)
                  </h4>
                  <p className="mt-1.5 text-sm text-[var(--color-ink-muted)]">
                    {selectedItem.desafiosDePesquisa}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--color-border)] pt-5">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
                  Inspecionar Referências Científicas e Jurídicas
                </p>
                <CitationGroup
                  referenceIds={selectedItem.referenceIds}
                  contextLabel={`Bibliografia · ${selectedItem.titulo}`}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
