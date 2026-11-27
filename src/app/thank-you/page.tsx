import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ThankYouDetails } from "@/components/thank-you/ThankYouDetails";
import { AnimatedCheckSvg } from "@/components/motion/AnimatedSvgs";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Your inquiry has been received by FixMyScore.pro.",
};

export default function ThankYouPage() {
  return (
    <section className="bg-light-section py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-orange">
            <AnimatedCheckSvg className="h-9 w-9" immediate />
          </div>

          <Suspense
            fallback={
              <div className="mt-6">
                <h1 className="font-heading text-3xl font-bold text-navy">
                  Thank You for Reaching Out
                </h1>
                <p className="mt-3 text-base text-slate-text">
                  We have received your submission and our team will follow up shortly.
                </p>
              </div>
            }
          >
            <ThankYouDetails />
          </Suspense>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="btn-fintech-primary group inline-flex items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-navy hover:bg-orange-hover"
            >
              Return to Home
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/services"
              className="btn-fintech-outline inline-flex items-center justify-center gap-2 rounded-lg border-2 border-navy px-6 py-3 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
