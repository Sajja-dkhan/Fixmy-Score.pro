"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { AnimatedCheckSvg } from "@/components/motion/AnimatedSvgs";
import { MOTION_EASE, MOTION_SPRING, MOTION_VIEWPORT } from "@/components/motion/tokens";

const INDIVIDUAL_STEPS = [
  {
    step: "01",
    title: "Free Consultation & Intake",
    detail:
      "Share your goals and general situation so we can understand your priorities and confirm how we can assist.",
  },
  {
    step: "02",
    title: "Thorough Credit Report Review",
    detail:
      "We organize and examine your consumer credit reports to identify inaccurate, incomplete, outdated, or unverifiable entries.",
  },
  {
    step: "03",
    title: "Structured Documentation Preparation",
    detail:
      "Tailored dispute letters, verification requests, and supporting documentation are prepared strictly around your genuine facts.",
  },
  {
    step: "04",
    title: "Ongoing Tracking & Guidance",
    detail:
      "As responses arrive, we help track updates, organize records, and outline clear next steps with honest expectations.",
  },
] as const;

const BUSINESS_STEPS = [
  {
    step: "01",
    title: "Partnership Discovery & Scope",
    detail:
      "Tell us about your agency model, service needs, monthly volume, and whether you want optional white-label support.",
  },
  {
    step: "02",
    title: "Custom Workflow & Quote Alignment",
    detail:
      "We align on documentation formats, intake standards, turnaround expectations, and a tailored Request a Quote proposal.",
  },
  {
    step: "03",
    title: "Structured Client File Submission",
    detail:
      "Your team submits verified client records and genuine supporting facts through our organized intake process.",
  },
  {
    step: "04",
    title: "Scalable Preparation & Delivery",
    detail:
      "We prepare audit summaries, dispute cycles, and FTC Identity Theft Report documentation ready for review and delivery.",
  },
] as const;

export function HowItWorksTabs() {
  const [activeTab, setActiveTab] = useState<"individual" | "business">("individual");
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const steps = activeTab === "individual" ? INDIVIDUAL_STEPS : BUSINESS_STEPS;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 65%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="mt-10">
      {/* Tab Controls with sliding layoutId indicator */}
      <div
        role="tablist"
        aria-label="How FixMyScore.pro works by audience"
        className="mx-auto flex w-full max-w-md rounded-xl border border-border bg-white p-1.5 shadow-sm"
      >
        {(
          [
            { id: "individual", label: "For Individuals" },
            { id: "business", label: "For Companies & Agencies" },
          ] as const
        ).map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="panel-how-it-works"
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                isSelected ? "text-white" : "text-slate-text hover:text-navy"
              }`}
            >
              {isSelected && (
                <m.span
                  layoutId="how-it-works-tab-pill"
                  transition={MOTION_SPRING.snappy}
                  className="absolute inset-0 rounded-lg bg-navy shadow-sm"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panel with cross-fade and scroll-linked step connector */}
      <div
        id="panel-how-it-works"
        role="tabpanel"
        aria-labelledby={activeTab === "individual" ? "tab-individual" : "tab-business"}
        className="relative mt-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-12 right-12 top-11 hidden h-0.5 bg-border lg:block"
        >
          {!prefersReduced ? (
            <m.div
              style={{ scaleX: lineScale, transformOrigin: "left center" }}
              className="h-full w-full bg-orange"
            />
          ) : (
            <div className="h-full w-full bg-orange" />
          )}
        </div>

        <AnimatePresence mode="wait">
          <m.div
            key={activeTab}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((item, idx) => (
                <m.div
                  key={item.step}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={MOTION_VIEWPORT}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: MOTION_EASE }}
                  className="group relative flex flex-col rounded-2xl border border-border bg-white p-6 shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1.5 hover:border-orange/40 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy font-heading text-sm font-bold text-orange">
                      {item.step}
                    </span>
                    <AnimatedCheckSvg
                      className="h-5 w-5 text-navy/35 transition-colors group-hover:text-navy"
                      delay={idx * 0.08}
                    />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-text">
                    {item.detail}
                  </p>
                </m.div>
              ))}
            </div>
          </m.div>
        </AnimatePresence>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={
              activeTab === "individual"
                ? "/credit-repair#consultation-form"
                : "/business-solutions#partner-form"
            }
            className="btn-fintech-primary group inline-flex items-center gap-2 rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-navy hover:bg-orange-hover"
          >
            {activeTab === "individual" ? "Request Free Consultation" : "Request a Partner Quote"}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="/how-it-works"
            className="btn-fintech-outline inline-flex items-center gap-2 rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold text-navy hover:border-navy hover:bg-light-section"
          >
            See Full Step-by-Step Process
          </Link>
        </div>
      </div>
    </div>
  );
}
