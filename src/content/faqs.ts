export type FaqCategoryId =
  | "general"
  | "for-individuals"
  | "for-agencies"
  | "pricing-and-payments"
  | "privacy-and-security";

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: FaqCategoryId;
  label: string;
  items: readonly FaqEntry[];
}

export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  {
    id: "general",
    label: "General",
    items: [
      {
        id: "what-is-credit-repair",
        question: "What is credit repair?",
        answer:
          "Credit repair means reviewing your credit reports for information that may be inaccurate, incomplete or unverifiable, and disputing it with the credit bureaus or the companies that reported it. It also includes learning habits that support healthier credit over time.",
      },
      {
        id: "can-accurate-negative-items-be-removed",
        question: "Can accurate negative items be removed?",
        answer:
          "No. Accurate and verifiable negative information generally cannot be legally removed before it ages off your report. Our work focuses on information that is inaccurate, incomplete or cannot be verified.",
      },
      {
        id: "do-you-guarantee-results",
        question: "Do you guarantee results?",
        answer:
          "No. No credit repair company can legally guarantee specific results or score increases. Outcomes depend on your individual circumstances and on what is found in your reports.",
      },
      {
        id: "how-long-does-it-take",
        question: "How long does it take?",
        answer:
          "It varies. Credit bureaus generally have about 30 days to investigate a dispute, and in some cases up to 45 days. A full plan can take several months depending on your situation. We give you an honest timeline after reviewing your reports.",
      },
      {
        id: "are-you-a-law-firm",
        question: "Are you a law firm?",
        answer: "No. FixMyScore.pro is not a law firm and does not provide legal advice.",
      },
      {
        id: "can-i-do-this-myself",
        question: "Can I do this myself?",
        answer:
          "Yes. You have the right to dispute errors directly with the credit bureaus at no cost. We offer organized support, documentation and guidance for people who prefer professional help.",
      },
    ],
  },
  {
    id: "for-individuals",
    label: "For Individuals",
    items: [
      {
        id: "who-is-this-service-for",
        question: "Who is this service for?",
        answer:
          "People with low credit scores, collection accounts, late payments or possible errors on their credit reports, and anyone who wants a practical plan to improve their credit.",
      },
      {
        id: "what-happens-in-the-free-consultation",
        question: "What happens in the free consultation?",
        answer:
          "We listen to your situation and goals, explain what we can and cannot do, and outline next steps. There is no obligation. (TODO confirm limits of the free consultation.)",
      },
      {
        id: "what-do-i-need-to-get-started",
        question: "What do I need to get started?",
        answer:
          "Your credit reports (you can request free reports at AnnualCreditReport.com), basic personal details, and any letters you received from creditors or collectors.",
      },
      {
        id: "will-my-credit-score-go-up",
        question: "Will my credit score go up?",
        answer:
          "We cannot promise a specific result. Scores respond to many factors, such as payment history and how much of your available credit you use. We help you understand your reports and take sensible next steps.",
      },
      {
        id: "do-you-help-with-collection-accounts",
        question: "Do you help with collection accounts?",
        answer:
          "Yes. We review collection accounts and explain your options, including how to request validation of a debt.",
      },
    ],
  },
  {
    id: "for-agencies",
    label: "For Agencies",
    items: [
      {
        id: "do-you-work-with-agencies-and-companies",
        question: "Do you work with agencies and companies?",
        answer:
          "Yes. We offer an Agency Partnership Program, bulk documentation services, custom letter preparation and B2B service packages.",
      },
      {
        id: "do-you-assist-with-ftc-identity-theft-reports",
        question: "Do you assist with FTC identity theft reports?",
        answer:
          "Only where the client's circumstances are genuine and the information is accurate. We help organize the facts. The client reviews every statement and submits the report under their own name. If a situation does not involve genuine identity theft, no identity theft report is prepared.",
      },
      {
        id: "can-you-prepare-documents-under-our-brand",
        question: "Can you prepare documents under our brand?",
        answer:
          "Please contact us to ask about white-label options. (TODO confirm whether white-label is offered before publishing.)",
      },
      {
        id: "how-does-the-agency-workflow-work",
        question: "How does the agency workflow work?",
        answer:
          "You submit a request through the partner form, we agree the scope and format, prepare documents from your accurate client information, run a quality check, and deliver the finished documents securely.",
      },
      {
        id: "is-client-information-kept-confidential",
        question: "Is client information kept confidential?",
        answer:
          "Yes, we treat client information as confidential and use it only to provide the agreed services. See our Privacy Policy.",
      },
    ],
  },
  {
    id: "pricing-and-payments",
    label: "Pricing and Payments",
    items: [
      {
        id: "how-much-does-it-cost",
        question: "How much does it cost?",
        answer:
          "It depends on your situation or, for agencies, your volume and requirements. We give you clear written terms before any work begins.",
      },
      {
        id: "will-i-sign-a-contract",
        question: "Will I sign a contract?",
        answer:
          "Yes. You receive a written agreement that explains the services, fees, timelines and your cancellation rights before services begin.",
      },
      {
        id: "can-i-cancel",
        question: "Can I cancel?",
        answer:
          "Yes. Where required by federal law you have the right to cancel within three business days. See our Cancellation Policy.",
      },
      {
        id: "when-do-i-pay",
        question: "When do I pay?",
        answer:
          "Payment terms follow applicable federal and state law and are set out in your written agreement. (TODO attorney to confirm payment timing wording.)",
      },
    ],
  },
  {
    id: "privacy-and-security",
    label: "Privacy and Security",
    items: [
      {
        id: "how-do-you-protect-my-information",
        question: "How do you protect my information?",
        answer:
          "We use secure connections, limit access to the people who need it, and use your information only to provide your services. See our Privacy Policy. (TODO confirm actual security practices.)",
      },
      {
        id: "do-you-sell-my-personal-information",
        question: "Do you sell my personal information?",
        answer:
          "(TODO CONFIRM BEFORE PUBLISHING. Default wording: We do not sell your personal information.)",
      },
      {
        id: "can-i-ask-you-to-delete-my-information",
        question: "Can I ask you to delete my information?",
        answer:
          "Depending on where you live, you may have the right to request access to or deletion of your personal information. Contact us and we will explain the process.",
      },
    ],
  },
] as const;

export function getFaqCategory(id: FaqCategoryId): FaqCategory {
  return FAQ_CATEGORIES.find((cat) => cat.id === id) ?? FAQ_CATEGORIES[0];
}

export function buildFaqPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_CATEGORIES.flatMap((category) =>
      category.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      }))
    ),
  };
}
