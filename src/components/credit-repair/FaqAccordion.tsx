"use client";

import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ChevronDown, Link2 } from "lucide-react";
import { MOTION_EASE } from "@/components/motion/tokens";

export interface FaqAccordionItem {
  readonly id?: string;
  readonly question: string;
  readonly answer: string;
}

interface FaqAccordionProps {
  items: readonly FaqAccordionItem[];
  showAnchors?: boolean;
  defaultOpenIndex?: number | null;
}

export function FaqAccordion({
  items,
  showAnchors = false,
  defaultOpenIndex = 0,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  function handleCopyAnchor(id: string) {
    if (typeof window === "undefined") return;
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    window.history.replaceState(null, "", `#${id}`);
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
  }

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const anchorId = item.id ?? `faq-item-${idx}`;
        const buttonId = `faq-button-${anchorId}`;
        const panelId = `faq-panel-${anchorId}`;

        return (
          <div
            key={anchorId}
            id={showAnchors ? anchorId : undefined}
            className="scroll-mt-28 overflow-hidden rounded-xl border border-border bg-white transition-[border-color,box-shadow] duration-200 hover:border-orange/40 hover:shadow-sm"
          >
            <div className="flex items-stretch">
              <h3 className="flex-1">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-semibold text-navy transition-colors hover:bg-light-section sm:px-6"
                >
                  <span>{item.question}</span>
                  <m.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.24, ease: MOTION_EASE }}
                    className="shrink-0 text-navy"
                  >
                    <ChevronDown className="h-5 w-5" aria-hidden="true" />
                  </m.span>
                </button>
              </h3>

              {showAnchors && item.id && (
                <button
                  type="button"
                  onClick={() => handleCopyAnchor(item.id!)}
                  aria-label={`Copy shareable link for: ${item.question}`}
                  title="Copy link to question"
                  className="inline-flex shrink-0 items-center gap-1 border-l border-border/60 px-3 text-xs font-medium text-slate-text/75 transition-colors hover:bg-light-section hover:text-navy"
                >
                  <Link2 className="h-4 w-4" aria-hidden="true" />
                  {copiedId === item.id && (
                    <span className="hidden text-navy sm:inline">Copied</span>
                  )}
                </button>
              )}
            </div>

            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: MOTION_EASE }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-border/70 bg-light-section/50 px-5 py-4 text-sm leading-relaxed text-slate-text sm:px-6">
                    {item.answer}
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
