"use client";

import { BookMarked } from "lucide-react";
import { useReferenceDrawer } from "@/context/ReferenceDrawerContext";

export function MuseumFooter() {
  const { openReferences, allReferences } = useReferenceDrawer();

  return (
    <footer className="border-t border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] py-12 text-[var(--color-ink)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
              Colofão Científico &amp; Editorial
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-[var(--color-ink)]">
              Dia Nacional da Economia Solidária (15 de Dezembro) &amp; Rede
              IF-EcoSol
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)]">
              Base de exposição digital e scrollytelling acadêmico concebida
              para divulgação científica via QR Code e consulta por docentes,
              pesquisadores e estudantes da Rede Federal de Educação
              Profissional, Científica e Tecnológica. Todas as referências
              teóricas e normativas estão catalogadas sem estatísticas ou citações
              literais inventadas.
            </p>
          </div>

          <div className="rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] p-5 md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
              Integridade Documental
            </p>
            <p className="mt-2 text-sm text-[var(--color-ink)]">
              Consulte ou copie em padrão ABNT todas as{" "}
              <strong>{allReferences.length} fontes verificadas</strong>{" "}
              (livros, legislação federal, resolução da ONU e registros
              institucionais).
            </p>
            <button
              type="button"
              onClick={(event) =>
                openReferences({
                  contextLabel: "Catálogo Geral de Fontes e Marcos Legais",
                  triggerElement: event.currentTarget,
                })
              }
              className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-sm bg-[var(--color-ink)] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[var(--color-surface)] transition-colors hover:bg-[var(--color-accent)]"
            >
              <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Abrir Catálogo Bibliográfico</span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6 font-mono text-[11px] text-[var(--color-ink-muted)]">
          <span>Lei nº 13.928/2019 · Lei nº 15.068/2024 · Rede IF-EcoSol</span>
          <span>Acessibilidade WCAG AA · Suporte a prefers-reduced-motion</span>
        </div>
      </div>
    </footer>
  );
}
