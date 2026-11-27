export interface PricingCardItem {
  id: string;
  title: string;
  /** Keep null until official pricing is confirmed. When set to a number, cards render the formatted price automatically. */
  price: number | null;
  fallbackLabel: string;
  description: string;
  includes: readonly string[];
  buttonLabel: string;
  buttonHref: string;
  todoNote?: string;
}

export function formatPricingDisplay(price: number | null, fallbackLabel: string): string {
  if (typeof price === "number" && Number.isFinite(price)) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: price % 1 === 0 ? 0 : 2,
    }).format(price);
  }
  return fallbackLabel;
}

export const INDIVIDUAL_PRICING_CARDS: readonly PricingCardItem[] = [
  {
    id: "free-consultation",
    title: "Free Initial Credit Consultation",
    price: null,
    fallbackLabel: "Free",
    description: "A first conversation to understand your situation and goals.",
    includes: [
      "A review of your goals and main concerns",
      "An overview of what can and cannot be done",
      "Clear next steps",
      "No obligation",
    ],
    // TODO: confirm consultation length and any limits, then state them on the page.
    todoNote: "TODO: Confirm consultation length and any limits, then state them here.",
    buttonLabel: "Book a Free Consultation",
    buttonHref: "/credit-repair#consultation-form",
  },
  {
    id: "credit-report-review",
    title: "Credit Report Review",
    price: null,
    fallbackLabel: "Pricing provided after consultation",
    description: "A careful review of your credit reports with the main findings explained.",
    includes: [
      "Review of all three credit reports",
      "Identification of possible errors and negative items",
      "Plain-language summary",
      "Recommended next steps",
    ],
    buttonLabel: "Request a Review",
    buttonHref: "/credit-repair#consultation-form",
  },
  {
    id: "personalized-credit-assistance",
    title: "Personalized Credit Assistance",
    price: null,
    fallbackLabel: "Pricing provided after consultation",
    description: "Ongoing support shaped around your report and your goals.",
    includes: [
      "Dispute assistance for inaccurate, incomplete or unverifiable items",
      "Collection account and late payment review",
      "Personalized improvement guidance",
      "Credit education",
    ],
    buttonLabel: "Get Started",
    buttonHref: "/credit-repair#consultation-form",
  },
] as const;

export const AGENCY_PRICING_CARDS: readonly PricingCardItem[] = [
  {
    id: "agency-partnership-program",
    title: "Agency Partnership Program",
    price: null,
    fallbackLabel: "Custom quote",
    description:
      "A working relationship for agencies and professionals who need a dependable documentation partner.",
    includes: [
      "Onboarding call",
      "Agreed scope and formats",
      "Consistent quality checks",
      "Secure delivery",
    ],
    buttonLabel: "Partner With Us",
    buttonHref: "/business-solutions#partner-form",
  },
  {
    id: "bulk-documentation-services",
    title: "Bulk Documentation Services",
    price: null,
    fallbackLabel: "Custom quote",
    description: "Documentation support for agencies handling multiple client files.",
    includes: [
      "Volume-based scope",
      "Consistent formatting",
      "Scheduled turnaround",
    ],
    buttonLabel: "Request a Quote",
    buttonHref: "/business-solutions#partner-form",
  },
  {
    id: "custom-letter-preparation",
    title: "Custom Letter Preparation",
    price: null,
    fallbackLabel: "Custom quote",
    description: "Letters prepared to your requirements and format.",
    includes: [
      "Dispute, collection, late payment, bureau, debt validation and goodwill letters",
      "Your branding and format where agreed",
    ],
    buttonLabel: "Contact Our Team",
    buttonHref: "/contact",
  },
  {
    id: "b2b-service-packages",
    title: "B2B Service Packages",
    price: null,
    fallbackLabel: "Custom quote",
    description: "Defined service bundles for business clients.",
    includes: [
      "Package contents to be supplied (TODO)",
    ],
    // TODO: Supply defined B2B service package contents.
    todoNote: "TODO: Package contents to be supplied.",
    buttonLabel: "Request Details",
    buttonHref: "/business-solutions#partner-form",
  },
] as const;

export const QUOTE_FACTORS = [
  {
    label: "The number of accounts and items to review",
    icon: "ListChecks",
  },
  {
    label: "The complexity of your situation",
    icon: "Layers",
  },
  {
    label: "The services you need",
    icon: "FileText",
  },
  {
    label: "For agencies: monthly volume",
    icon: "BarChart3",
  },
  {
    label: "Turnaround time",
    icon: "Clock",
  },
  {
    label: "Custom formats or branding",
    icon: "Palette",
  },
] as const;

export const PRICING_STEPS = [
  {
    step: "01",
    title: "Tell us what you need.",
    description:
      "Share your goals or agency documentation scope through our consultation or partner intake form.",
  },
  {
    step: "02",
    title: "We review your situation.",
    description:
      "We assess the number of items, complexity, or monthly file volume to match the right scope.",
  },
  {
    step: "03",
    title: "You receive our fees and terms in writing.",
    description:
      "Before you commit, you receive clear written terms outlining services, timelines, and cancellation rights.",
  },
  {
    step: "04",
    title: "Services begin only after you agree.",
    description:
      "Work begins only after you review and sign your written agreement.",
  },
] as const;

// TODO: legal review of payment and cancellation wording.
export const CANCELLATION_NOTE =
  "Where required by federal law, you may cancel within three business days. See our Cancellation Policy.";
