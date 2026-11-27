"use client";

import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ContactForm } from "@/components/forms/ContactForm";
import { MOTION_EASE, MOTION_SPRING } from "@/components/motion/tokens";

type ContactTab = "individual" | "agency";

export function ContactTabsPanel() {
  const [tab, setTab] = useState<ContactTab>("individual");
  const prefersReduced = useReducedMotion();

  return (
    <div>
      <div
        role="tablist"
        aria-label="Contact inquiry audience"
        className="mb-6 flex w-full max-w-md rounded-xl border border-border bg-light-section p-1.5"
      >
        {(
          [
            { id: "individual", label: "Individual Inquiry" },
            { id: "agency", label: "Agency / Business" },
          ] as const
        ).map((item) => {
          const selected = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setTab(item.id)}
              className={`relative flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                selected ? "text-white" : "text-slate-text hover:text-navy"
              }`}
            >
              {selected && (
                <m.span
                  layoutId="contact-form-tab-pill"
                  transition={MOTION_SPRING.snappy}
                  className="absolute inset-0 rounded-lg bg-navy shadow-sm"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      <m.div layout={!prefersReduced}>
        <AnimatePresence mode="wait">
          <m.div
            key={tab}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: MOTION_EASE }}
          >
            {tab === "individual" ? (
              <ContactForm defaultInquiryType="Individual Credit Repair" />
            ) : (
              <ContactForm defaultInquiryType="Business / Agency Partnership" />
            )}
          </m.div>
        </AnimatePresence>
      </m.div>
    </div>
  );
}
