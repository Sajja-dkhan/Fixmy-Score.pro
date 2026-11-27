import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { RisingArrowMotif } from "@/components/ui/RisingArrowMotif";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { FloatingLoop } from "@/components/motion/FloatingLoop";

export const metadata: Metadata = {
  title: "Articles & Credit Education Resources",
  description:
    "Credit education guides and documentation resources from FixMyScore.pro.",
};

export default function ArticlesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy bg-navy-grid text-white">
        <FloatingLoop amplitude={6} duration={6.5} className="pointer-events-none absolute -right-10 bottom-0">
          <RisingArrowMotif className="h-64 w-80 text-white opacity-60" />
        </FloatingLoop>
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <Reveal immediate>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-deep-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">
                Resources
              </span>
            </Reveal>
            <SplitHeading
              as="h1"
              immediate
              text="Articles & Credit Education"
              className="mt-5 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl"
            />
            <Reveal immediate delay={0.2}>
              <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
                Educational guides on credit report reviews, dispute documentation, and agency
                compliance best practices.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-light-section py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal className="rounded-2xl border border-border bg-white p-8 text-center shadow-sm sm:p-10">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-orange">
              <BookOpen className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-heading text-2xl font-bold text-navy">
              Credit Education Library Coming Soon
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-text sm:text-base">
              We are preparing educational articles covering credit reporting fundamentals,
              documentation checklists, and identity theft report workflows.
            </p>
            <p className="mt-3 rounded-lg border border-border bg-light-section px-3 py-2 text-xs text-slate-text/80">
              TODO: Publish reviewed credit education articles here.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/faq"
                className="btn-fintech-primary group inline-flex items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-navy hover:bg-orange-hover"
              >
                Browse FAQs
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/how-it-works"
                className="btn-fintech-outline inline-flex items-center justify-center rounded-lg border-2 border-navy px-6 py-3 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
              >
                How It Works
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
