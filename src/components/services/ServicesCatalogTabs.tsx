"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ArrowRight, Building2, FileText, Headset } from "lucide-react";
import { BUSINESS_SERVICES, INDIVIDUAL_SERVICES } from "@/data/site";
import { TiltCard } from "@/components/motion/TiltCard";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { MOTION_EASE, MOTION_SPRING } from "@/components/motion/tokens";

type ServiceTab = "all" | "individuals" | "business";

export function ServicesCatalogTabs() {
  const [activeTab, setActiveTab] = useState<ServiceTab>("all");
  const prefersReduced = useReducedMotion();

  const showIndividual = activeTab === "all" || activeTab === "individuals";
  const showBusiness = activeTab === "all" || activeTab === "business";

  return (
    <div>
      {/* Filter tabs with sliding layoutId pill */}
      <div className="border-b border-border bg-light-section py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-navy">Filter by Audience:</p>
          <div
            role="tablist"
            aria-label="Filter services by audience"
            className="flex w-full max-w-lg rounded-xl border border-border bg-white p-1.5 shadow-xs sm:w-auto"
          >
            {(
              [
                { id: "all", label: "All Services" },
                { id: "individuals", label: "For Individuals" },
                { id: "business", label: "For Business" },
              ] as const
            ).map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex-1 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:text-sm ${
                    selected ? "text-white" : "text-slate-text hover:text-navy"
                  }`}
                >
                  {selected && (
                    <m.span
                      layoutId="services-catalog-tab-pill"
                      transition={MOTION_SPRING.snappy}
                      className="absolute inset-0 rounded-lg bg-navy"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <m.div
          key={activeTab}
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: MOTION_EASE }}
        >
          {/* Individual Services Section */}
          {showIndividual && (
            <section className="bg-white py-16 sm:py-20">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      For Individuals (B2C)
                    </div>
                    <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
                      Individual Credit Repair Services
                    </h2>
                  </div>
                  <Link
                    href="/credit-repair#consultation-form"
                    className="btn-fintech-primary group inline-flex items-center gap-2 rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-navy hover:bg-orange-hover"
                  >
                    Request a Quote / Consultation
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {INDIVIDUAL_SERVICES.map((service) => (
                    <StaggerItem key={service.title}>
                      <TiltCard className="flex h-full flex-col justify-between rounded-2xl border border-border bg-light-section p-6">
                        <div>
                          <h3 className="font-heading text-lg font-semibold text-navy">
                            {service.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-slate-text">
                            {service.description}
                          </p>
                        </div>
                        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                          <span className="text-xs font-medium text-slate-text/80">
                            Request a Quote
                          </span>
                          <Link
                            href="/credit-repair#consultation-form"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-navy hover:underline"
                          >
                            Get Started
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </TiltCard>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            </section>
          )}

          {/* Business Services Section */}
          {showBusiness && (
            <section className="border-t border-border bg-light-section py-16 sm:py-20">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                      For Companies &amp; Agencies (B2B)
                    </div>
                    <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
                      Business &amp; Agency Documentation Services
                    </h2>
                  </div>
                  <Link
                    href="/business-solutions#partner-form"
                    className="btn-fintech-outline group inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-deep-navy"
                  >
                    Partner With Us — Request a Quote
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {BUSINESS_SERVICES.map((service) => (
                    <StaggerItem key={service.title}>
                      <TiltCard className="flex h-full flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-sm">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-3">
                              {service.title === "Virtual Assistant for Credit Repair Businesses" && (
                                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy text-orange">
                                  <Headset className="h-4 w-4" aria-hidden="true" />
                                </span>
                              )}
                              <h3 className="font-heading text-lg font-semibold text-navy">
                                {service.title}
                              </h3>
                            </div>
                            {service.optional && (
                              <span className="shrink-0 rounded-full border border-navy/25 bg-light-section px-2.5 py-0.5 text-xs font-semibold text-navy">
                                Optional
                              </span>
                            )}
                          </div>
                          <p className="mt-2.5 text-sm leading-relaxed text-slate-text">
                            {service.description}
                          </p>
                        </div>
                        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                          <span className="text-xs font-medium text-slate-text/80">
                            Request a Quote
                          </span>
                          <Link
                            href="/business-solutions#partner-form"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-navy hover:underline"
                          >
                            Inquire
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </TiltCard>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            </section>
          )}
        </m.div>
      </AnimatePresence>
    </div>
  );
}
