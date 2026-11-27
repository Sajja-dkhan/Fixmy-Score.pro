import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { Reveal } from "@/components/motion/Reveal";
import { BackToTop } from "@/components/motion/BackToTop";

export function Footer() {
  return (
    <footer className="relative border-t border-navy/20 bg-deep-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <StaggerGroup className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <StaggerItem className="space-y-4 lg:col-span-1">
            <p className="font-heading text-base font-semibold text-orange">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm leading-relaxed text-white/80">
              US-based credit repair assistance and structured credit documentation services for
              individuals, companies, and partner agencies.
            </p>
          </StaggerItem>

          {/* Navigation column */}
          <StaggerItem>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-orange">
              Navigation
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/85 transition-colors hover:text-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Resources & Quick Actions column */}
          <StaggerItem>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-orange">
              Resources &amp; Actions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <Link href="/pricing" className="transition-colors hover:text-orange">
                  Pricing &amp; Written Terms
                </Link>
              </li>
              <li>
                <Link href="/faq" className="transition-colors hover:text-orange">
                  Frequently Asked Questions (FAQ)
                </Link>
              </li>
              <li>
                <Link href="/articles" className="transition-colors hover:text-orange">
                  Resources &amp; Articles
                </Link>
              </li>
              <li>
                <Link
                  href="/credit-repair#consultation-form"
                  className="transition-colors hover:text-orange"
                >
                  Free Individual Consultation
                </Link>
              </li>
              <li>
                <Link
                  href="/business-solutions#partner-form"
                  className="transition-colors hover:text-orange"
                >
                  Request a B2B / Agency Quote
                </Link>
              </li>
            </ul>
          </StaggerItem>

          {/* Placeholder Contact column */}
          <StaggerItem>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-orange">
              Contact Details
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.hours}</span>
              </li>
            </ul>
          </StaggerItem>
        </StaggerGroup>

        {/* Disclaimer & bottom bar */}
        <Reveal delay={0.1} className="mt-12 rounded-xl border border-white/15 bg-navy/70 p-4 sm:p-5">
          <p className="text-xs leading-relaxed text-white/90 sm:text-sm">
            <strong className="font-semibold text-orange">Important Disclosure:</strong>{" "}
            {SITE_CONFIG.disclaimer}
          </p>
        </Reveal>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row sm:items-center">
          <p>&copy; 2026 {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p>Serving Individuals, Companies, and Agencies Across the United States.</p>
        </div>
      </div>

      <BackToTop />
    </footer>
  );
}
