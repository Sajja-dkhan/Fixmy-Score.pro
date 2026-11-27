"use client";

import { ReactNode } from "react";
import { m, useReducedMotion } from "motion/react";
import { MOTION_DURATION, MOTION_EASE, MOTION_STAGGER, MOTION_VIEWPORT } from "./tokens";

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  immediate?: boolean;
}

export function StaggerGroup({
  children,
  className,
  staggerDelay = MOTION_STAGGER.base,
  immediate = false,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
      },
    },
  };

  if (immediate) {
    return (
      <m.div
        initial="hidden"
        animate="visible"
        variants={variants}
        className={className}
      >
        {children}
      </m.div>
    );
  }

  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      variants={variants}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  y?: number;
}

export function StaggerItem({ children, className, y = 16 }: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: MOTION_DURATION.base,
            ease: MOTION_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}
