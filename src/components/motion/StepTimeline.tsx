"use client";

import { useRef } from "react";
import { m, useScroll, useTransform, useReducedMotion } from "motion/react";
import { MOTION_EASE, MOTION_SPRING, MOTION_VIEWPORT } from "./tokens";

export interface TimelineStepItem {
  step: string;
  title: string;
  description: string;
}

interface StepTimelineProps {
  steps: readonly TimelineStepItem[];
  variant?: "vertical" | "horizontal";
  cardClassName?: string;
}

export function StepTimeline({
  steps,
  variant = "vertical",
  cardClassName = "bg-light-section",
}: StepTimelineProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  if (variant === "horizontal") {
    return (
      <div ref={containerRef} className="relative mt-12">
        {/* Scroll-linked horizontal connector line on large screens */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-10 right-10 top-10 hidden h-0.5 bg-border lg:block"
        >
          {!prefersReduced ? (
            <m.div
              style={{ scaleX: lineProgress, transformOrigin: "left center" }}
              className="h-full w-full bg-orange"
            />
          ) : (
            <div className="h-full w-full bg-orange" />
          )}
        </div>

        <div
          className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${
            steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"
          }`}
        >
          {steps.map((item, idx) => (
            <m.div
              key={item.step}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={MOTION_VIEWPORT}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: MOTION_EASE }}
              className={`relative rounded-2xl border border-border p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1.5 hover:border-orange/40 hover:shadow-lg ${cardClassName}`}
            >
              <m.span
                initial={prefersReduced ? false : { scale: 0.6, opacity: 0 }}
                whileInView={prefersReduced ? undefined : { scale: 1, opacity: 1 }}
                viewport={MOTION_VIEWPORT}
                transition={{ ...MOTION_SPRING.snappy, delay: idx * 0.08 }}
                className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy font-heading text-sm font-bold text-orange shadow-sm"
              >
                {item.step}
              </m.span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-text">
                {item.description}
              </p>
            </m.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative mx-auto mt-12 max-w-3xl pl-10 sm:pl-12">
      {/* Vertical track + scroll-linked orange progress fill */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-4 top-6 w-0.5 bg-border sm:left-5"
      >
        {!prefersReduced ? (
          <m.div
            style={{ scaleY: lineProgress, transformOrigin: "top center" }}
            className="h-full w-full bg-orange"
          />
        ) : (
          <div className="h-full w-full bg-orange" />
        )}
      </div>

      <div className="space-y-6">
        {steps.map((item, idx) => (
          <m.div
            key={item.step}
            initial={prefersReduced ? false : { opacity: 0, x: 16 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, x: 0 }}
            viewport={MOTION_VIEWPORT}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: MOTION_EASE }}
            className="relative"
          >
            <m.span
              initial={prefersReduced ? false : { scale: 0.5, opacity: 0 }}
              whileInView={prefersReduced ? undefined : { scale: 1, opacity: 1 }}
              viewport={MOTION_VIEWPORT}
              transition={{ ...MOTION_SPRING.snappy, delay: idx * 0.06 }}
              className="absolute -left-10 top-5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy font-heading text-xs font-bold text-orange ring-4 ring-white sm:-left-12 sm:h-10 sm:w-10 sm:text-sm"
            >
              {item.step}
            </m.span>
            <div
              className={`rounded-2xl border border-border p-6 transition-[border-color,box-shadow] duration-300 hover:border-orange/40 hover:shadow-md ${cardClassName}`}
            >
              <h3 className="font-heading text-lg font-semibold text-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-text">
                {item.description}
              </p>
            </div>
          </m.div>
        ))}
      </div>
    </div>
  );
}
