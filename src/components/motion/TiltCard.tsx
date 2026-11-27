"use client";

import { ReactNode, useRef } from "react";
import { m, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { useFinePointer } from "./useFinePointer";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  navyGlow?: boolean;
  hoverLift?: boolean;
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 4,
  navyGlow = false,
  hoverLift = true,
}: TiltCardProps) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const canTilt = useFinePointer();

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!canTilt || prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    rotateYRaw.set(xPct * maxTilt * 2);
    rotateXRaw.set(-yPct * maxTilt * 2);
  }

  function handleMouseLeave() {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  }

  if (prefersReduced || !canTilt) {
    return (
      <div
        className={`transition-[border-color,box-shadow] duration-300 ${
          navyGlow
            ? "hover:border-orange/50 hover:shadow-[0_14px_32px_rgba(255,105,0,0.14)]"
            : "hover:border-orange/40 hover:shadow-lg"
        } ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <m.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={hoverLift ? { y: -6 } : undefined}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`group transition-[border-color,box-shadow] duration-300 ${
        navyGlow
          ? "hover:border-orange/50 hover:shadow-[0_16px_36px_rgba(255,105,0,0.18)]"
          : "hover:border-orange/40 hover:shadow-xl"
      } ${className}`}
    >
      {children}
    </m.div>
  );
}
