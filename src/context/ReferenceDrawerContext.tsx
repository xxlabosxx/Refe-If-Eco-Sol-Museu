"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  ACADEMIC_REFERENCES,
  ACADEMIC_REFERENCES_LIST,
} from "@/data/references";
import type { AcademicReference } from "@/types/ecosol";

interface DrawerOpenOptions {
  referenceIds?: string[];
  focusedReferenceId?: string;
  contextLabel?: string;
  triggerElement?: HTMLElement | null;
}

interface ReferenceDrawerContextValue {
  isOpen: boolean;
  contextLabel: string;
  focusedReferenceId: string | null;
  activeReferences: AcademicReference[];
  allReferences: AcademicReference[];
  openReferences: (options?: DrawerOpenOptions) => void;
  closeReferences: () => void;
  setFocusedReferenceId: (id: string | null) => void;
}

const ReferenceDrawerContext =
  createContext<ReferenceDrawerContextValue | null>(null);

export function ReferenceDrawerProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [referenceIds, setReferenceIds] = useState<string[] | null>(null);
  const [focusedReferenceId, setFocusedReferenceId] = useState<string | null>(
    null,
  );
  const [contextLabel, setContextLabel] = useState(
    "Catálogo Geral de Fontes e Marcos Legais",
  );
  const [lastTriggerElement, setLastTriggerElement] =
    useState<HTMLElement | null>(null);

  const openReferences = useCallback((options?: DrawerOpenOptions) => {
    if (options?.triggerElement) {
      setLastTriggerElement(options.triggerElement);
    } else if (
      typeof document !== "undefined" &&
      document.activeElement instanceof HTMLElement
    ) {
      setLastTriggerElement(document.activeElement);
    }

    if (options?.referenceIds && options.referenceIds.length > 0) {
      setReferenceIds(options.referenceIds);
      setFocusedReferenceId(
        options.focusedReferenceId ?? options.referenceIds[0],
      );
    } else {
      setReferenceIds(null);
      setFocusedReferenceId(options?.focusedReferenceId ?? null);
    }

    setContextLabel(
      options?.contextLabel ?? "Catálogo Geral de Fontes e Marcos Legais",
    );
    setIsOpen(true);
  }, []);

  const closeReferences = useCallback(() => {
    setIsOpen(false);
    if (lastTriggerElement && typeof lastTriggerElement.focus === "function") {
      requestAnimationFrame(() => {
        lastTriggerElement.focus();
      });
    }
  }, [lastTriggerElement]);

  const activeReferences = useMemo(() => {
    if (!referenceIds || referenceIds.length === 0) {
      return ACADEMIC_REFERENCES_LIST;
    }

    const mapped = referenceIds
      .map((id) => ACADEMIC_REFERENCES[id])
      .filter((ref): ref is AcademicReference => Boolean(ref));

    return mapped.length > 0 ? mapped : ACADEMIC_REFERENCES_LIST;
  }, [referenceIds]);

  const value = useMemo<ReferenceDrawerContextValue>(
    () => ({
      isOpen,
      contextLabel,
      focusedReferenceId,
      activeReferences,
      allReferences: ACADEMIC_REFERENCES_LIST,
      openReferences,
      closeReferences,
      setFocusedReferenceId,
    }),
    [
      isOpen,
      contextLabel,
      focusedReferenceId,
      activeReferences,
      openReferences,
      closeReferences,
    ],
  );

  return (
    <ReferenceDrawerContext.Provider value={value}>
      {children}
    </ReferenceDrawerContext.Provider>
  );
}

export function useReferenceDrawer(): ReferenceDrawerContextValue {
  const ctx = useContext(ReferenceDrawerContext);
  if (!ctx) {
    throw new Error(
      "useReferenceDrawer deve ser utilizado dentro de ReferenceDrawerProvider.",
    );
  }
  return ctx;
}
