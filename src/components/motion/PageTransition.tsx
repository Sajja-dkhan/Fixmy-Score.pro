"use client";

import { ReactNode, useEffect } from "react";
import { m, useReducedMotion } from "motion/react";
import { MOTION_DURATION, MOTION_EASE } from "./tokens";

let hasCompletedInitialRender = false;

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const prefersReduced = useReducedMotion();
  const shouldAnimateRouteChange = hasCompletedInitialRender && !prefersReduced;

  useEffect(() => {
    hasCompletedInitialRender = true;
  }, []);

  if (!shouldAnimateRouteChange) {
    return <>{children}</>;
  }

  return (
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE }}
    >
      {children}
    </m.div>
  );
}
