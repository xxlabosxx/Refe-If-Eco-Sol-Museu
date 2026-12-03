"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import { useReferenceDrawer } from "@/context/ReferenceDrawerContext";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollToTarget: (target: string | HTMLElement) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTarget: () => {},
});

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotionPreference();
  const { isOpen: isDrawerOpen } = useReferenceDrawer();
  const lenisRef = useRef<Lenis | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      setIsReady(true);
      return;
    }

    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);
    setIsReady(true);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isReady || !lenisRef.current) return;
    if (isDrawerOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [isDrawerOpen, isReady]);

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      scrollToTarget: (target) => {
        if (prefersReducedMotion || !lenisRef.current) {
          if (typeof target === "string") {
            const el = document.querySelector(target);
            el?.scrollIntoView({ behavior: "auto", block: "start" });
          } else {
            target.scrollIntoView({ behavior: "auto", block: "start" });
          }
          return;
        }

        lenisRef.current.scrollTo(target, { offset: -72 });
      },
    }),
    [prefersReducedMotion],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
