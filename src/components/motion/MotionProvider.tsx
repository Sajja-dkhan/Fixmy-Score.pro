"use client";

import { useEffect, ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

interface MotionProviderProps {
  children: ReactNode;
}

export function MotionProvider({ children }: MotionProviderProps) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (prefersReduced || !isFinePointer) return;

    let rafId = 0;
    let lenisInstance: { raf: (time: number) => void; destroy: () => void } | null = null;
    let initialized = false;
    let cancelled = false;

    const initLenis = () => {
      if (initialized || cancelled) return;
      initialized = true;
      window.removeEventListener("wheel", initLenis);

      import("lenis").then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({
          duration: 1.05,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          touchMultiplier: 1,
        });
        lenisInstance = lenis;

        const raf = (time: number) => {
          lenis.raf(time);
          rafId = window.requestAnimationFrame(raf);
        };
        rafId = window.requestAnimationFrame(raf);
      });
    };

    window.addEventListener("wheel", initLenis, { passive: true, once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("wheel", initLenis);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (lenisInstance) lenisInstance.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
