import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactTabsPanel } from "@/components/contact/ContactTabsPanel";
import { RisingArrowMotif } from "@/components/ui/RisingArrowMotif";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { TiltCard } from "@/components/motion/TiltCard";
import { FloatingLoop } from "@/components/motion/FloatingLoop";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact FixMyScore.pro for individual credit repair consultations, B2B credit documentation quotes, or general questions.",
};

const CONTACT_CARDS = [
  { label: "General Support", value: SITE_CONFIG.contact.email, icon: Mail },
  { label: "Business Partnerships", value: SITE_CONFIG.contact.partnershipsEmail, icon: Mail },
  { label: "Phone", value: SITE_CONFIG.contact.phone, icon: Phone },
  { label: "Mailing Address", value: SITE_CONFIG.contact.address, icon: MapPin },
  { label: "Business Hours", value: SITE_CONFIG.contact.hours, icon: Clock },
] as const;

export default function ContactPage() {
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
                Get In Touch
              </span>
            </Reveal>
            <SplitHeading
              as="h1"
              immediate
              text="Contact FixMyScore.pro"
              className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl"
            />
            <Reveal immediate delay={0.2}>
              <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
                Have a question about individual credit repair assistance, agency documentation
                packages, or requesting a quote? Send us a message below or jump directly to the
                dedicated intake form for your track.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact Details + Tabbed Form */}
      <section className="bg-light-section py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Sidebar Info */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-7">
                <h2 className="font-heading text-xl font-bold text-navy">
                  Contact Information
                </h2>
                <p className="mt-2 text-xs text-slate-text/75">
                  Placeholder details marked TODO below should be updated before production launch.
                </p>

                <StaggerGroup staggerDelay={0.07} className="mt-6 space-y-3">
                  {CONTACT_CARDS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <StaggerItem key={item.label} y={10}>
                        <TiltCard className="flex items-start gap-3 rounded-xl border border-border/80 bg-light-section/60 p-3.5 text-sm text-slate-text">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy text-orange">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-semibold text-navy">{item.label}</p>
                            <p>{item.value}</p>
                          </div>
                        </TiltCard>
                      </StaggerItem>
                    );
                  })}
                </StaggerGroup>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="rounded-2xl border border-border bg-navy p-6 text-white">
                  <h3 className="font-heading text-lg font-semibold text-orange">
                    Direct Intake Forms
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">
                    Looking for a specific workflow? Use our tailored intake forms for faster routing:
                  </p>
                  <div className="mt-5 flex flex-col gap-3">
                    <Link
                      href="/credit-repair#consultation-form"
                      className="btn-fintech-primary group inline-flex items-center justify-between rounded-lg bg-orange px-4 py-2.5 text-sm font-semibold text-navy hover:bg-orange-hover"
                    >
                      <span>Individual Free Consultation</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href="/business-solutions#partner-form"
                      className="btn-fintech-outline group inline-flex items-center justify-between rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
                    >
                      <span>Partner &amp; Agency Quote Form</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Tabbed Form */}
            <Reveal delay={0.08} className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
              <h2 className="font-heading text-2xl font-bold text-navy">
                Send Us a Message
              </h2>
              <p className="mt-2 mb-6 text-sm text-slate-text">
                Select Individual or Agency below and complete the form. Our team will follow up promptly.
              </p>
              <ContactTabsPanel />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
