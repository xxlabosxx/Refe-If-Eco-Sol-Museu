"use client";

import { BookOpen } from "lucide-react";
import { ACADEMIC_REFERENCES } from "@/data/references";
import { useReferenceDrawer } from "@/context/ReferenceDrawerContext";

interface CitationBadgeProps {
  referenceId: string;
  contextLabel?: string;
  compact?: boolean;
}

export function CitationBadge({
  referenceId,
  contextLabel,
  compact = false,
}: CitationBadgeProps) {
  const { openReferences } = useReferenceDrawer();
  const refData = ACADEMIC_REFERENCES[referenceId];

  if (!refData) return null;

  const shortAuthor = refData.autor.split(",")[0].split("—")[0].trim();

  return (
    <button
      type="button"
      onClick={(event) =>
        openReferences({
          referenceIds: [referenceId],
          focusedReferenceId: referenceId,
          contextLabel:
            contextLabel ?? `Inspeção de Fonte · ${refData.codigoCatalogo}`,
          triggerElement: event.currentTarget,
        })
      }
      className="inline-flex min-h-9 items-center gap-1.5 rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
      aria-label={`Abrir referência acadêmica: ${refData.autor} (${refData.ano}) — ${refData.titulo}`}
    >
      <BookOpen className="h-3 w-3 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
      <span>
        {compact
          ? `${refData.codigoCatalogo} · ${shortAuthor}, ${refData.ano}`
          : `${shortAuthor}, ${refData.ano} · ${refData.codigoCatalogo}`}
      </span>
    </button>
  );
}

export function CitationGroup({
  referenceIds,
  contextLabel,
}: {
  referenceIds: string[];
  contextLabel?: string;
}) {
  const { openReferences } = useReferenceDrawer();

  if (referenceIds.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {referenceIds.map((id) => (
        <CitationBadge
          key={id}
          referenceId={id}
          contextLabel={contextLabel}
        />
      ))}
      {referenceIds.length > 1 && (
        <button
          type="button"
          onClick={(event) =>
            openReferences({
              referenceIds,
              contextLabel: contextLabel ?? "Fontes Vinculadas ao Registro",
              triggerElement: event.currentTarget,
            })
          }
          className="inline-flex min-h-9 items-center rounded-sm px-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-muted)] underline decoration-[var(--color-border-strong)] underline-offset-4 transition-colors hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        >
          Ver conjunto ({referenceIds.length})
        </button>
      )}
    </div>
  );
}
