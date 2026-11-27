"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { MOTION_SPRING } from "./tokens";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  }

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.6, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: 12 }}
          whileHover={prefersReduced ? undefined : { y: -3 }}
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          transition={MOTION_SPRING.snappy}
          className="fixed bottom-6 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-orange/40 bg-navy text-orange shadow-lg transition-colors hover:bg-orange hover:text-navy sm:right-8"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </m.button>
      )}
    </AnimatePresence>
  );
}
