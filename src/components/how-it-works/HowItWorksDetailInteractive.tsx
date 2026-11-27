"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { StepTimeline } from "@/components/motion/StepTimeline";
import { MOTION_EASE, MOTION_SPRING } from "@/components/motion/tokens";

const INDIVIDUAL_PROCESS = [
  {
    step: "01",
    title: "Request a Free Consultation",
    description:
      "Complete our individual consultation form with your contact details, state, and a brief summary of your credit goals.",
  },
  {
    step: "02",
    title: "Initial Review & Honest Scope Check",
    description:
      "We discuss your concerns, explain what can and cannot be addressed under US credit reporting rules, and outline a tailored Request a Quote scope.",
  },
  {
    step: "03",
    title: "Credit Report Audit & Documentation Prep",
    description:
      "We review your consumer credit reports line-by-line to flag inaccurate, incomplete, outdated, or unverifiable entries and prepare structured letters.",
  },
  {
    step: "04",
    title: "Organized Follow-Up & Cycle Tracking",
    description:
      "As responses arrive from creditors or reporting agencies, we help track outcomes, organize records, and advise on realistic next steps.",
  },
] as const;

const AGENCY_PROCESS = [
  {
    step: "01",
    title: "Partnership Scope & Volume Assessment",
    description:
      "Share your agency profile, needed documentation services, and estimated monthly volume through our Business Solutions form.",
  },
  {
    step: "02",
    title: "Custom Quote & Workflow Alignment",
    description:
      "We provide a tailored Request a Quote proposal and align on intake templates, turnaround standards, and optional white-label formatting.",
  },
  {
    step: "03",
    title: "Verified File Intake",
    description:
      "Your team transmits organized client records grounded strictly in genuine facts and verified client circumstances.",
  },
  {
    step: "04",
    title: "Audit, Dispute & Identity Theft Drafting",
    description:
      "Our specialists prepare report audit summaries, dispute cycles, debt validation packets, or FTC Identity Theft Report documentation.",
  },
  {
    step: "05",
    title: "Consistent Delivery & Quality Assurance",
    description:
      "Completed files undergo internal accuracy checks before returning to your agency ready for review and client communication.",
  },
] as const;

export function HowItWorksDetailInteractive() {
  const [audience, setAudience] = useState<"individual" | "agency">("individual");
  const prefersReduced = useReducedMotion();

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Select process workflow"
        className="mx-auto flex w-full max-w-md rounded-xl border border-border bg-light-section p-1.5"
      >
        {(
          [
            { id: "individual", label: "For Individuals" },
            { id: "agency", label: "For Companies & Agencies" },
          ] as const
        ).map((tab) => {
          const selected = audience === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setAudience(tab.id)}
              className={`relative flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                selected ? "text-white" : "text-slate-text hover:text-navy"
              }`}
            >
              {selected && (
                <m.span
                  layoutId="how-it-works-detail-toggle"
                  transition={MOTION_SPRING.snappy}
                  className="absolute inset-0 rounded-lg bg-navy shadow-sm"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <m.div
          key={audience}
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: MOTION_EASE }}
        >
          {audience === "individual" ? (
            <div>
              <StepTimeline steps={INDIVIDUAL_PROCESS} variant="horizontal" />
              <div className="mt-8 flex justify-center">
                <Link
                  href="/credit-repair#consultation-form"
                  className="btn-fintech-primary group inline-flex items-center gap-2 rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-navy hover:bg-orange-hover"
                >
                  Start Free Consultation
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          ) : (
            <div>
              <StepTimeline steps={AGENCY_PROCESS} variant="horizontal" />
              <div className="mt-8 flex justify-center">
                <Link
                  href="/business-solutions#partner-form"
                  className="btn-fintech-primary group inline-flex items-center gap-2 rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-navy hover:bg-orange-hover"
                >
                  Request a Partner Quote
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          )}
        </m.div>
      </AnimatePresence>
    </div>
  );
}
