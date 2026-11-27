"use client";

import { useRef } from "react";
import { m, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { MOTION_EASE, MOTION_SPRING } from "@/components/motion/tokens";
import { useFinePointer } from "@/components/motion/useFinePointer";

export function HomeHeroGraphic() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canTilt = useFinePointer();

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 24 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!canTilt || prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    rotateYRaw.set(xPct * 12);
    rotateXRaw.set(-yPct * 12);
  }

  function handleMouseLeave() {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-md lg:max-w-lg"
    >
      <m.div
        style={
          !prefersReduced && canTilt
            ? { rotateX, rotateY, transformPerspective: 1000 }
            : undefined
        }
        className="animate-float-slow rounded-2xl border border-white/15 bg-deep-navy/85 p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-orange">
              Structured Progress
            </p>
            <p className="mt-0.5 font-heading text-sm font-semibold text-white">
              Audit &rarr; Documentation &rarr; Clarity
            </p>
          </div>
          <span className="inline-flex h-8 items-center rounded-full border border-orange/40 bg-navy px-3 text-xs font-semibold text-orange">
            Fact-Based
          </span>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 360 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mt-4 h-auto w-full"
        >
          {/* Subtle grid baseline */}
          <line x1="24" y1="208" x2="336" y2="208" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
          <line x1="24" y1="158" x2="336" y2="158" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="24" y1="108" x2="336" y2="108" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />

          {/* Bar 1 */}
          <m.rect
            x="56"
            y="142"
            width="48"
            height="66"
            rx="8"
            fill="rgba(255,255,255,0.18)"
            initial={prefersReduced ? false : { scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.15, ease: MOTION_EASE }}
            style={{ transformOrigin: "80px 208px" }}
          />
          {/* Bar 2 */}
          <m.rect
            x="128"
            y="104"
            width="48"
            height="104"
            rx="8"
            fill="rgba(255,255,255,0.28)"
            initial={prefersReduced ? false : { scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: MOTION_EASE }}
            style={{ transformOrigin: "152px 208px" }}
          />
          {/* Bar 3 */}
          <m.rect
            x="200"
            y="64"
            width="48"
            height="144"
            rx="8"
            fill="rgba(255,255,255,0.42)"
            initial={prefersReduced ? false : { scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.45, ease: MOTION_EASE }}
            style={{ transformOrigin: "224px 208px" }}
          />

          {/* Sweeping orange growth curve path */}
          <m.path
            d="M42 192 C128 176, 206 130, 290 48"
            stroke="#FF6900"
            strokeWidth="8"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.55, ease: MOTION_EASE }}
          />

          {/* Arrowhead pop */}
          <m.path
            d="M262 42 L302 36 L296 76 L282 58 Z"
            fill="#FF6900"
            initial={prefersReduced ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ ...MOTION_SPRING.snappy, delay: 1.55 }}
            style={{ transformOrigin: "288px 50px" }}
          />
        </svg>

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center text-xs text-white/80">
          <div className="rounded-lg bg-navy/70 px-2 py-2">Review</div>
          <div className="rounded-lg bg-navy/70 px-2 py-2">Document</div>
          <div className="rounded-lg bg-navy/70 px-2 py-2">Track</div>
        </div>
      </m.div>
    </div>
  );
}
