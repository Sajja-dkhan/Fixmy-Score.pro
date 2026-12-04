import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ClipboardList,
  FileCheck2,
  FileText,
  Layers,
  MapPin,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { HowItWorksTabs } from "@/components/home/HowItWorksTabs";
import { HomeHeroGraphic } from "@/components/home/HomeHeroGraphic";
import { RisingArrowMotif } from "@/components/ui/RisingArrowMotif";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { TiltCard } from "@/components/motion/TiltCard";
import { AnimatedIcon } from "@/components/motion/AnimatedIcon";
import { AnimatedCheckSvg, AnimatedShieldSvg } from "@/components/motion/AnimatedSvgs";
import { FloatingLoop } from "@/components/motion/FloatingLoop";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import {
  BUSINESS_SERVICES,
  INDIVIDUAL_SERVICES,
  WHY_CHOOSE_ITEMS,
} from "@/data/site";

const WHY_ICONS = {
  Layers,
  FileCheck2,
  ShieldCheck,
  ClipboardList,
  Building2,
  MapPin,
} as const;

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy bg-navy-grid text-white">
        {/* Slow drifting ambient shapes (transform-only radial glow, low opacity) */}
        <div
          aria-hidden="true"
          className="animate-blob-a pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,105,0,0.16) 0%, transparent 70%)" }}
        />
        <div
          aria-hidden="true"
          className="animate-blob-b pointer-events-none absolute -bottom-24 right-1/4 h-[26rem] w-[26rem] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.16) 0%, transparent 70%)" }}
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal immediate duration={0.45}>
                <span className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">
                  Nationwide Credit Repair &amp; Documentation Support
                </span>
              </Reveal>

              <SplitHeading
                as="h1"
                text="Your Credit. Your Future. Your Next Move."
                immediate
                wordStagger={0.08}
                className="mt-6 font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]"
              />

              <p className="animate-hero-sub mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                Professional Credit Repair Assistance and Credit Documentation Services for
                Individuals, Companies, and Agencies Across the USA.
              </p>

              <StaggerGroup
                immediate
                staggerDelay={0.08}
                className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
              >
                <StaggerItem y={12}>
                  <div className="relative inline-flex w-full sm:w-auto">
                    <span
                      aria-hidden="true"
                      className="hero-cta-pulse-ring pointer-events-none absolute inset-0 rounded-lg border-2 border-orange"
                    />
                    <Link
                      href="/credit-repair#consultation-form"
                      className="btn-fintech-primary group relative inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover sm:w-auto"
                    >
                      Get Started
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </StaggerItem>
                <StaggerItem y={12}>
                  <Link
                    href="/services"
                    className="btn-fintech-outline inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 sm:w-auto"
                  >
                    Explore Our Services
                  </Link>
                </StaggerItem>
                <StaggerItem y={12}>
                  <Link
                    href="/business-solutions#partner-form"
                    className="btn-fintech-outline inline-flex w-full items-center justify-center gap-2 rounded-lg border border-orange/70 px-6 py-3.5 text-sm font-semibold text-orange hover:bg-orange hover:text-navy sm:w-auto"
                  >
                    Partner With Us
                  </Link>
                </StaggerItem>
              </StaggerGroup>
            </div>

            <div className="lg:col-span-5">
              <HomeHeroGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* Audience Split Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SplitHeading
              as="h2"
              text="Tailored Support for Every Path"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 text-base text-slate-text">
                Choose the dedicated track built around your personal goals or your agency&apos;s
                operational workflow.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Individual Card (slides from left) */}
            <Reveal direction="left" distance={24}>
              <TiltCard className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-gradient-to-br from-white to-light-section/40 p-8 shadow-sm transition-colors duration-300 hover:to-light-section">
                <div>
                  <AnimatedIcon className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-orange">
                    <UserCheck className="h-6 w-6" aria-hidden="true" />
                  </AnimatedIcon>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-text/75">
                    For Individuals (B2C)
                  </p>
                  <h3 className="mt-1.5 font-heading text-2xl font-bold text-navy">
                    Personal Credit Repair Assistance
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-text sm:text-base">
                    Organized credit report audits, dispute documentation for inaccurate or
                    unverifiable items, and transparent guidance with zero unrealistic promises.
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-slate-text">
                    <li className="flex items-start gap-2.5">
                      <AnimatedCheckSvg className="mt-0.5 h-4 w-4 shrink-0 text-navy" delay={0.05} />
                      <span>7 focused individual credit review &amp; documentation services</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <AnimatedCheckSvg className="mt-0.5 h-4 w-4 shrink-0 text-navy" delay={0.12} />
                      <span>Free initial consultation to review your goals</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <AnimatedCheckSvg className="mt-0.5 h-4 w-4 shrink-0 text-navy" delay={0.19} />
                      <span>Honest, compliance-first expectations from day one</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-8">
                  <Link
                    href="/credit-repair"
                    className="btn-fintech-primary group inline-flex items-center gap-2.5 rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-navy hover:bg-orange-hover"
                  >
                    <span>Explore Individual Credit Repair</span>
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-navy/10 transition-colors group-hover:bg-navy group-hover:text-orange">
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </div>
              </TiltCard>
            </Reveal>

            {/* Company / Agency Card (slides from right) */}
            <Reveal direction="right" distance={24}>
              <TiltCard
                navyGlow
                className="group flex h-full flex-col justify-between rounded-2xl border border-navy/20 bg-gradient-to-br from-navy to-deep-navy p-8 text-white shadow-sm"
              >
                <div>
                  <AnimatedIcon className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-deep-navy text-orange">
                    <Building2 className="h-6 w-6" aria-hidden="true" />
                  </AnimatedIcon>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-orange">
                    For Companies &amp; Agencies (B2B)
                  </p>
                  <h3 className="mt-1.5 font-heading text-2xl font-bold text-white">
                    Agency Credit Documentation Solutions
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                    Scalable back-office credit documentation, multi-report audits, bulk cycle
                    preparation, FTC Identity Theft Report assistance, and optional white-label
                    support.
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-white/90">
                    <li className="flex items-start gap-2.5">
                      <AnimatedCheckSvg className="mt-0.5 h-4 w-4 shrink-0 text-orange" delay={0.05} />
                      <span>10 modular B2B documentation &amp; workflow services</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <AnimatedCheckSvg className="mt-0.5 h-4 w-4 shrink-0 text-orange" delay={0.12} />
                      <span>Partnership, bulk, custom, and tailored agency packages</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <AnimatedCheckSvg className="mt-0.5 h-4 w-4 shrink-0 text-orange" delay={0.19} />
                      <span>Built strictly on verified, genuine client information</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-8">
                  <Link
                    href="/business-solutions"
                    className="btn-fintech-primary group inline-flex items-center gap-2.5 rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-navy hover:bg-orange-hover"
                  >
                    <span>Explore Business Solutions</span>
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-navy/10 transition-colors group-hover:bg-navy group-hover:text-orange">
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="border-y border-border bg-light-section py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SplitHeading
                as="h2"
                eyebrow="Services Overview"
                eyebrowClassName="text-xs font-semibold uppercase tracking-wider text-navy/75 mb-2"
                text="Comprehensive Credit Services Overview"
                showAccentBar
                className="font-heading text-2xl font-bold text-navy sm:text-3xl"
              />
              <Reveal delay={0.1}>
                <p className="mt-4 text-base text-slate-text">
                  From individual report audits to high-volume agency documentation cycles, every
                  engagement is tailored to your scope. Request a quote or book a consultation.
                </p>
              </Reveal>
            </div>
            <Link
              href="/services"
              className="btn-fintech-outline group inline-flex shrink-0 items-center gap-2 rounded-lg border-2 border-navy bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
            >
              View All Services
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* B2C overview card */}
            <Reveal>
              <TiltCard className="h-full rounded-2xl border border-border bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                  <div className="flex items-center gap-3">
                    <AnimatedIcon className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-orange">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </AnimatedIcon>
                    <h3 className="font-heading text-xl font-bold text-navy">
                      Individual Services
                    </h3>
                  </div>
                  <span className="rounded-full bg-light-section px-3 py-1 text-xs font-semibold text-navy">
                    Free Consultation
                  </span>
                </div>
                <StaggerGroup staggerDelay={0.07} className="mt-5 space-y-3">
                  {INDIVIDUAL_SERVICES.slice(0, 5).map((service, idx) => (
                    <StaggerItem key={service.title} y={10}>
                      <div className="flex items-start gap-2.5 text-sm text-slate-text">
                        <AnimatedCheckSvg
                          className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                          delay={idx * 0.05}
                        />
                        <span>{service.title}</span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                  <span className="text-xs font-medium text-slate-text/80">
                    Custom scope &bull; Request a Quote
                  </span>
                  <Link
                    href="/credit-repair"
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-navy/80"
                  >
                    See all 7 individual services
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </TiltCard>
            </Reveal>

            {/* B2B overview card */}
            <Reveal delay={0.1}>
              <TiltCard className="h-full rounded-2xl border border-border bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                  <div className="flex items-center gap-3">
                    <AnimatedIcon className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-orange">
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </AnimatedIcon>
                    <h3 className="font-heading text-xl font-bold text-navy">
                      Business &amp; Agency Services
                    </h3>
                  </div>
                  <span className="rounded-full bg-light-section px-3 py-1 text-xs font-semibold text-navy">
                    Request a Quote
                  </span>
                </div>
                <StaggerGroup staggerDelay={0.07} className="mt-5 space-y-3">
                  {BUSINESS_SERVICES.slice(0, 5).map((service, idx) => (
                    <StaggerItem key={service.title} y={10}>
                      <div className="flex items-start gap-2.5 text-sm text-slate-text">
                        <AnimatedCheckSvg
                          className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                          delay={idx * 0.05}
                        />
                        <span>{service.title}</span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                  <span className="text-xs font-medium text-slate-text/80">
                    White-label optional &bull; Bulk &amp; custom packages
                  </span>
                  <Link
                    href="/business-solutions"
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-navy/80"
                  >
                    See all 11 business services
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6 Why Choose Cards */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SplitHeading
              as="h2"
              text="Why Choose FixMyScore.pro"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 text-base text-slate-text">
                Built on documentation rigor, honest expectations, and structured execution for both
                consumers and partner organizations.
              </p>
            </Reveal>
          </div>

          <StaggerGroup
            staggerDelay={0.08}
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = WHY_ICONS[item.icon];
              return (
                <StaggerItem key={item.title}>
                  <TiltCard className="h-full rounded-2xl border border-border bg-white p-6 shadow-sm">
                    <AnimatedIcon
                      delay={idx * 0.04}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-orange"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </AnimatedIcon>
                    <h3 className="mt-4 font-heading text-lg font-semibold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-text">
                      {item.description}
                    </p>
                  </TiltCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* How It Works Summary with Tabs */}
      <section className="border-t border-border bg-light-section py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SplitHeading
              as="h2"
              text="How Our Process Works"
              showAccentBar
              accentAlign="center"
              className="font-heading text-2xl font-bold text-navy sm:text-3xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 text-base text-slate-text">
                Select your track below to preview how we move from initial review to organized
                documentation delivery.
              </p>
            </Reveal>
          </div>

          <HowItWorksTabs />
        </div>
      </section>

      {/* Compliance Trust Strip */}
      <section className="border-t border-border bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <StaggerGroup
            staggerDelay={0.08}
            className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-light-section px-6 py-5 sm:flex-row"
          >
            <StaggerItem className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-orange">
                <AnimatedShieldSvg className="h-5 w-5" pulseOnce />
              </span>
              <span className="text-sm font-semibold text-navy">
                Fact-Based Documentation &bull; Clear Written Terms &bull; Nationwide US Support
              </span>
            </StaggerItem>
            <StaggerItem className="flex items-center gap-4 text-xs font-medium text-slate-text">
              <Link href="/pricing" className="underline decoration-orange underline-offset-4 hover:text-navy">
                View Pricing Terms
              </Link>
              <Link href="/faq" className="underline decoration-orange underline-offset-4 hover:text-navy">
                Read FAQs
              </Link>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="relative overflow-hidden bg-navy bg-navy-grid py-16 text-white sm:py-20">
        <ParallaxLayer offset={18} className="pointer-events-none absolute -left-8 bottom-0">
          <FloatingLoop amplitude={6} duration={7}>
            <RisingArrowMotif className="h-56 w-72 text-white opacity-40" />
          </FloatingLoop>
        </ParallaxLayer>
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <SplitHeading
            as="h2"
            text="Looking for Professional Credit Support?"
            className="font-heading text-2xl font-bold text-white sm:text-4xl"
          />
          <Reveal delay={0.15}>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">
              Whether you are an individual requesting a free consultation or a company seeking
              dependable credit documentation capacity, we are ready to review your goals.
            </p>
          </Reveal>
          <StaggerGroup
            staggerDelay={0.08}
            className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row"
          >
            <StaggerItem y={12}>
              <Link
                href="/credit-repair#consultation-form"
                className="btn-fintech-primary group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover sm:w-auto"
              >
                Get Started — Free Consultation
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </StaggerItem>
            <StaggerItem y={12}>
              <Link
                href="/business-solutions#partner-form"
                className="btn-fintech-outline inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 sm:w-auto"
              >
                Partner With Us — Request a Quote
              </Link>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
