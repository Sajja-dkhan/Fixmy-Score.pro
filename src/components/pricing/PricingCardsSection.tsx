"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  AGENCY_PRICING_CARDS,
  formatPricingDisplay,
  INDIVIDUAL_PRICING_CARDS,
  PricingCardItem,
} from "@/content/pricing";
import { TiltCard } from "@/components/motion/TiltCard";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { MOTION_EASE, MOTION_SPRING } from "@/components/motion/tokens";

type PricingTrack = "individuals" | "agencies";

function PricingCard({ card, index }: { card: PricingCardItem; index: number }) {
  const displayPrice = formatPricingDisplay(card.price, card.fallbackLabel);
  const isFeatured = index === 0;

  return (
    <TiltCard
      navyGlow={isFeatured}
      className={`flex h-full flex-col justify-between rounded-2xl border p-7 shadow-sm ${
        isFeatured
          ? "border-navy bg-navy text-white"
          : "border-border bg-white text-slate-text"
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
              isFeatured
                ? "border border-orange/40 bg-deep-navy text-orange"
                : "bg-light-section text-navy"
            }`}
          >
            {displayPrice}
          </span>
        </div>

        <h3
          className={`mt-4 font-heading text-xl font-bold ${
            isFeatured ? "text-white" : "text-navy"
          }`}
        >
          {card.title}
        </h3>
        <p
          className={`mt-2.5 text-sm leading-relaxed ${
            isFeatured ? "text-white/85" : "text-slate-text"
          }`}
        >
          {card.description}
        </p>

        <div className={`mt-5 border-t pt-5 ${isFeatured ? "border-white/15" : "border-border"}`}>
          <p
            className={`text-xs font-semibold uppercase tracking-wider ${
              isFeatured ? "text-orange" : "text-navy"
            }`}
          >
            Includes
          </p>
          <ul className="mt-3 space-y-2.5 text-sm">
            {card.includes.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isFeatured ? "text-orange" : "text-navy"
                  }`}
                  aria-hidden="true"
                />
                <span className={isFeatured ? "text-white/90" : "text-slate-text"}>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {card.todoNote && (
          <p
            className={`mt-4 rounded-lg border px-3 py-2 text-xs ${
              isFeatured
                ? "border-orange/40 bg-deep-navy/70 text-orange"
                : "border-border bg-light-section text-slate-text/85"
            }`}
          >
            {card.todoNote}
          </p>
        )}
      </div>

      <div className="mt-7">
        <Link
          href={card.buttonHref}
          className={`group inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${
            isFeatured
              ? "btn-fintech-primary bg-orange text-navy hover:bg-orange-hover"
              : "btn-fintech-outline border-2 border-navy text-navy hover:bg-navy hover:text-white"
          }`}
        >
          <span>{card.buttonLabel}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </TiltCard>
  );
}

export function PricingCardsSection() {
  const [track, setTrack] = useState<PricingTrack>("individuals");
  const prefersReduced = useReducedMotion();

  const cards = track === "individuals" ? INDIVIDUAL_PRICING_CARDS : AGENCY_PRICING_CARDS;

  return (
    <div>
      {/* Sliding Toggle */}
      <div
        role="tablist"
        aria-label="Select pricing audience"
        className="mx-auto flex w-full max-w-md rounded-xl border border-border bg-light-section p-1.5"
      >
        {(
          [
            { id: "individuals", label: "For Individuals" },
            { id: "agencies", label: "For Companies and Agencies" },
          ] as const
        ).map((tab) => {
          const selected = track === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setTrack(tab.id)}
              className={`relative flex-1 rounded-lg px-3.5 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                selected ? "text-white" : "text-slate-text hover:text-navy"
              }`}
            >
              {selected && (
                <m.span
                  layoutId="pricing-track-pill"
                  transition={MOTION_SPRING.snappy}
                  className="absolute inset-0 rounded-lg bg-navy shadow-sm"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      <AnimatePresence mode="wait">
        <m.div
          key={track}
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: MOTION_EASE }}
          className="mt-10"
        >
          <StaggerGroup
            immediate
            staggerDelay={0.08}
            className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${
              cards.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
            }`}
          >
            {cards.map((card, idx) => (
              <StaggerItem key={card.id}>
                <PricingCard card={card} index={idx} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </m.div>
      </AnimatePresence>
    </div>
  );
}
