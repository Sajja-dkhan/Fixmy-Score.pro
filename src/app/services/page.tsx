import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { RisingArrowMotif } from "@/components/ui/RisingArrowMotif";
import { ServicesCatalogTabs } from "@/components/services/ServicesCatalogTabs";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { FloatingLoop } from "@/components/motion/FloatingLoop";
import { AnimatedShieldSvg } from "@/components/motion/AnimatedSvgs";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore individual credit repair assistance and B2B credit documentation services from FixMyScore.pro. Request a quote for your tailored scope.",
};

export default function ServicesPage() {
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
                Individual &amp; Agency Solutions
              </span>
            </Reveal>
            <SplitHeading
              as="h1"
              immediate
              text="Our Credit Repair & Documentation Services"
              className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl"
            />
            <Reveal immediate delay={0.2}>
              <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
                Focused, fact-based credit services tailored for individuals seeking personal support
                and companies or agencies scaling compliant documentation workflows.
              </p>
            </Reveal>
            <StaggerGroup immediate staggerDelay={0.08} className="mt-8 flex flex-col gap-3.5 sm:flex-row">
              <StaggerItem y={10}>
                <Link
                  href="/credit-repair#consultation-form"
                  className="btn-fintech-primary group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover sm:w-auto"
                >
                  Free Individual Consultation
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
                  Request a Business Quote
                </Link>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Interactive Tabs + Service Grids */}
      <ServicesCatalogTabs />

      {/* Genuine Information & Compliance Notice */}
      <section className="bg-navy py-14 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/15 bg-deep-navy/70 p-7 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-orange">
                  <AnimatedShieldSvg className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="font-heading text-lg font-bold text-orange">
                    Compliance &amp; Genuine Information Standard
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                    {SITE_CONFIG.accuracyNotice} {SITE_CONFIG.disclaimer}
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="btn-fintech-primary inline-flex shrink-0 items-center gap-2 rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-navy hover:bg-orange-hover"
              >
                <ShieldCheck className="h-4 w-4 sr-only" aria-hidden="true" />
                Contact Our Team
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
