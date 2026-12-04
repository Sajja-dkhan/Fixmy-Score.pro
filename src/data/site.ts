export const SITE_CONFIG = {
  brandName: "FixMyScore.pro",
  tagline: "Your Credit. Your Future. Our Commitment.",
  disclaimer:
    "FixMyScore.pro is not a law firm and does not provide legal advice. Results vary by individual circumstances and no specific outcome or score increase is guaranteed.",
  accuracyNotice:
    "Please provide accurate information only. Our services are based on your genuine circumstances.",
  contact: {
    // TODO: Replace remaining placeholder contact details with verified company information
    email: "info@fixmyscore.pro",
    partnershipsEmail: "info@fixmyscore.pro",
    phone: "TODO: (800) 555-0199",
    address: "TODO: 100 Business Center Dr, Suite 200, Wilmington, DE 19801",
    hours: "TODO: Mon–Fri, 9:00 AM – 6:00 PM EST",
  },
} as const;

export type NavItem =
  | {
      type: "link";
      label: string;
      href: string;
    }
  | {
      type: "dropdown";
      label: string;
      items: readonly { label: string; href: string; description?: string }[];
    };

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { type: "link", label: "Credit Repair", href: "/credit-repair" },
  { type: "link", label: "Our Services", href: "/services" },
  { type: "link", label: "Business Solutions", href: "/business-solutions" },
  { type: "link", label: "How It Works", href: "/how-it-works" },
  { type: "link", label: "Pricing", href: "/pricing" },
  {
    type: "dropdown",
    label: "Resources",
    items: [
      {
        label: "Articles",
        href: "/articles",
        description: "Guides on credit reports, disputes, and documentation.",
      },
      {
        label: "FAQ",
        href: "/faq",
        description: "Answers for individuals, agencies, pricing, and privacy.",
      },
    ],
  },
  {
    type: "dropdown",
    label: "Company",
    items: [
      {
        label: "About Us",
        href: "/about",
        description: "Our mission, standards, and compliance-first approach.",
      },
      {
        label: "Contact Us",
        href: "/contact",
        description: "Reach our team for consultations or agency inquiries.",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Credit Repair", href: "/credit-repair" },
  { label: "Our Services", href: "/services" },
  { label: "Business Solutions", href: "/business-solutions" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Articles", href: "/articles" },
  { label: "FAQ", href: "/faq" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Dual B2C & B2B Expertise",
    description:
      "Dedicated workflows built both for individuals navigating personal credit challenges and agencies needing reliable documentation support.",
    icon: "Layers",
  },
  {
    title: "Genuine, Fact-Based Documentation",
    description:
      "Every letter, audit summary, and identity theft documentation packet is grounded strictly in accurate facts and your real circumstances.",
    icon: "FileCheck2",
  },
  {
    title: "Honest Expectations, Zero Hype",
    description:
      "No unrealistic promises or guaranteed score jumps. We explain what can and cannot be addressed under US consumer credit laws.",
    icon: "ShieldCheck",
  },
  {
    title: "Structured, Organized Process",
    description:
      "Clear intake checklists, organized document cycles, and transparent milestone tracking from initial review through ongoing follow-ups.",
    icon: "ClipboardList",
  },
  {
    title: "Scalable Agency Support",
    description:
      "Flexible bulk, custom, and optional white-label documentation workflows designed to expand your firm's capacity without compromising quality.",
    icon: "Building2",
  },
  {
    title: "US-Wide Service Coverage",
    description:
      "Supporting consumers, advisors, and partner agencies across all 50 states with organized, tailored documentation assistance.",
    icon: "MapPin",
  },
] as const;

export const INDIVIDUAL_SERVICES = [
  {
    title: "Credit Report Review & Audit Assistance",
    description:
      "Line-by-line review of your consumer credit reports to flag inaccuracies, outdated entries, duplicate accounts, and reporting inconsistencies.",
  },
  {
    title: "Inaccurate & Unverifiable Dispute Documentation",
    description:
      "Custom-prepared dispute documentation requesting verification or correction of inaccurate, incomplete, or unverifiable reporting items.",
  },
  {
    title: "Collections & Charge-Off Review Letters",
    description:
      "Structured correspondence and validation documentation for collection accounts and charge-offs showing questionable balances, dates, or ownership details.",
  },
  {
    title: "Late Payment & Account Status Verification",
    description:
      "Targeted review and creditor correspondence when payment histories, account statuses, or balances appear misreported or inconsistent.",
  },
  {
    title: "Unauthorized Hard Inquiry Documentation",
    description:
      "Audit and documentation preparation for unfamiliar or unauthorized credit inquiries so you can formally request verification or removal.",
  },
  {
    title: "Identity Theft & Fraud Documentation Support",
    description:
      "Guided organization of identity theft documentation, supporting statements, and FTC Identity Theft Report preparation based strictly on genuine events.",
  },
  {
    title: "Ongoing Dispute Tracking & Next-Step Guidance",
    description:
      "Clear cycle-by-cycle tracking of responses received and practical guidance on maintaining organized records and healthy credit habits.",
  },
] as const;

export const BUSINESS_SERVICES = [
  {
    title: "Consumer Dispute Letter Preparation",
    description:
      "Professionally structured dispute documentation prepared from your client intake records and genuine supporting evidence.",
    optional: false,
  },
  {
    title: "Multi-Report Audit & Discrepancy Summaries",
    description:
      "Clean, organized audit breakdowns highlighting inconsistent tradelines, dates, balances, and reporting anomalies for client review.",
    optional: false,
  },
  {
    title: "FTC Identity Theft Report Assistance",
    description:
      "Structured documentation assistance for legitimate identity theft cases, ensuring reports reflect accurate, client-verified facts only.",
    optional: false,
  },
  {
    title: "Debt Validation & Creditor Correspondence",
    description:
      "Prepared validation requests and creditor follow-up documentation aligned with your agency's compliance workflow.",
    optional: false,
  },
  {
    title: "Goodwill & Account Review Drafting",
    description:
      "Custom-written correspondence tailored to specific client account circumstances where appropriate documentation is warranted.",
    optional: false,
  },
  {
    title: "Unauthorized Inquiry Documentation",
    description:
      "Standardized documentation packets to help clients address unverified or unfamiliar credit inquiries cleanly.",
    optional: false,
  },
  {
    title: "Client Onboarding & Intake Packaging",
    description:
      "Structured checklists and file-readiness reviews that reduce back-and-forth during your client onboarding stage.",
    optional: false,
  },
  {
    title: "Bulk Dispute Cycle Processing",
    description:
      "Consistent, scalable monthly round preparation for growing agencies managing recurring client documentation cycles.",
    optional: false,
  },
  {
    title: "White-Label Documentation Support",
    description:
      "Seamless behind-the-scenes documentation preparation branded to match your agency's client experience.",
    optional: true,
  },
  {
    title: "Custom Agency Workflow Packages",
    description:
      "Tailored turnaround schedules, file formatting, and dedicated intake coordination built around your company's operations.",
    optional: false,
  },
  {
    title: "Virtual Assistant for Credit Repair Businesses",
    description:
      "I provide reliable virtual assistant services for credit repair companies, including credit report analysis, dispute processing, CRM management, client onboarding, data entry, email management, and administrative support. I help credit repair businesses manage daily operations, organize client records, and streamline their workflow efficiently.",
    optional: false,
  },
] as const;

export const BUSINESS_AUDIENCES = [
  {
    title: "Credit Repair Agencies",
    description:
      "Expand back-office documentation capacity and streamline recurring dispute cycles without adding internal overhead.",
  },
  {
    title: "Financial & Debt Advisors",
    description:
      "Equip clients who need organized credit documentation alongside broader budgeting and financial recovery plans.",
  },
  {
    title: "Mortgage, Auto & Real Estate Teams",
    description:
      "Give prospective buyers with credit report errors a structured path to review and address inaccurate documentation.",
  },
  {
    title: "Legal, Tax & Compliance Practices",
    description:
      "Reliable, fact-based credit documentation and identity theft packet organization to support client case files.",
  },
] as const;

export const CREDIT_REPAIR_FAQS = [
  {
    question: "Can FixMyScore.pro guarantee a specific credit score increase?",
    answer:
      "No. No legitimate company can guarantee a specific credit score increase or the removal of specific items. Outcomes depend on your unique credit profile, the accuracy of reported data, and how creditors and credit reporting agencies respond to verified documentation.",
  },
  {
    question: "Can accurate negative items be removed from my credit report?",
    answer:
      "Accurate, verifiable, and timely information generally cannot be legally removed before the standard reporting period ends. Our focus is identifying genuinely inaccurate, incomplete, outdated, or unverifiable entries and preparing organized documentation to address them.",
  },
  {
    question: "How does the free consultation work?",
    answer:
      "After you submit the consultation form, a specialist reviews the details you provided, discusses your goals and credit concerns, explains what documentation services fit your situation, and provides a clear next-step overview with no obligation.",
  },
  {
    question: "Do you provide legal advice or act as a law firm?",
    answer:
      "No. FixMyScore.pro is not a law firm and does not provide legal advice or legal representation. We provide credit repair assistance and credit documentation services.",
  },
  {
    question: "What information do I need to get started?",
    answer:
      "You only need basic contact details and an honest summary of your goals during the initial consultation. All services are strictly based on accurate information and your genuine circumstances.",
  },
] as const;
