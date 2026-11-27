import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-light-section py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-white p-8 shadow-sm sm:p-12">
          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-orange">
            <Compass className="h-8 w-8" aria-hidden="true" />
          </div>
          <p className="mt-6 font-heading text-sm font-bold uppercase tracking-widest text-navy">
            Error 404
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-text">
            The page you are looking for may have moved or does not exist. Let&apos;s get you back
            on track.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-orange-hover"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-lg border-2 border-navy px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
            >
              Explore Our Services
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-light-section px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
