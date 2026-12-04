import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  MessageSquareText,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { FaqAccordion } from "@/components/credit-repair/FaqAccordion";
import { RisingArrowMotif } from "@/components/ui/RisingArrowMotif";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { TiltCard } from "@/components/motion/TiltCard";
import { AnimatedIcon } from "@/components/motion/AnimatedIcon";
import { StepTimeline } from "@/components/motion/StepTimeline";
import { DrawLine } from "@/components/motion/DrawLine";
import { FloatingLoop } from "@/components/motion/FloatingLoop";
import { CREDIT_REPAIR_FAQS, INDIVIDUAL_SERVICES } from "@/data/site";

export const metadata: Metadata = {
  title: "Individual Credit Repair Assistance",
  description:
    "Personalized credit report review, dispute documentation, and honest guidance for individuals across the USA. Request a free consultation.",
};

const WHO_ITS_FOR = [
  "Individuals preparing for major financing milestones who want accurate, error-free credit reports.",
  "Consumers noticing unfamiliar accounts, duplicate collections, or inconsistent balance reporting.",
  "People dealing with unauthorized hard inquiries or legitimate identity theft events requiring structured documentation.",
  "Anyone seeking organized guidance rather than guesswork or exaggerated promises.",
] as const;

const STEP_BY_STEP = [
  {
    step: "1",
    title: "Free Consultation Request",
    description:
      "Submit your contact details, state, and a brief overview of your situation so we can schedule your initial review.",
  },
  {
    step: "2",
    title: "Report Audit & Goal Alignment",
    description:
      "We review your credit reporting concerns and walk through which entries appear inaccurate, incomplete, or unverifiable.",
  },
  {
    step: "3",
    title: "Tailored Documentation Preparation",
    description:
      "We prepare fact-based dispute letters, validation requests, and identity theft packets grounded strictly in your genuine circumstances.",
  },
  {
    step: "4",
    title: "Response Tracking & Next Steps",
    description:
      "As updates arrive, we keep your file organized and outline clear, realistic next steps for your ongoing credit journey.",
  },
] as const;

export default function CreditRepairPage() {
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
                For Individuals (B2C)
              </span>
            </Reveal>
            <SplitHeading
              as="h1"
              immediate
              text="Honest, Structured Credit Repair Assistance"
              className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl"
            />
            <Reveal immediate delay={0.2}>
              <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
                We help individuals across the United States review credit reports, identify genuine
                reporting inaccuracies, and prepare organized dispute documentation, without hype or
                empty guarantees.
              </p>
            </Reveal>
            <StaggerGroup immediate staggerDelay={0.08} className="mt-8 flex flex-col gap-3.5 sm:flex-row">
              <StaggerItem y={10}>
                <a
                  href="#consultation-form"
                  className="btn-fintech-primary group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover sm:w-auto"
                >
                  Book Your Free Consultation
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
                  How the Process Works
                </Link>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <AnimatedIcon className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-orange">
                <UserCheck className="h-6 w-6" aria-hidden="true" />
              </AnimatedIcon>
              <SplitHeading
                as="h2"
                text="Who This Service Is Built For"
                showAccentBar
                className="mt-4 font-heading text-2xl font-bold text-navy sm:text-3xl"
              />
              <p className="mt-4 text-base leading-relaxed text-slate-text">
                Credit reports can contain reporting mistakes, outdated balances, or unfamiliar
                entries. Our individual assistance is designed for consumers who want an organized,
                compliant approach to reviewing and addressing them.
              </p>
            </Reveal>
            <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {WHO_ITS_FOR.map((point) => (
                <StaggerItem key={point}>
                  <TiltCard className="flex h-full items-start gap-3 rounded-2xl border border-border bg-light-section p-5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-slate-text">{point}</p>
                  </TiltCard>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* 7 Individual Services */}
      <section className="border-y border-border bg-light-section py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SplitHeading
              as="h2"
              text="7 Individual Credit Repair & Documentation Services"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 text-base text-slate-text">
                Every service is tailored to your genuine file after consultation. Request a quote
                based on your specific scope.
              </p>
            </Reveal>
          </div>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDIVIDUAL_SERVICES.map((service, index) => (
              <StaggerItem key={service.title}>
                <TiltCard className="flex h-full flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-sm">
                  <div>
                    <div className="flex items-center justify-between">
                      <AnimatedIcon className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy font-heading text-xs font-bold text-orange">
                        0{index + 1}
                      </AnimatedIcon>
                      <FileSearch
                        className="h-5 w-5 text-navy/35 transition-transform duration-300 group-hover:scale-110 group-hover:text-navy"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-semibold text-navy">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-text">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-border pt-4">
                    <a
                      href="#consultation-form"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy hover:underline"
                    >
                      Request a Quote
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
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

      {/* Step-by-Step Timeline + Honest Expectations Box */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SplitHeading
              as="h2"
              text="Step-by-Step Individual Process"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 text-base text-slate-text">
                A transparent workflow focused on accuracy, clarity, and steady documentation
                follow-through.
              </p>
            </Reveal>
          </div>

          <StepTimeline steps={STEP_BY_STEP} variant="vertical" />

          {/* Honest Expectations Box with drawing orange left border */}
          <Reveal direction="left" distance={22} className="mt-14">
            <div className="relative overflow-hidden rounded-2xl border border-navy bg-navy p-7 text-white sm:p-9">
              <DrawLine
                orientation="vertical"
                className="absolute bottom-0 left-0 top-0 w-1.5"
              />
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
                <AnimatedIcon className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-deep-navy text-orange">
                  <AlertTriangle className="h-6 w-6" aria-hidden="true" />
                </AnimatedIcon>
                <div>
                  <h2 className="font-heading text-xl font-bold text-orange sm:text-2xl">
                    Honest Expectations: What You Should Know Upfront
                  </h2>
                  <div className="mt-3 grid grid-cols-1 gap-4 text-sm leading-relaxed text-white/90 md:grid-cols-2">
                    <div className="rounded-xl border border-white/15 bg-deep-navy/60 p-4">
                      <h3 className="font-heading font-semibold text-white">
                        No Outcome or Score Guarantees
                      </h3>
                      <p className="mt-1.5 text-white/85">
                        No legitimate credit service can guarantee specific score increases or the
                        removal of any specific account. Results depend on your individual credit
                        history and bureau/creditor verification outcomes.
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-deep-navy/60 p-4">
                      <h3 className="font-heading font-semibold text-white">
                        Accurate Items Cannot Be Legally Removed
                      </h3>
                      <p className="mt-1.5 text-white/85">
                        Accurate, timely, and verifiable negative items generally remain on a credit
                        report for the lawful reporting period and cannot be legally erased. Our work
                        focuses strictly on inaccurate, incomplete, outdated, or unverifiable entries.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Free Consultation Offer & Form */}
      <section
        id="consultation-form"
        className="scroll-mt-24 border-y border-border bg-light-section py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-navy px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange">
                Free Consultation Offer
              </span>
              <SplitHeading
                as="h2"
                text="Request Your Free Individual Consultation"
                showAccentBar
                className="mt-4 font-heading text-2xl font-bold text-navy sm:text-3xl"
              />
              <p className="mt-4 text-base leading-relaxed text-slate-text">
                Speak with our team about your credit concerns with zero obligation. We review your
                goals, answer your questions honestly, and outline a tailored Request a Quote scope
                if our documentation services fit your needs.
              </p>

              <div className="mt-6 space-y-4 rounded-2xl border border-border bg-white p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-navy">
                      Confidential &amp; Fact-Based Review
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-text">
                      Your intake details are used solely to understand your goals and determine
                      appropriate assistance.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageSquareText
                    className="mt-0.5 h-5 w-5 shrink-0 text-navy"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-navy">
                      Clear Next Steps, No Pressure
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-text">
                      We provide straightforward explanations of what is realistic before you commit
                      to anything.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
              <ConsultationForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SplitHeading
              as="h2"
              text="Frequently Asked Questions"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 text-base text-slate-text">
                Clear answers about our individual credit repair assistance and compliance standards.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="mt-10">
            <FaqAccordion items={CREDIT_REPAIR_FAQS} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
