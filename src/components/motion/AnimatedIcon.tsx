"use client";

import { ReactNode } from "react";
import { m, useReducedMotion } from "motion/react";
import { MOTION_SPRING, MOTION_VIEWPORT } from "./tokens";

interface AnimatedIconProps {
  children: ReactNode;
  className?: string;
  spinIn?: boolean;
  delay?: number;
}

export function AnimatedIcon({
  children,
  className = "",
  spinIn = false,
  delay = 0,
}: AnimatedIconProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial={{ opacity: 0, scale: 0.7, rotate: spinIn ? -90 : 0 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={MOTION_VIEWPORT}
      whileHover={{ scale: 1.08, rotate: -4 }}
      transition={{ ...MOTION_SPRING.snappy, delay }}
      className={className}
    >
      {children}
    </m.div>
  );
}
