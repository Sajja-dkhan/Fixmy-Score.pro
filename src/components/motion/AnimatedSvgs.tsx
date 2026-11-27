"use client";

import { m, useReducedMotion } from "motion/react";
import { MOTION_EASE, MOTION_SPRING, MOTION_VIEWPORT } from "./tokens";

export function AnimatedCheckSvg({
  className = "h-5 w-5",
  delay = 0,
  immediate = false,
}: {
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M8.5 12.5l2.5 2.5 4.8-5.2" />
      </svg>
    );
  }

  const animProps = immediate
    ? { initial: "hidden", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport: MOTION_VIEWPORT };

  return (
    <m.svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...animProps}
    >
      <m.circle
        cx="12"
        cy="12"
        r="9"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: { duration: 0.45, delay, ease: MOTION_EASE },
          },
        }}
      />
      <m.path
        d="M8.5 12.5l2.5 2.5 4.8-5.2"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: { duration: 0.4, delay: delay + 0.18, ease: MOTION_EASE },
          },
        }}
      />
    </m.svg>
  );
}

export function AnimatedCrossSvg({
  className = "h-5 w-5",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9.5l5 5M14.5 9.5l-5 5" />
      </svg>
    );
  }

  return (
    <m.svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
    >
      <m.circle
        cx="12"
        cy="12"
        r="9"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: { duration: 0.45, delay, ease: MOTION_EASE },
          },
        }}
      />
      <m.path
        d="M9.5 9.5l5 5"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: { duration: 0.3, delay: delay + 0.18, ease: MOTION_EASE },
          },
        }}
      />
      <m.path
        d="M14.5 9.5l-5 5"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: { duration: 0.3, delay: delay + 0.28, ease: MOTION_EASE },
          },
        }}
      />
    </m.svg>
  );
}

export function AnimatedShieldSvg({
  className = "h-7 w-7",
  pulseOnce = false,
}: {
  className?: string;
  pulseOnce?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  }

  return (
    <m.svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial={{ scale: 0.9, opacity: 0 }}
      whileInView={
        pulseOnce
          ? { scale: [0.9, 1.12, 1], opacity: 1 }
          : { scale: 1, opacity: 1 }
      }
      viewport={MOTION_VIEWPORT}
      transition={{ ...MOTION_SPRING.gentle, duration: 0.65 }}
    >
      <m.path
        d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={MOTION_VIEWPORT}
        transition={{ duration: 0.8, ease: MOTION_EASE }}
      />
      <m.path
        d="M9 12l2 2 4-4"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={MOTION_VIEWPORT}
        transition={{ duration: 0.45, delay: 0.45, ease: MOTION_EASE }}
      />
    </m.svg>
  );
}
