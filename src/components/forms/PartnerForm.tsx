"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import {
  MONTHLY_VOLUMES,
  PARTNER_SERVICE_OPTIONS,
  partnerSchema,
} from "@/lib/validations";
import {
  AccuracyNoticeBanner,
  FieldErrorText,
  FINTECH_INPUT_CLASS,
  FormErrorBanner,
  FormSuccessState,
} from "./FormShared";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

type FieldErrors = Partial<
  Record<
    | "company"
    | "contact"
    | "email"
    | "website"
    | "servicesNeeded"
    | "monthlyVolume"
    | "message"
    | "consent",
    string
  >
>;

export function PartnerForm() {
  const router = useRouter();
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [servicesNeeded, setServicesNeeded] = useState<string[]>([]);
  const [monthlyVolume, setMonthlyVolume] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [companyFaxHp, setCompanyFaxHp] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  function toggleService(service: string) {
    setServicesNeeded((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const payload = {
      company,
      contact,
      email,
      website,
      servicesNeeded,
      monthlyVolume,
      message,
      consent,
      company_fax_hp: companyFaxHp,
    };

    const parsed = partnerSchema.safeParse(payload);
    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      setErrors({
        company: flattened.company?.[0],
        contact: flattened.contact?.[0],
        email: flattened.email?.[0],
        website: flattened.website?.[0],
        servicesNeeded: flattened.servicesNeeded?.[0],
        monthlyVolume: flattened.monthlyVolume?.[0],
        message: flattened.message?.[0],
        consent: flattened.consent?.[0],
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const result = await response.json();
      if (!response.ok || !result.ok) {
        if (result.errors) {
          setErrors({
            company: result.errors.company?.[0],
            contact: result.errors.contact?.[0],
            email: result.errors.email?.[0],
            website: result.errors.website?.[0],
            servicesNeeded: result.errors.servicesNeeded?.[0],
            monthlyVolume: result.errors.monthlyVolume?.[0],
            message: result.errors.message?.[0],
            consent: result.errors.consent?.[0],
          });
        }
        setServerError(result.message || "Unable to submit your partnership inquiry.");
        setIsSubmitting(false);
        return;
      }

      setIsSuccess(true);
      window.setTimeout(() => {
        router.push("/thank-you?type=partner");
      }, 650);
    } catch {
      setServerError("A network error occurred while submitting your inquiry. Please try again.");
      setIsSubmitting(false);
    }
  }

  if (isSuccess) {
    return (
      <FormSuccessState
        title="Partner Inquiry Submitted"
        message="Redirecting you to your confirmation page..."
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <StaggerGroup staggerDelay={0.05} className="space-y-5">
        <StaggerItem>
          <AccuracyNoticeBanner />
        </StaggerItem>
        <FormErrorBanner message={serverError} />

        {/* Honeypot field hidden from human users */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="partner-company-fax-hp">Leave this field empty</label>
          <input
            id="partner-company-fax-hp"
            name="company_fax_hp"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={companyFaxHp}
            onChange={(e) => setCompanyFaxHp(e.target.value)}
          />
        </div>

        <StaggerItem className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="partner-company" className="block text-sm font-semibold text-navy">
              Company or Agency Name <span className="text-red-700">*</span>
            </label>
            <input
              id="partner-company"
              name="company"
              type="text"
              autoComplete="organization"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              aria-invalid={Boolean(errors.company)}
              aria-describedby={errors.company ? "partner-company-error" : undefined}
              className={FINTECH_INPUT_CLASS}
              placeholder="Apex Credit Advisory LLC"
            />
            <FieldErrorText id="partner-company-error" message={errors.company} />
          </div>

          <div>
            <label htmlFor="partner-contact" className="block text-sm font-semibold text-navy">
              Primary Contact Name <span className="text-red-700">*</span>
            </label>
            <input
              id="partner-contact"
              name="contact"
              type="text"
              autoComplete="name"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              aria-invalid={Boolean(errors.contact)}
              aria-describedby={errors.contact ? "partner-contact-error" : undefined}
              className={FINTECH_INPUT_CLASS}
              placeholder="Morgan Rivera"
            />
            <FieldErrorText id="partner-contact-error" message={errors.contact} />
          </div>

          <div>
            <label htmlFor="partner-email" className="block text-sm font-semibold text-navy">
              Business Email <span className="text-red-700">*</span>
            </label>
            <input
              id="partner-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "partner-email-error" : undefined}
              className={FINTECH_INPUT_CLASS}
              placeholder="morgan@apexadvisory.com"
            />
            <FieldErrorText id="partner-email-error" message={errors.email} />
          </div>

          <div>
            <label htmlFor="partner-website" className="block text-sm font-semibold text-navy">
              Company Website <span className="text-xs font-normal text-slate-text/70">(Optional)</span>
            </label>
            <input
              id="partner-website"
              name="website"
              type="url"
              autoComplete="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              aria-invalid={Boolean(errors.website)}
              aria-describedby={errors.website ? "partner-website-error" : undefined}
              className={FINTECH_INPUT_CLASS}
              placeholder="https://apexadvisory.com"
            />
            <FieldErrorText id="partner-website-error" message={errors.website} />
          </div>
        </StaggerItem>

        <StaggerItem>
          <fieldset>
            <legend className="text-sm font-semibold text-navy">
              Services Needed <span className="text-red-700">*</span>
            </legend>
            <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {PARTNER_SERVICE_OPTIONS.map((service) => {
                const checked = servicesNeeded.includes(service);
                return (
                  <label
                    key={service}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                      checked
                        ? "border-navy bg-light-section font-medium text-navy"
                        : "border-border bg-white text-slate-text hover:border-orange/50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleService(service)}
                      className="h-4 w-4 rounded border-border text-navy focus:ring-orange"
                    />
                    <span>{service}</span>
                  </label>
                );
              })}
            </div>
            <FieldErrorText message={errors.servicesNeeded} />
          </fieldset>
        </StaggerItem>

        <StaggerItem>
          <label htmlFor="partner-volume" className="block text-sm font-semibold text-navy">
            Estimated Monthly File Volume <span className="text-red-700">*</span>
          </label>
          <select
            id="partner-volume"
            name="monthlyVolume"
            required
            value={monthlyVolume}
            onChange={(e) => setMonthlyVolume(e.target.value)}
            aria-invalid={Boolean(errors.monthlyVolume)}
            aria-describedby={errors.monthlyVolume ? "partner-volume-error" : undefined}
            className={FINTECH_INPUT_CLASS}
          >
            <option value="">Select estimated monthly volume...</option>
            {MONTHLY_VOLUMES.map((vol) => (
              <option key={vol} value={vol}>
                {vol}
              </option>
            ))}
          </select>
          <FieldErrorText id="partner-volume-error" message={errors.monthlyVolume} />
        </StaggerItem>

        <StaggerItem>
          <label htmlFor="partner-message" className="block text-sm font-semibold text-navy">
            Workflow Details &amp; Quote Notes <span className="text-red-700">*</span>
          </label>
          <textarea
            id="partner-message"
            name="message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "partner-message-error" : undefined}
            className={FINTECH_INPUT_CLASS}
            placeholder="Tell us about your team's current documentation process, turnaround goals, or custom package needs..."
          />
          <FieldErrorText id="partner-message-error" message={errors.message} />
        </StaggerItem>

        <StaggerItem>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "partner-consent-error" : undefined}
              className="mt-1 h-4 w-4 rounded border-border text-navy focus:ring-orange"
            />
            <span className="text-xs leading-relaxed text-slate-text sm:text-sm">
              I confirm that all business and client-related documentation requests submitted to
              FixMyScore.pro will be based strictly on accurate information and genuine circumstances,
              and I consent to receiving a custom quote and partnership follow-up.
            </span>
          </label>
          <FieldErrorText id="partner-consent-error" message={errors.consent} />
        </StaggerItem>

        <StaggerItem>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-fintech-primary group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:bg-orange-hover disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Submitting Inquiry...
              </>
            ) : (
              <>
                Request a Partner Quote
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </>
            )}
          </button>
        </StaggerItem>
      </StaggerGroup>
    </form>
  );
}
