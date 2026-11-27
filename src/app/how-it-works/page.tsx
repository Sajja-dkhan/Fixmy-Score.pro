import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
import { RisingArrowMotif } from "@/components/ui/RisingArrowMotif";
import { HowItWorksDetailInteractive } from "@/components/how-it-works/HowItWorksDetailInteractive";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { TiltCard } from "@/components/motion/TiltCard";
import { AnimatedIcon } from "@/components/motion/AnimatedIcon";
import { AnimatedCheckSvg, AnimatedCrossSvg } from "@/components/motion/AnimatedSvgs";
import { FloatingLoop } from "@/components/motion/FloatingLoop";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "See how FixMyScore.pro works step-by-step for individuals seeking credit repair assistance and companies partnering on credit documentation.",
};

const WHAT_WE_CAN_DO = [
  "Review consumer credit reports to identify inaccurate, incomplete, outdated, or unverifiable entries.",
  "Prepare structured dispute letters, debt validation documentation, and inquiry verification requests.",
  "Organize genuine FTC Identity Theft Report documentation based strictly on client-verified facts.",
  "Provide consistent B2B documentation workflows with scheduled turnaround and optional white-label formatting.",
] as const;

const WHAT_WE_CANNOT_DO = [
  "Guarantee specific credit score increases, exact point changes, or removal of particular accounts.",
  "Legally remove accurate, timely, and verifiable negative items before the lawful reporting period ends.",
  "Provide legal advice, legal representation, or act as a law firm.",
  "Prepare false disputes or FTC identity theft reports for situations that do not involve genuine identity theft.",
] as const;

export default function HowItWorksPage() {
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
                Clear Process, Zero Guesswork
              </span>
            </Reveal>
            <SplitHeading
              as="h1"
              immediate
              text="How FixMyScore.pro Works"
              className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl"
            />
            <Reveal immediate delay={0.2}>
              <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
                Whether you are working on your own personal credit profile or managing documentation
                for dozens of agency clients, our workflow prioritizes organization, accuracy, and
                clear expectations at every step.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Audience Toggle + Step Timeline */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SplitHeading
              as="h2"
              text="Step-by-Step Process by Track"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 text-base text-slate-text">
                Switch between our Individual (B2C) and Company/Agency (B2B) workflows below.
              </p>
            </Reveal>
          </div>

          <HowItWorksDetailInteractive />
        </div>
      </section>

      {/* What We Can and Cannot Do (opposite slide-in columns with drawing check/cross SVGs) */}
      <section className="border-y border-border bg-light-section py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SplitHeading
              as="h2"
              text="What We Can and Cannot Do"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 text-base text-slate-text">
                Clear expectations protect your trust and keep every documentation file compliant.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal direction="left" distance={24}>
              <TiltCard className="h-full rounded-2xl border border-border bg-white p-7 shadow-sm">
                <h3 className="font-heading text-xl font-bold text-navy">
                  What We Can Do
                </h3>
                <ul className="mt-5 space-y-4">
                  {WHAT_WE_CAN_DO.map((item, idx) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-text">
                      <AnimatedCheckSvg
                        className="mt-0.5 h-5 w-5 shrink-0 text-navy"
                        delay={idx * 0.08}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>

            <Reveal direction="right" distance={24}>
              <TiltCard
                navyGlow
                className="h-full rounded-2xl border border-navy/20 bg-navy p-7 text-white shadow-sm"
              >
                <h3 className="font-heading text-xl font-bold text-orange">
                  What We Cannot Do
                </h3>
                <ul className="mt-5 space-y-4">
                  {WHAT_WE_CANNOT_DO.map((item, idx) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-white/90">
                      <AnimatedCrossSvg
                        className="mt-0.5 h-5 w-5 shrink-0 text-orange"
                        delay={idx * 0.08}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Standards & Expectations */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal direction="left" distance={18}>
              <TiltCard className="h-full rounded-2xl border border-border bg-light-section p-7">
                <AnimatedIcon className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-orange">
                  <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                </AnimatedIcon>
                <h2 className="mt-4 font-heading text-xl font-bold text-navy">
                  Fact-Based Documentation Standards
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-text">
                  {SITE_CONFIG.accuracyNotice} Every letter, audit summary, and identity theft report
                  packet is built around verifiable, genuine facts.
                </p>
              </TiltCard>
            </Reveal>

            <Reveal direction="right" distance={18}>
              <TiltCard className="h-full rounded-2xl border border-border bg-light-section p-7">
                <AnimatedIcon className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-orange">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </AnimatedIcon>
                <h2 className="mt-4 font-heading text-xl font-bold text-navy">
                  Clear Disclosures &amp; Realistic Expectations
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-text">
                  {SITE_CONFIG.disclaimer} Accurate, verifiable entries generally cannot be legally
                  removed before their lawful reporting period expires.
                </p>
              </TiltCard>
            </Reveal>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/credit-repair"
              className="btn-fintech-primary inline-flex items-center gap-2 rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-navy hover:bg-orange-hover"
            >
              Individual Credit Repair
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/business-solutions"
              className="btn-fintech-outline inline-flex items-center gap-2 rounded-lg border-2 border-navy px-6 py-3 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
            >
              Business Solutions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
