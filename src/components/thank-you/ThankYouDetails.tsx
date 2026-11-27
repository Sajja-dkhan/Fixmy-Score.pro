"use client";

import { useSearchParams } from "next/navigation";
import { m, useReducedMotion } from "motion/react";
import { MOTION_EASE } from "@/components/motion/tokens";

const CONTENT_BY_TYPE = {
  consultation: {
    badge: "Consultation Request Received",
    title: "Thank You for Requesting Your Free Consultation",
    message:
      "A FixMyScore.pro specialist will review the details you shared and contact you to discuss your credit goals, explain realistic expectations, and outline next steps.",
  },
  partner: {
    badge: "Partner Inquiry Received",
    title: "Thank You for Your Business Partnership Inquiry",
    message:
      "Our B2B partnerships team has received your company details, service requirements, and monthly volume estimate. We will follow up with a customized Request a Quote proposal.",
  },
  contact: {
    badge: "Message Received",
    title: "Thank You for Contacting FixMyScore.pro",
    message:
      "We appreciate you reaching out. A member of our team is reviewing your message and will respond promptly.",
  },
} as const;

export function ThankYouDetails() {
  const searchParams = useSearchParams();
  const prefersReduced = useReducedMotion();
  const typeParam = searchParams.get("type");
  const key =
    typeParam === "consultation" || typeParam === "partner" || typeParam === "contact"
      ? typeParam
      : "contact";
  const content = CONTENT_BY_TYPE[key];

  return (
    <m.div
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: MOTION_EASE }}
      className="mt-6"
    >
      <span className="inline-flex rounded-full bg-light-section px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy">
        {content.badge}
      </span>
      <h1 className="mt-4 font-heading text-2xl font-bold text-navy sm:text-3xl">
        {content.title}
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-text sm:text-base">
        {content.message}
      </p>
      <div className="mt-6 rounded-xl border border-border bg-light-section p-4 text-xs leading-relaxed text-slate-text">
        Reminder: All FixMyScore.pro services are based strictly on accurate information and genuine
        circumstances. No specific credit score increase or outcome is guaranteed.
      </div>
    </m.div>
  );
}
