"use client";

import { useRef } from "react";
import { m, useScroll, useTransform, useReducedMotion } from "motion/react";
import { MOTION_DURATION, MOTION_EASE, MOTION_VIEWPORT } from "./tokens";

interface DrawLineProps {
  orientation?: "horizontal" | "vertical";
  scrollLinked?: boolean;
  className?: string;
  delay?: number;
}

export function DrawLine({
  orientation = "horizontal",
  scrollLinked = false,
  className = "",
  delay = 0,
}: DrawLineProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 55%"],
  });

  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  if (prefersReduced) {
    return (
      <div
        aria-hidden="true"
        className={`${orientation === "horizontal" ? "h-1 w-16" : "w-0.5 h-full"} bg-orange ${className}`}
      />
    );
  }

  if (scrollLinked) {
    return (
      <div ref={containerRef} aria-hidden="true" className={`relative ${className}`}>
        <m.div
          style={
            orientation === "horizontal"
              ? { scaleX: progress, transformOrigin: "left center" }
              : { scaleY: progress, transformOrigin: "top center" }
          }
          className="h-full w-full bg-orange"
        />
      </div>
    );
  }

  return (
    <m.div
      aria-hidden="true"
      initial={orientation === "horizontal" ? { scaleX: 0 } : { scaleY: 0 }}
      whileInView={orientation === "horizontal" ? { scaleX: 1 } : { scaleY: 1 }}
      viewport={MOTION_VIEWPORT}
      transition={{ duration: MOTION_DURATION.slow, delay, ease: MOTION_EASE }}
      style={{
        transformOrigin: orientation === "horizontal" ? "left center" : "top center",
      }}
      className={`${orientation === "horizontal" ? "h-1 w-16" : "w-0.5 h-full"} bg-orange ${className}`}
    />
  );
}
