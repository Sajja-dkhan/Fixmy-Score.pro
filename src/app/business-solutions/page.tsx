import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  FileWarning,
  Layers,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { BusinessHeroWorkflowGraphic } from "@/components/business/BusinessHeroWorkflowGraphic";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { TiltCard } from "@/components/motion/TiltCard";
import { AnimatedIcon } from "@/components/motion/AnimatedIcon";
import { AnimatedShieldSvg } from "@/components/motion/AnimatedSvgs";
import { StepTimeline } from "@/components/motion/StepTimeline";
import { BUSINESS_AUDIENCES, BUSINESS_SERVICES } from "@/data/site";

export const metadata: Metadata = {
  title: "Business Solutions & Agency Partnerships",
  description:
    "Scalable B2B credit documentation, FTC Identity Theft Report assistance, bulk cycle processing, and optional white-label support for companies and agencies.",
};

const PARTNERSHIP_OFFERS = [
  {
    title: "Ongoing Agency Partnerships",
    badge: "Long-Term Support",
    description:
      "Dedicated recurring documentation capacity aligned with your agency's monthly intake and client service standards.",
  },
  {
    title: "Bulk Cycle Processing",
    badge: "High-Volume Ready",
    description:
      "Structured batch preparation for multi-client dispute rounds, audit summaries, and correspondence packets.",
  },
  {
    title: "Custom Workflow Integration",
    badge: "Tailored Operations",
    description:
      "Formatting, checklists, and intake handoff protocols configured around your team's existing software and review process.",
  },
  {
    title: "Flexible Service Packages",
    badge: "Modular Scope",
    description:
      "Combine individual documentation services, or add optional white-label support, with a transparent Request a Quote proposal.",
  },
] as const;

const AGENCY_WORKFLOW = [
  {
    step: "01",
    title: "Partner Discovery",
    description:
      "Share your agency type, monthly volume, and required documentation services to align on scope.",
  },
  {
    step: "02",
    title: "Custom Quote & Onboarding",
    description:
      "Receive a tailored Request a Quote proposal and establish clear file-intake and review standards.",
  },
  {
    step: "03",
    title: "Verified File Intake",
    description:
      "Your team submits verified client records and genuine supporting facts for each documentation order.",
  },
  {
    step: "04",
    title: "Documentation Preparation",
    description:
      "Our specialists prepare structured audit summaries, dispute letters, or identity theft documentation packets.",
  },
  {
    step: "05",
    title: "Quality Check & Delivery",
    description:
      "Completed packets are returned in your agreed format for your agency's review and client delivery.",
  },
] as const;

export default function BusinessSolutionsPage() {
  return (
    <>
      {/* Hero with 5-node connected workflow graphic */}
      <section className="relative overflow-hidden bg-navy bg-navy-grid text-white">
        <div
          aria-hidden="true"
          className="animate-blob-a pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,105,0,0.16) 0%, transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal immediate>
                <span className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">
                  For Companies &amp; Agencies (B2B)
                </span>
              </Reveal>
              <SplitHeading
                as="h1"
                immediate
                text="Scalable Credit Documentation Solutions for Partner Businesses"
                className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl"
              />
              <Reveal immediate delay={0.2}>
                <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
                  Reliable back-office credit documentation, bulk dispute cycle preparation, FTC
                  Identity Theft Report assistance, and optional white-label workflows built for US
                  credit agencies and financial professionals.
                </p>
              </Reveal>
              <StaggerGroup immediate staggerDelay={0.08} className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <StaggerItem y={10}>
                  <a
                    href="#partner-form"
                    className="btn-fintech-primary group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover sm:w-auto"
                  >
                    Request a Partner Quote
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </StaggerItem>
                <StaggerItem y={10}>
                  <Link
                    href="/how-it-works"
                    className="btn-fintech-outline inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 sm:w-auto"
                  >
                    Explore Agency Workflow
                  </Link>
                </StaggerItem>
              </StaggerGroup>
            </div>

            <Reveal immediate delay={0.25} className="lg:col-span-5">
              <BusinessHeroWorkflowGraphic />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Audience Segments */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SplitHeading
              as="h2"
              text="Organizations We Support"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 text-base text-slate-text">
                Structured credit documentation partnerships designed for teams serving consumers
                across the United States.
              </p>
            </Reveal>
          </div>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {BUSINESS_AUDIENCES.map((audience) => (
              <StaggerItem key={audience.title}>
                <TiltCard className="h-full rounded-2xl border border-border bg-light-section p-6">
                  <AnimatedIcon className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-orange">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </AnimatedIcon>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-navy">
                    {audience.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-text">
                    {audience.description}
                  </p>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 10 Business Services */}
      <section className="border-y border-border bg-light-section py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SplitHeading
              as="h2"
              text="11 Business & Agency Documentation Services"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 text-base text-slate-text">
                Select individual capabilities or bundle them into a recurring agency workflow.
                White-label delivery is available as an optional add-on.
              </p>
            </Reveal>
          </div>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {BUSINESS_SERVICES.map((service, idx) => (
              <StaggerItem key={service.title}>
                <TiltCard className="flex h-full items-start gap-4 rounded-2xl border border-border bg-white p-6 shadow-sm">
                  <AnimatedIcon className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy font-heading text-xs font-bold text-orange">
                    {String(idx + 1).padStart(2, "0")}
                  </AnimatedIcon>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-heading text-lg font-semibold text-navy">
                        {service.title}
                      </h3>
                      {service.optional && (
                        <span className="rounded-full border border-navy/25 bg-light-section px-3 py-0.5 text-xs font-semibold text-navy">
                          Optional
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-text">
                      {service.description}
                    </p>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* FTC Identity Theft Report Assistance Block with self-drawing shield */}
      <section id="ftc-assistance" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-2xl border-2 border-navy bg-navy p-7 text-white sm:p-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-deep-navy text-orange">
                      <AnimatedShieldSvg className="h-6 w-6" />
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange">
                      <FileWarning className="h-3.5 w-3.5" aria-hidden="true" />
                      Specialized Documentation Support
                    </span>
                  </div>
                  <h2 className="mt-4 font-heading text-2xl font-bold text-white sm:text-3xl">
                    FTC Identity Theft Report Assistance
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                    When your clients experience genuine identity theft or unauthorized account
                    openings, proper documentation organization matters. We assist agencies with
                    structuring client narratives, supporting evidence checklists, and FTC Identity
                    Theft Report documentation packets.
                  </p>
                  <div className="mt-5 rounded-xl border border-orange/40 bg-deep-navy/80 p-4">
                    <p className="text-sm font-medium leading-relaxed text-orange">
                      Genuine-Information Policy: FixMyScore.pro prepares FTC Identity Theft Report
                      assistance exclusively for verified, legitimate identity theft circumstances. We
                      never fabricate events, alter facts, or file false identity theft claims.
                    </p>
                  </div>
                </div>
                <div className="space-y-3 rounded-xl border border-white/15 bg-deep-navy/70 p-6 lg:col-span-4">
                  <h3 className="font-heading text-base font-semibold text-white">
                    What This Includes
                  </h3>
                  <ul className="space-y-2.5 text-sm text-white/85">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                      <span>Client statement organization &amp; fact checklist</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                      <span>Affected account &amp; inquiry itemization</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                      <span>Structured creditor &amp; agency follow-up packets</span>
                    </li>
                  </ul>
                  <a
                    href="#partner-form"
                    className="btn-fintech-primary group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange px-4 py-2.5 text-sm font-semibold text-navy hover:bg-orange-hover"
                  >
                    Request a Quote
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Partnership / Bulk / Custom / Packages Offers */}
      <section className="border-y border-border bg-light-section py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SplitHeading
              as="h2"
              text="Partnership, Bulk & Custom Packages"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 text-base text-slate-text">
                Every B2B engagement is scoped to your monthly file volume and workflow preferences.
                All programs are quoted individually, with no rigid tiers.
              </p>
            </Reveal>
          </div>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PARTNERSHIP_OFFERS.map((offer) => (
              <StaggerItem key={offer.title}>
                <TiltCard className="flex h-full flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-sm">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <AnimatedIcon className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-orange">
                        <PackageCheck className="h-5 w-5" aria-hidden="true" />
                      </AnimatedIcon>
                      <span className="rounded-full bg-light-section px-3 py-1 text-xs font-semibold text-navy">
                        {offer.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-semibold text-navy">
                      {offer.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-text">
                      {offer.description}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-border pt-4">
                    <a
                      href="#partner-form"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:underline"
                    >
                      Request a Quote
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 5-Step Agency Workflow with scroll-linked progress */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SplitHeading
              as="h2"
              text="5-Step Agency Workflow"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 text-base text-slate-text">
                Designed for clean handoffs, consistent quality review, and predictable turnaround.
              </p>
            </Reveal>
          </div>

          <StepTimeline steps={AGENCY_WORKFLOW} variant="horizontal" />
        </div>
      </section>

      {/* Partner Inquiry Form */}
      <section
        id="partner-form"
        className="scroll-mt-24 border-t border-border bg-light-section py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-navy px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                Request a Partner Quote
              </span>
              <SplitHeading
                as="h2"
                text="Partner With FixMyScore.pro"
                showAccentBar
                className="mt-4 font-heading text-2xl font-bold text-navy sm:text-3xl"
              />
              <p className="mt-4 text-base leading-relaxed text-slate-text">
                Tell us about your organization, monthly volume, and the documentation services you
                need. We&apos;ll prepare a custom quote and workflow recommendation.
              </p>

              <div className="mt-6 space-y-4 rounded-2xl border border-border bg-white p-6">
                <div className="flex items-start gap-3">
                  <Layers className="mt-0.5 h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-navy">
                      Optional White-Label Delivery
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-text">
                      Keep your agency&apos;s branding front and center. White-label documentation is
                      available whenever your workflow requires it.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-navy">
                      Compliance-First Documentation
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-text">
                      Every B2B file relies strictly on accurate, genuine client circumstances, with no
                      shortcuts or fabricated claims.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
              <PartnerForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
