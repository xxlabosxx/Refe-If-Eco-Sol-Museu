"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Copy,
  ExternalLink,
  Library,
  Scale,
  X,
} from "lucide-react";
import { useReferenceDrawer } from "@/context/ReferenceDrawerContext";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import type { ReferenceType } from "@/types/ecosol";

const FILTER_TYPES: Array<"Todas" | ReferenceType> = [
  "Todas",
  "Livro",
  "Legislação",
  "Resolução Internacional",
  "Documento Institucional",
];

export function ReferenceDrawer() {
  const {
    isOpen,
    contextLabel,
    focusedReferenceId,
    activeReferences,
    allReferences,
    openReferences,
    closeReferences,
  } = useReferenceDrawer();

  const prefersReducedMotion = useReducedMotionPreference();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [selectedType, setSelectedType] =
    useState<"Todas" | ReferenceType>("Todas");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showFullCatalog, setShowFullCatalog] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedType("Todas");
    setShowFullCatalog(activeReferences.length === allReferences.length);
  }, [isOpen, activeReferences.length, allReferences.length]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeReferences();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeReferences]);

  const baseList = showFullCatalog ? allReferences : activeReferences;

  const displayedReferences = useMemo(() => {
    if (selectedType === "Todas") return baseList;
    return baseList.filter((item) => item.tipo === selectedType);
  }, [baseList, selectedType]);

  const handleCopyAbnt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-end md:items-stretch"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reference-drawer-title"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={closeReferences}
            className="fixed inset-0 bg-[#121715]/60 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.aside
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { x: "100%", opacity: 0.9 }
            }
            animate={{ x: 0, opacity: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { x: "100%", opacity: 0.9 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex max-h-[90vh] w-full flex-col border-t border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] shadow-2xl md:max-h-screen md:max-w-[540px] md:border-t-0 md:border-l"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-5 py-4 md:px-7 md:py-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--color-accent)]">
                  Ficha Catalográfica & Rigor Científico
                </p>
                <h2
                  id="reference-drawer-title"
                  className="mt-1 font-serif text-xl font-medium leading-tight text-[var(--color-ink)] md:text-2xl"
                >
                  {showFullCatalog
                    ? "Catálogo Completo de Fontes e Marcos Legais"
                    : contextLabel}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeReferences}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                aria-label="Fechar painel de referências acadêmicas"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="border-b border-[var(--color-border)] px-5 py-3 md:px-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                  {displayedReferences.length}{" "}
                  {displayedReferences.length === 1
                    ? "referência exibida"
                    : "referências exibidas"}
                </span>

                {!showFullCatalog && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowFullCatalog(true);
                      openReferences({
                        contextLabel:
                          "Catálogo Geral de Fontes e Marcos Legais",
                      });
                    }}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--color-forest)] underline underline-offset-4 hover:text-[var(--color-accent)]"
                  >
                    <Library className="h-3.5 w-3.5" aria-hidden="true" />
                    Ver catálogo completo ({allReferences.length})
                  </button>
                )}
              </div>

              {showFullCatalog && (
                <div
                  className="mt-3 flex flex-wrap gap-1.5"
                  role="tablist"
                  aria-label="Filtrar fontes por tipo documental"
                >
                  {FILTER_TYPES.map((typeOption) => {
                    const active = selectedType === typeOption;
                    return (
                      <button
                        key={typeOption}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedType(typeOption)}
                        className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                          active
                            ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-surface)]"
                            : "border-[var(--color-border-strong)] bg-[var(--color-surface-card)] text-[var(--color-ink-muted)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
                        }`}
                      >
                        {typeOption}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 md:px-7">
              <ul className="space-y-5">
                {displayedReferences.map((ref) => {
                  const isFocused = focusedReferenceId === ref.id;
                  const isCopied = copiedId === ref.id;

                  return (
                    <li
                      key={ref.id}
                      className={`rounded-sm border p-4 transition-colors md:p-5 ${
                        isFocused
                          ? "border-[var(--color-accent)] bg-[var(--color-surface-card)]"
                          : "border-[var(--color-border)] bg-[var(--color-surface-card)]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-widest text-[var(--color-accent)]">
                          <Scale className="h-3 w-3" aria-hidden="true" />
                          {ref.codigoCatalogo} · {ref.tipo}
                        </span>
                        <span className="font-mono text-xs text-[var(--color-ink-muted)]">
                          {ref.ano}
                        </span>
                      </div>

                      <h3 className="mt-2 font-serif text-lg font-medium leading-snug text-[var(--color-ink)]">
                        {ref.titulo}
                      </h3>

                      <p className="mt-1 font-mono text-xs text-[var(--color-ink-muted)]">
                        {ref.autor} — {ref.fonteEditorialOuOficial}
                        {ref.local ? ` (${ref.local})` : ""}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink)]">
                        {ref.sinteseVerificada}
                      </p>

                      {ref.notaDeRigor && (
                        <p className="mt-3 border-l-2 border-[var(--color-forest)] pl-3 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                          <strong className="font-semibold text-[var(--color-forest)]">
                            Nota de rigor documental:
                          </strong>{" "}
                          {ref.notaDeRigor}
                        </p>
                      )}

                      <div className="mt-4 rounded-sm border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-3">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink-muted)]">
                          Referência ABNT
                        </p>
                        <p className="mt-1 font-mono text-[12px] leading-relaxed text-[var(--color-ink)]">
                          {ref.citacaoABNT}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyAbnt(ref.id, ref.citacaoABNT)
                            }
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                          >
                            {isCopied ? (
                              <>
                                <Check
                                  className="h-3.5 w-3.5 text-[var(--color-forest)]"
                                  aria-hidden="true"
                                />
                                <span>Citação copiada</span>
                              </>
                            ) : (
                              <>
                                <Copy
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Copiar ABNT</span>
                              </>
                            )}
                          </button>

                          {ref.urlOficial && (
                            <a
                              href={ref.urlOficial}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-9 items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--color-forest)] underline underline-offset-4 hover:text-[var(--color-accent)]"
                            >
                              <span>Fonte oficial</span>
                              <ExternalLink
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
