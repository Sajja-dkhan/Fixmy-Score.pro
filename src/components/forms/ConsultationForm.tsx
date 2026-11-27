"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { consultationSchema, US_STATES } from "@/lib/validations";
import {
  AccuracyNoticeBanner,
  FieldErrorText,
  FINTECH_INPUT_CLASS,
  FormErrorBanner,
  FormSuccessState,
} from "./FormShared";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

type FieldErrors = Partial<Record<"name" | "email" | "phone" | "state" | "description" | "consent", string>>;

export function ConsultationForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("");
  const [description, setDescription] = useState("");
  const [consent, setConsent] = useState(false);
  const [websiteHp, setWebsiteHp] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const payload = {
      name,
      email,
      phone,
      state,
      description,
      consent,
      website_hp: websiteHp,
    };

    const parsed = consultationSchema.safeParse(payload);
    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      setErrors({
        name: flattened.name?.[0],
        email: flattened.email?.[0],
        phone: flattened.phone?.[0],
        state: flattened.state?.[0],
        description: flattened.description?.[0],
        consent: flattened.consent?.[0],
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const result = await response.json();
      if (!response.ok || !result.ok) {
        if (result.errors) {
          setErrors({
            name: result.errors.name?.[0],
            email: result.errors.email?.[0],
            phone: result.errors.phone?.[0],
            state: result.errors.state?.[0],
            description: result.errors.description?.[0],
            consent: result.errors.consent?.[0],
          });
        }
        setServerError(result.message || "Unable to submit your consultation request.");
        setIsSubmitting(false);
        return;
      }

      setIsSuccess(true);
      window.setTimeout(() => {
        router.push("/thank-you?type=consultation");
      }, 650);
    } catch {
      setServerError("A network error occurred while submitting your request. Please try again.");
      setIsSubmitting(false);
    }
  }

  if (isSuccess) {
    return (
      <FormSuccessState
        title="Consultation Request Submitted"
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
          <label htmlFor="consult-website-hp">Leave this field empty</label>
          <input
            id="consult-website-hp"
            name="website_hp"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={websiteHp}
            onChange={(e) => setWebsiteHp(e.target.value)}
          />
        </div>

        <StaggerItem className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="consult-name" className="block text-sm font-semibold text-navy">
              Full Name <span className="text-red-700">*</span>
            </label>
            <input
              id="consult-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "consult-name-error" : undefined}
              className={FINTECH_INPUT_CLASS}
              placeholder="Jordan Taylor"
            />
            <FieldErrorText id="consult-name-error" message={errors.name} />
          </div>

          <div>
            <label htmlFor="consult-email" className="block text-sm font-semibold text-navy">
              Email Address <span className="text-red-700">*</span>
            </label>
            <input
              id="consult-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "consult-email-error" : undefined}
              className={FINTECH_INPUT_CLASS}
              placeholder="jordan@example.com"
            />
            <FieldErrorText id="consult-email-error" message={errors.email} />
          </div>

          <div>
            <label htmlFor="consult-phone" className="block text-sm font-semibold text-navy">
              Phone Number <span className="text-red-700">*</span>
            </label>
            <input
              id="consult-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "consult-phone-error" : undefined}
              className={FINTECH_INPUT_CLASS}
              placeholder="(555) 234-5678"
            />
            <FieldErrorText id="consult-phone-error" message={errors.phone} />
          </div>

          <div>
            <label htmlFor="consult-state" className="block text-sm font-semibold text-navy">
              State of Residence <span className="text-red-700">*</span>
            </label>
            <select
              id="consult-state"
              name="state"
              required
              value={state}
              onChange={(e) => setState(e.target.value)}
              aria-invalid={Boolean(errors.state)}
              aria-describedby={errors.state ? "consult-state-error" : undefined}
              className={FINTECH_INPUT_CLASS}
            >
              <option value="">Select your state...</option>
              {US_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            <FieldErrorText id="consult-state-error" message={errors.state} />
          </div>
        </StaggerItem>

        <StaggerItem>
          <label htmlFor="consult-description" className="block text-sm font-semibold text-navy">
            How Can We Help? <span className="text-red-700">*</span>
          </label>
          <textarea
            id="consult-description"
            name="description"
            rows={4}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? "consult-description-error" : undefined}
            className={FINTECH_INPUT_CLASS}
            placeholder="Briefly describe your credit goals, report discrepancies, or documentation questions..."
          />
          <FieldErrorText id="consult-description-error" message={errors.description} />
        </StaggerItem>

        <StaggerItem>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "consult-consent-error" : undefined}
              className="mt-1 h-4 w-4 rounded border-border text-navy focus:ring-orange"
            />
            <span className="text-xs leading-relaxed text-slate-text sm:text-sm">
              I confirm that the information submitted is accurate and reflects my genuine
              circumstances. I consent to FixMyScore.pro contacting me regarding my consultation
              request and acknowledge that FixMyScore.pro is not a law firm and does not guarantee
              specific outcomes.
            </span>
          </label>
          <FieldErrorText id="consult-consent-error" message={errors.consent} />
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
                Submitting Request...
              </>
            ) : (
              <>
                Request Free Consultation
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
