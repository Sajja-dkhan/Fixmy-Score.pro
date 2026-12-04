import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, FileCheck2, Handshake, ShieldCheck } from "lucide-react";
import { RisingArrowMotif } from "@/components/ui/RisingArrowMotif";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { TiltCard } from "@/components/motion/TiltCard";
import { AnimatedIcon } from "@/components/motion/AnimatedIcon";
import { FloatingLoop } from "@/components/motion/FloatingLoop";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about FixMyScore.pro, our mission, compliance-first approach, and commitment to serving US individuals, companies, and agencies with honest credit documentation.",
};

const CORE_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Transparency First",
    description:
      "We speak plainly about what credit documentation can and cannot achieve. We never promise guaranteed score increases or overnight deletions.",
  },
  {
    icon: FileCheck2,
    title: "Genuine Circumstances Only",
    description:
      "Every credit dispute, audit summary, and FTC Identity Theft Report documentation packet is prepared strictly from accurate, verified facts.",
  },
  {
    icon: Handshake,
    title: "Built for Individuals & Partners",
    description:
      "Whether helping an individual navigate their personal credit file or supporting a growing agency's back-office operations, we bring consistency to every case.",
  },
  {
    icon: Compass,
    title: "Structured Nationwide Focus",
    description:
      "Serving clients and partner organizations across all 50 US states with organized intake, clear documentation, and responsive communication.",
  },
] as const;

export default function AboutPage() {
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
                About FixMyScore.pro
              </span>
            </Reveal>
            <SplitHeading
              as="h1"
              immediate
              text="Your Credit. Your Future. Our Commitment."
              className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl"
            />
            <Reveal immediate delay={0.2}>
              <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
                FixMyScore.pro is a US credit repair assistance and credit documentation company
                dedicated to providing honest guidance for individuals and dependable operational
                support for partner agencies.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Approach */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SplitHeading
                as="h2"
                text="Raising the Standard for Credit Documentation"
                showAccentBar
                className="font-heading text-2xl font-bold text-navy sm:text-3xl"
              />
              <StaggerGroup staggerDelay={0.1} className="mt-5 space-y-4">
                <StaggerItem>
                  <p className="text-base leading-relaxed text-slate-text">
                    Too often, consumers and businesses encounter inflated claims, confusing paperwork,
                    and rigid one-size-fits-all templates. FixMyScore.pro was created to offer a more
                    grounded, disciplined alternative.
                  </p>
                </StaggerItem>
                <StaggerItem>
                  <p className="text-base leading-relaxed text-slate-text">
                    For individuals, we focus on helping you understand what appears on your reports,
                    organizing documentation around inaccurate or unverifiable items, and setting clear
                    expectations from the start. For companies and agencies, we deliver dependable
                    documentation preparation, including optional white-label support and FTC Identity
                    Theft Report assistance, built around verified client information.
                  </p>
                </StaggerItem>
              </StaggerGroup>
            </div>
            <Reveal delay={0.12} className="rounded-2xl border border-border bg-light-section p-7 lg:col-span-6">
              <h3 className="font-heading text-xl font-bold text-navy">
                What Guides Every File We Touch
              </h3>
              <StaggerGroup staggerDelay={0.08} className="mt-5 space-y-4 text-sm leading-relaxed text-slate-text">
                <StaggerItem>
                  <TiltCard hoverLift className="rounded-xl border border-border bg-white p-4">
                    <strong className="font-semibold text-navy">Not a Law Firm:</strong>{" "}
                    {SITE_CONFIG.disclaimer}
                  </TiltCard>
                </StaggerItem>
                <StaggerItem>
                  <TiltCard hoverLift className="rounded-xl border border-border bg-white p-4">
                    <strong className="font-semibold text-navy">Fact-First Policy:</strong>{" "}
                    {SITE_CONFIG.accuracyNotice}
                  </TiltCard>
                </StaggerItem>
                <StaggerItem>
                  <TiltCard hoverLift className="rounded-xl border border-border bg-white p-4">
                    <strong className="font-semibold text-navy">Custom Scoping:</strong> Every
                    individual or business engagement is scoped transparently. Request a quote or book a
                    free consultation to get started.
                  </TiltCard>
                </StaggerItem>
              </StaggerGroup>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4 Core Pillars with spin-in icons */}
      <section className="border-y border-border bg-light-section py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SplitHeading
              as="h2"
              text="Our Core Principles"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 text-base text-slate-text">
                Consistent standards across both consumer consultations and B2B agency workflows.
              </p>
            </Reveal>
          </div>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {CORE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title}>
                  <TiltCard className="h-full rounded-2xl border border-border bg-white p-6 shadow-sm">
                    <AnimatedIcon
                      spinIn
                      delay={idx * 0.06}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-orange"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </AnimatedIcon>
                    <h3 className="mt-4 font-heading text-lg font-semibold text-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-text">
                      {pillar.description}
                    </p>
                  </TiltCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-navy py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <SplitHeading
            as="h2"
            text="Ready to Discuss Your Credit Goals or Agency Needs?"
            className="font-heading text-2xl font-bold text-white sm:text-3xl"
          />
          <Reveal delay={0.12}>
            <p className="mt-3 text-base text-white/85">
              Reach out for a free individual consultation or request a customized B2B documentation
              quote.
            </p>
          </Reveal>
          <StaggerGroup staggerDelay={0.08} className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
            <StaggerItem y={10}>
              <Link
                href="/credit-repair#consultation-form"
                className="btn-fintech-primary group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover sm:w-auto"
              >
                Get Started (Individuals)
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
                Partner With Us (Business)
              </Link>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
