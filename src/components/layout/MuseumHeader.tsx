"use client";

import { useEffect, useRef, useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookMarked, Compass } from "lucide-react";
import { useReferenceDrawer } from "@/context/ReferenceDrawerContext";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { href: "#cronologia", id: "cronologia", label: "Cronologia" },
  { href: "#acervo", id: "acervo", label: "Acervo" },
  { href: "#paradigma-lei", id: "paradigma-lei", label: "Paradigma & Lei" },
  { href: "#rede-if-ecosol", id: "rede-if-ecosol", label: "Rede IF-EcoSol" },
];

export function MuseumHeader() {
  const { openReferences, allReferences } = useReferenceDrawer();
  const { scrollToTarget } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotionPreference();
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    if (prefersReducedMotion || !progressBarRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(progressBarRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.15,
        },
      });
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.05, 0.2, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)]/92 backdrop-blur-md">
      <div
        ref={progressBarRef}
        className="h-[2.5px] w-full origin-left scale-x-0 bg-[var(--color-era-accent,var(--color-accent))] transition-colors duration-500 will-change-transform"
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
        <a
          href="#portico"
          onClick={(event) => {
            event.preventDefault();
            setActiveSection("");
            scrollToTarget("#portico");
          }}
          className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] text-[var(--color-accent)] transition-transform duration-300 group-hover:rotate-45 group-hover:border-[var(--color-accent)]">
            <Compass className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
              15 Dez · Museu Digital
            </span>
            <span className="block font-serif text-base font-semibold tracking-tight text-[var(--color-ink)]">
              Economia Solidária &amp; IF-EcoSol
            </span>
          </div>
        </a>

        <LayoutGroup id="desktop-header-nav">
          <nav
            aria-label="Navegação curatorial"
            className="hidden items-center gap-2 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    setActiveSection(item.id);
                    scrollToTarget(item.href);
                  }}
                  className={`relative rounded-sm px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] ${
                    isActive
                      ? "font-semibold text-[var(--color-ink)]"
                      : "text-[var(--color-ink-muted)] hover:text-[var(--color-accent)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="header-active-pill"
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.28,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-0 rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>
        </LayoutGroup>

        <button
          type="button"
          onClick={(event) =>
            openReferences({
              contextLabel: "Catálogo Geral de Fontes e Marcos Legais",
              triggerElement: event.currentTarget,
            })
          }
          className="inline-flex min-h-10 items-center gap-2 rounded-sm border border-[var(--color-ink)] bg-[var(--color-ink)] px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--color-surface)] transition-all hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        >
          <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Fontes &amp; Rigor</span>
          <span className="sm:hidden">Fontes</span>
          <span className="rounded-xs bg-white/15 px-1.5 py-0.5 text-[10px]">
            {allReferences.length}
          </span>
        </button>
      </div>

      <nav
        aria-label="Navegação rápida móvel"
        className="flex items-center gap-1.5 overflow-x-auto border-t border-[var(--color-border)] px-4 py-2 md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => {
                event.preventDefault();
                setActiveSection(item.id);
                scrollToTarget(item.href);
              }}
              className={`shrink-0 rounded-sm px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                isActive
                  ? "bg-[var(--color-ink)] font-medium text-[var(--color-surface)]"
                  : "text-[var(--color-ink-muted)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-ink)]"
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
