"use client";

import { AlertCircle, ShieldAlert } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { SITE_CONFIG } from "@/data/site";
import { AnimatedCheckSvg } from "@/components/motion/AnimatedSvgs";
import { MOTION_EASE, MOTION_SPRING } from "@/components/motion/tokens";

export const FINTECH_INPUT_CLASS =
  "mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-slate-text placeholder:text-slate-text/50 transition-[border-color,box-shadow] duration-200 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/25";

export function AccuracyNoticeBanner() {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-navy/20 bg-light-section p-4">
      <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
      <p className="text-sm leading-relaxed text-navy">
        <strong className="font-semibold">Accuracy Requirement:</strong>{" "}
        {SITE_CONFIG.accuracyNotice}
      </p>
    </div>
  );
}

interface FormErrorBannerProps {
  message: string | null;
}

export function FormErrorBanner({ message }: FormErrorBannerProps) {
  const prefersReduced = useReducedMotion();
  if (!message) return null;

  return (
    <m.div
      role="alert"
      initial={prefersReduced ? false : { opacity: 0, x: -6 }}
      animate={prefersReduced ? { opacity: 1 } : { opacity: 1, x: [0, -6, 6, -4, 4, 0] }}
      transition={{ duration: 0.4, ease: MOTION_EASE }}
      className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
    >
      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
      <span>{message}</span>
    </m.div>
  );
}

export function FieldErrorText({ id, message }: { id?: string; message?: string }) {
  const prefersReduced = useReducedMotion();
  if (!message) return null;

  return (
    <m.p
      id={id}
      initial={prefersReduced ? false : { opacity: 0, x: -4 }}
      animate={prefersReduced ? { opacity: 1 } : { opacity: 1, x: [0, -5, 5, -3, 0] }}
      transition={{ duration: 0.35, ease: MOTION_EASE }}
      className="mt-1.5 text-xs font-medium text-red-700"
    >
      {message}
    </m.p>
  );
}

export function FormSuccessState({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <m.div
      role="status"
      initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={MOTION_SPRING.gentle}
      className="rounded-2xl border border-border bg-light-section p-8 text-center"
    >
      <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-orange">
        <AnimatedCheckSvg className="h-8 w-8" immediate />
      </div>
      <h3 className="mt-4 font-heading text-xl font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm text-slate-text">{message}</p>
    </m.div>
  );
}
