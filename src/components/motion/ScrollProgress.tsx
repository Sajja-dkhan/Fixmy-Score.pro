"use client";

import { m, useScroll, useSpring, useReducedMotion } from "motion/react";

export function ScrollProgress() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) {
    return null;
  }

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "left" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] bg-orange"
    />
  );
}
