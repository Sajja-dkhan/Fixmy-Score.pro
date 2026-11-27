"use client";

import { m, useReducedMotion } from "motion/react";
import { MOTION_EASE } from "@/components/motion/tokens";

const NODES = [
  "Request",
  "Scope",
  "Preparation",
  "Quality check",
  "Delivery",
] as const;

export function BusinessHeroWorkflowGraphic() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="rounded-2xl border border-white/15 bg-deep-navy/80 p-6 shadow-2xl backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-orange">
          Agency Documentation Pipeline
        </p>
        <span className="text-xs text-white/70">5-Stage Control</span>
      </div>

      {/* Connected node path SVG */}
      <div className="relative mt-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 420 68"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-16 w-full"
        >
          {/* Base connector line */}
          <line
            x1="36"
            y1="26"
            x2="384"
            y2="26"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Travelling orange dot along the path */}
          {!prefersReduced && (
            <m.circle
              cx="36"
              cy="26"
              r="5.5"
              fill="#FF6900"
              initial={{ x: 0, opacity: 0.9 }}
              animate={{ x: [0, 348, 0] }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}

          {/* 5 Nodes */}
          {NODES.map((label, idx) => {
            const cx = 36 + idx * 87;
            return (
              <g key={label}>
                <m.circle
                  cx={cx}
                  cy="26"
                  r="13"
                  fill="#10264A"
                  stroke="#FF6900"
                  strokeWidth="2"
                  initial={prefersReduced ? false : { scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, delay: idx * 0.1, ease: MOTION_EASE }}
                  style={{ transformOrigin: `${cx}px 26px` }}
                />
                <text
                  x={cx}
                  y="30"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10"
                  fontWeight="700"
                >
                  {idx + 1}
                </text>
                <text
                  x={cx}
                  y="56"
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.88)"
                  fontSize="10.5"
                  fontWeight="600"
                >
                  {label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
