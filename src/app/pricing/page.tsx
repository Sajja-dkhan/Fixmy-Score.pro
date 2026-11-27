import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Clock,
  FileText,
  Layers,
  ListChecks,
  Palette,
  ShieldCheck,
} from "lucide-react";
import { PricingCardsSection } from "@/components/pricing/PricingCardsSection";
import { FaqAccordion } from "@/components/credit-repair/FaqAccordion";
import { RisingArrowMotif } from "@/components/ui/RisingArrowMotif";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { TiltCard } from "@/components/motion/TiltCard";
import { AnimatedIcon } from "@/components/motion/AnimatedIcon";
import { StepTimeline } from "@/components/motion/StepTimeline";
import { FloatingLoop } from "@/components/motion/FloatingLoop";
import {
  CANCELLATION_NOTE,
  PRICING_STEPS,
  QUOTE_FACTORS,
} from "@/content/pricing";
import { getFaqCategory } from "@/content/faqs";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Clear, written quotes for credit repair assistance and credit documentation services. Book a free consultation or request a quote.",
};

const FACTOR_ICONS = {
  ListChecks,
  Layers,
  FileText,
  BarChart3,
  Clock,
  Palette,
} as const;

export default function PricingPage() {
  const pricingFaqs = getFaqCategory("pricing-and-payments");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy bg-navy-grid text-white">
        <FloatingLoop amplitude={6} duration={6.5} className="pointer-events-none absolute -right-10 bottom-0">
          <RisingArrowMotif className="h-64 w-80 text-white opacity-60" />
        </FloatingLoop>
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <Reveal immediate>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">
                Transparent Written Quotes
              </span>
            </Reveal>
            <SplitHeading
              as="h1"
              immediate
              text="Clear Pricing, Built Around Your Situation"
              className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl"
            />
            <p className="animate-hero-sub mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
              Every credit situation and every agency workflow is different. Tell us what you
              need and we will give you clear written terms before any work begins.
            </p>
            <StaggerGroup immediate staggerDelay={0.08} className="mt-8 flex flex-col gap-3.5 sm:flex-row">
              <StaggerItem y={10}>
                <Link
                  href="/credit-repair#consultation-form"
                  className="btn-fintech-primary group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover sm:w-auto"
                >
                  Book a Free Consultation
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </StaggerItem>
              <StaggerItem y={10}>
                <Link
                  href="/business-solutions#partner-form"
                  className="btn-fintech-outline inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 sm:w-auto"
                >
                  Request a Quote
                </Link>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Toggle + Individual / Agency Cards */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <SplitHeading
              as="h2"
              text="Select Your Service Track"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
          </div>
          <PricingCardsSection />
        </div>
      </section>

      {/* What Affects Your Quote */}
      <section className="border-y border-border bg-light-section py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SplitHeading
              as="h2"
              text="What Affects Your Quote"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 text-base text-slate-text">
                Quotes reflect the actual scope of work required for your file or agency volume.
              </p>
            </Reveal>
          </div>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {QUOTE_FACTORS.map((factor) => {
              const Icon = FACTOR_ICONS[factor.icon];
              return (
                <StaggerItem key={factor.label}>
                  <TiltCard className="flex h-full items-center gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm">
                    <AnimatedIcon className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-orange">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </AnimatedIcon>
                    <p className="font-heading text-sm font-semibold text-navy sm:text-base">
                      {factor.label}
                    </p>
                  </TiltCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* How Pricing Works (4 animated steps + cancellation note) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SplitHeading
              as="h2"
              text="How Pricing Works"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
          </div>

          <StepTimeline steps={PRICING_STEPS} variant="horizontal" />

          <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl">
            <div className="flex items-start gap-3 rounded-xl border border-border bg-light-section p-5 text-sm text-slate-text">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
              <div>
                <p className="font-medium text-navy">{CANCELLATION_NOTE}</p>
                <p className="mt-1 text-xs text-slate-text/75">
                  TODO: Legal review of payment and cancellation wording before publishing.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pricing FAQs */}
      <section className="border-t border-border bg-light-section py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SplitHeading
              as="h2"
              text="Pricing and Payments FAQs"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
          </div>
          <Reveal delay={0.1} className="mt-10">
            <FaqAccordion items={pricingFaqs.items} defaultOpenIndex={0} />
          </Reveal>
          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-navy/80"
            >
              Browse All FAQs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <SplitHeading
            as="h2"
            text="Looking for Professional Credit Support?"
            className="font-heading text-2xl font-bold text-white sm:text-4xl"
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-base text-white/85">
              Start with a free consultation, request a business quote, or contact our team with
              your questions.
            </p>
          </Reveal>
          <StaggerGroup staggerDelay={0.08} className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
            <StaggerItem y={10}>
              <Link
                href="/contact"
                className="btn-fintech-outline inline-flex w-full items-center justify-center rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 sm:w-auto"
              >
                Contact Us
              </Link>
            </StaggerItem>
            <StaggerItem y={10}>
              <Link
                href="/credit-repair#consultation-form"
                className="btn-fintech-primary group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover sm:w-auto"
              >
                Get Started
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </StaggerItem>
            <StaggerItem y={10}>
              <Link
                href="/business-solutions#partner-form"
                className="btn-fintech-outline inline-flex w-full items-center justify-center rounded-lg border border-orange/70 px-6 py-3.5 text-sm font-semibold text-orange hover:bg-orange hover:text-navy sm:w-auto"
              >
                Partner With Us
              </Link>
            </StaggerItem>
          </StaggerGroup>

          <p className="mx-auto mt-10 max-w-3xl border-t border-white/15 pt-6 text-xs leading-relaxed text-white/80">
            {SITE_CONFIG.disclaimer}
          </p>
        </div>
      </section>
    </>
  );
}
