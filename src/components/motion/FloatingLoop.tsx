"use client";

import { ReactNode } from "react";

interface FloatingLoopProps {
  children: ReactNode;
  className?: string;
  amplitude?: number;
  duration?: number;
}

export function FloatingLoop({
  children,
  className = "",
}: FloatingLoopProps) {
  return <div className={`animate-float-slow ${className}`}>{children}</div>;
}
