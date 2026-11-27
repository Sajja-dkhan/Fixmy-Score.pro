"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { contactSchema } from "@/lib/validations";
import {
  AccuracyNoticeBanner,
  FieldErrorText,
  FINTECH_INPUT_CLASS,
  FormErrorBanner,
  FormSuccessState,
} from "./FormShared";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

type FieldErrors = Partial<
  Record<"name" | "email" | "phone" | "inquiryType" | "message" | "consent", string>
>;

interface ContactFormProps {
  defaultInquiryType?: "Individual Credit Repair" | "Business / Agency Partnership" | "General Question";
}

export function ContactForm({
  defaultInquiryType = "Individual Credit Repair",
}: ContactFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState<
    "Individual Credit Repair" | "Business / Agency Partnership" | "General Question"
  >(defaultInquiryType);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [altFieldHp, setAltFieldHp] = useState("");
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
      inquiryType,
      message,
      consent,
      alt_field_hp: altFieldHp,
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      setErrors({
        name: flattened.name?.[0],
        email: flattened.email?.[0],
        phone: flattened.phone?.[0],
        inquiryType: flattened.inquiryType?.[0],
        message: flattened.message?.[0],
        consent: flattened.consent?.[0],
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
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
            inquiryType: result.errors.inquiryType?.[0],
            message: result.errors.message?.[0],
            consent: result.errors.consent?.[0],
          });
        }
        setServerError(result.message || "Unable to send your message.");
        setIsSubmitting(false);
        return;
      }

      setIsSuccess(true);
      window.setTimeout(() => {
        router.push("/thank-you?type=contact");
      }, 650);
    } catch {
      setServerError("A network error occurred while sending your message. Please try again.");
      setIsSubmitting(false);
    }
  }

  if (isSuccess) {
    return (
      <FormSuccessState
        title="Message Sent Successfully"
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
          <label htmlFor="contact-alt-hp">Leave this field empty</label>
          <input
            id="contact-alt-hp"
            name="alt_field_hp"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={altFieldHp}
            onChange={(e) => setAltFieldHp(e.target.value)}
          />
        </div>

        <StaggerItem className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-semibold text-navy">
              Your Name <span className="text-red-700">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={FINTECH_INPUT_CLASS}
              placeholder="Alex Morgan"
            />
            <FieldErrorText id="contact-name-error" message={errors.name} />
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm font-semibold text-navy">
              Email Address <span className="text-red-700">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={FINTECH_INPUT_CLASS}
              placeholder="alex@example.com"
            />
            <FieldErrorText id="contact-email-error" message={errors.email} />
          </div>

          <div>
            <label htmlFor="contact-phone" className="block text-sm font-semibold text-navy">
              Phone Number <span className="text-xs font-normal text-slate-text/70">(Optional)</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "contact-phone-error" : undefined}
              className={FINTECH_INPUT_CLASS}
              placeholder="(555) 234-5678"
            />
            <FieldErrorText id="contact-phone-error" message={errors.phone} />
          </div>

          <div>
            <label htmlFor="contact-type" className="block text-sm font-semibold text-navy">
              Inquiry Type <span className="text-red-700">*</span>
            </label>
            <select
              id="contact-type"
              name="inquiryType"
              required
              value={inquiryType}
              onChange={(e) =>
                setInquiryType(
                  e.target.value as
                    | "Individual Credit Repair"
                    | "Business / Agency Partnership"
                    | "General Question"
                )
              }
              aria-invalid={Boolean(errors.inquiryType)}
              aria-describedby={errors.inquiryType ? "contact-type-error" : undefined}
              className={FINTECH_INPUT_CLASS}
            >
              <option value="Individual Credit Repair">Individual Credit Repair</option>
              <option value="Business / Agency Partnership">Business / Agency Partnership</option>
              <option value="General Question">General Question</option>
            </select>
            <FieldErrorText id="contact-type-error" message={errors.inquiryType} />
          </div>
        </StaggerItem>

        <StaggerItem>
          <label htmlFor="contact-message" className="block text-sm font-semibold text-navy">
            Message <span className="text-red-700">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={FINTECH_INPUT_CLASS}
            placeholder="How can our team assist you?"
          />
          <FieldErrorText id="contact-message-error" message={errors.message} />
        </StaggerItem>

        <StaggerItem>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "contact-consent-error" : undefined}
              className="mt-1 h-4 w-4 rounded border-border text-navy focus:ring-orange"
            />
            <span className="text-xs leading-relaxed text-slate-text sm:text-sm">
              I confirm that my message reflects accurate information and genuine circumstances, and
              I consent to FixMyScore.pro responding to my inquiry.
            </span>
          </label>
          <FieldErrorText id="contact-consent-error" message={errors.consent} />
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
                Sending Message...
              </>
            ) : (
              <>
                Send Message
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
