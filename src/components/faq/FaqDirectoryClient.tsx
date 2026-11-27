"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { FAQ_CATEGORIES, FaqCategoryId } from "@/content/faqs";
import { FaqAccordion } from "@/components/credit-repair/FaqAccordion";
import { RisingArrowMotif } from "@/components/ui/RisingArrowMotif";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { FloatingLoop } from "@/components/motion/FloatingLoop";
import { MOTION_EASE, MOTION_SPRING } from "@/components/motion/tokens";

export function FaqDirectoryClient() {
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId>("general");
  const [searchQuery, setSearchQuery] = useState("");
  const prefersReduced = useReducedMotion();

  // Support deep-linking via #question-id hash
  useEffect(() => {
    if (typeof window === "undefined") return;

    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const matchedCategory = FAQ_CATEGORIES.find((cat) =>
        cat.items.some((item) => item.id === hash)
      );
      if (matchedCategory) {
        setActiveCategory(matchedCategory.id);
        window.setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 180);
      }
    };

    const timerId = window.setTimeout(applyHash, 0);
    window.addEventListener("hashchange", applyHash);
    return () => {
      window.clearTimeout(timerId);
      window.removeEventListener("hashchange", applyHash);
    };
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredByCategory = useMemo(() => {
    if (!normalizedQuery) return [];
    return FAQ_CATEGORIES.map((category) => ({
      ...category,
      items: category.items.filter(
        (item) =>
          item.question.toLowerCase().includes(normalizedQuery) ||
          item.answer.toLowerCase().includes(normalizedQuery)
      ),
    })).filter((category) => category.items.length > 0);
  }, [normalizedQuery]);

  const currentCategoryObj =
    FAQ_CATEGORIES.find((c) => c.id === activeCategory) ?? FAQ_CATEGORIES[0];

  return (
    <>
      {/* Hero with live search box */}
      <section className="relative overflow-hidden bg-navy bg-navy-grid text-white">
        <FloatingLoop amplitude={6} duration={6.5} className="pointer-events-none absolute -right-10 bottom-0">
          <RisingArrowMotif className="h-64 w-80 text-white opacity-60" />
        </FloatingLoop>
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal immediate>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">
                Knowledge Base
              </span>
            </Reveal>
            <SplitHeading
              as="h1"
              immediate
              text="Frequently Asked Questions"
              className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl"
            />
            <p className="animate-hero-sub mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
              Clear, transparent answers about credit repair, dispute timelines, agency
              documentation services, pricing terms, and privacy.
            </p>

            {/* Live Search Box */}
            <Reveal immediate delay={0.25} className="mx-auto mt-8 max-w-xl">
              <label htmlFor="faq-live-search" className="sr-only">
                Search frequently asked questions
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-text/60"
                  aria-hidden="true"
                />
                <input
                  id="faq-live-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions (e.g. consultation, FTC, cancel, guarantee)..."
                  className="w-full rounded-xl border border-white/20 bg-white py-3.5 pl-12 pr-11 text-sm text-slate-text shadow-lg placeholder:text-slate-text/55 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/40"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-text/60 hover:bg-light-section hover:text-navy"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Sticky Category Tabs (below sticky header) */}
      {!normalizedQuery && (
        <div className="sticky top-16 z-30 border-b border-border bg-white/95 backdrop-blur-md">
          <div className="mx-auto max-w-5xl px-4 py-3 sm:px-6 lg:px-8">
            <div
              role="tablist"
              aria-label="FAQ categories"
              className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
            >
              {FAQ_CATEGORIES.map((category) => {
                const selected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(category.id)}
                    className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      selected ? "text-white" : "text-slate-text hover:bg-light-section hover:text-navy"
                    }`}
                  >
                    {selected && (
                      <m.span
                        layoutId="faq-category-pill"
                        transition={MOTION_SPRING.snappy}
                        className="absolute inset-0 rounded-lg bg-navy shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{category.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* FAQ Accordion Content */}
      <section className="bg-light-section py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {normalizedQuery ? (
            <div>
              <p className="mb-6 text-sm font-medium text-slate-text">
                Showing results for &ldquo;<strong className="text-navy">{searchQuery}</strong>&rdquo;
              </p>
              {filteredByCategory.length === 0 ? (
                <div className="rounded-2xl border border-border bg-white p-8 text-center">
                  <p className="font-heading text-lg font-semibold text-navy">
                    No matching questions found
                  </p>
                  <p className="mt-2 text-sm text-slate-text">
                    Try another keyword or clear the search box to browse all categories.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="btn-fintech-primary mt-5 inline-flex items-center rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-navy hover:bg-orange-hover"
                  >
                    Reset Search
                  </button>
                </div>
              ) : (
                <div className="space-y-10">
                  {filteredByCategory.map((category) => (
                    <div key={category.id}>
                      <h2 className="mb-4 font-heading text-xl font-bold text-navy">
                        {category.label}
                      </h2>
                      <FaqAccordion items={category.items} showAnchors defaultOpenIndex={0} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <m.div
                key={currentCategoryObj.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: MOTION_EASE }}
              >
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="font-heading text-2xl font-bold text-navy">
                    {currentCategoryObj.label}
                  </h2>
                  <span className="text-xs font-medium text-slate-text/75">
                    {currentCategoryObj.items.length} questions
                  </span>
                </div>
                <FaqAccordion
                  items={currentCategoryObj.items}
                  showAnchors
                  defaultOpenIndex={0}
                />
              </m.div>
            </AnimatePresence>
          )}
        </div>
      </section>

      {/* Still have questions CTA */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-navy p-8 text-white sm:p-12">
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              Still have questions?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              Reach out to our team for straightforward answers about individual credit assistance,
              agency partnerships, or written pricing terms.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3.5 sm:flex-row">
              <Link
                href="/contact"
                className="btn-fintech-primary group inline-flex items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover"
              >
                Contact Us
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/pricing"
                className="btn-fintech-outline inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
