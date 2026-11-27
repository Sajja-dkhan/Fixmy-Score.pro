import type { Metadata } from "next";
import { FaqDirectoryClient } from "@/components/faq/FaqDirectoryClient";
import { buildFaqPageJsonLd } from "@/content/faqs";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about credit repair, disputes, agency documentation services, pricing and privacy.",
};

export default function FaqPage() {
  const faqJsonLd = buildFaqPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <FaqDirectoryClient />
    </>
  );
}
