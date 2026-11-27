"use client";

import { ReactNode } from "react";
import { m, useReducedMotion } from "motion/react";
import { MOTION_DURATION, MOTION_EASE, MOTION_VIEWPORT } from "./tokens";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "up" | "left" | "right" | "none";
  distance?: number;
  immediate?: boolean;
}

export function Reveal({
  children,
  className,
  delay = 0,
  duration = MOTION_DURATION.base,
  direction = "up",
  distance = 18,
  immediate = false,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const offset =
    direction === "up"
      ? { y: distance, x: 0 }
      : direction === "left"
        ? { x: -distance, y: 0 }
        : direction === "right"
          ? { x: distance, y: 0 }
          : { x: 0, y: 0 };

  if (immediate) {
    return (
      <m.div
        initial={{ opacity: 0, ...offset }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration, delay, ease: MOTION_EASE }}
        className={className}
      >
        {children}
      </m.div>
    );
  }

  return (
    <m.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{ duration, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}
