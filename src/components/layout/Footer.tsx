import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { BackToTop } from "@/components/motion/BackToTop";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-deep-navy text-white">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 sm:pt-16 lg:px-8">
        <StaggerGroup className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
          {/* Brand column */}
          <StaggerItem className="space-y-4 md:col-span-12 lg:col-span-4">
            <div className="inline-flex items-center gap-2">
              <span className="font-heading text-xl font-bold tracking-tight text-white">
                FixMyScore<span className="text-orange">.pro</span>
              </span>
            </div>
            <div aria-hidden="true" className="h-1 w-12 rounded-full bg-orange" />
            <p className="font-heading text-base font-semibold leading-snug text-orange">
              {SITE_CONFIG.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              US-based credit repair assistance and structured credit documentation services for
              individuals, companies, and partner agencies.
            </p>
          </StaggerItem>

          {/* Navigation column (2-column balanced sub-grid) */}
          <StaggerItem className="md:col-span-6 lg:col-span-4">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-widest text-orange">
              Navigation
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block text-sm text-white/85 transition-colors hover:text-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Contact Details column */}
          <StaggerItem className="md:col-span-6 lg:col-span-4">
            <div className="rounded-2xl border border-white/10 bg-navy/50 p-6">
              <h2 className="font-heading text-xs font-semibold uppercase tracking-widest text-orange">
                Contact Details
              </h2>
              <ul className="mt-4 space-y-3.5 text-sm text-white/85">
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-deep-navy text-orange">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="pt-1 transition-colors hover:text-orange"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-deep-navy text-orange">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="pt-1">{SITE_CONFIG.contact.phone}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-deep-navy text-orange">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed">{SITE_CONFIG.contact.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-deep-navy text-orange">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="pt-1">{SITE_CONFIG.contact.hours}</span>
                </li>
              </ul>
            </div>
          </StaggerItem>
        </StaggerGroup>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row sm:items-center">
          <p>&copy; 2026 {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p>Serving Individuals, Companies, and Agencies Across the United States.</p>
        </div>
      </div>

      <BackToTop />
    </footer>
  );
}
