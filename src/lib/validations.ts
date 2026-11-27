import { z } from "zod";

export const US_STATES = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "District of Columbia",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
] as const;

export const MONTHLY_VOLUMES = [
  "1–25 files per month",
  "26–100 files per month",
  "101–250 files per month",
  "250+ files per month",
  "Just getting started / Custom",
] as const;

export const PARTNER_SERVICE_OPTIONS = [
  "Consumer Dispute Documentation",
  "Credit Report Audit Summaries",
  "FTC Identity Theft Report Assistance",
  "Debt Validation & Creditor Correspondence",
  "Bulk Cycle Documentation Processing",
  "White-Label Support (Optional)",
  "Custom Documentation Package",
] as const;

const phoneRegex = /^[+]?[\d\s().-]{7,20}$/;

export const consultationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer."),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid US phone number."),
  state: z
    .string()
    .trim()
    .min(2, "Please select your state of residence.")
    .max(60),
  description: z
    .string()
    .trim()
    .min(15, "Please share a brief overview of your goals or credit concerns (at least 15 characters).")
    .max(2500, "Description must be 2,500 characters or fewer."),
  consent: z.literal(true, {
    error: "You must agree to the accuracy and communication consent statement.",
  }),
  website_hp: z.string().max(200).optional().default(""),
});

export const partnerSchema = z.object({
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company or agency name.")
    .max(150, "Company name must be 150 characters or fewer."),
  contact: z
    .string()
    .trim()
    .min(2, "Please enter a primary contact name.")
    .max(120, "Contact name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(160, "Email must be 160 characters or fewer."),
  website: z
    .string()
    .trim()
    .max(200, "Website URL must be 200 characters or fewer.")
    .refine(
      (val) => {
        if (!val) return true;
        try {
          const parsed = new URL(val.startsWith("http") ? val : `https://${val}`);
          return Boolean(parsed.hostname && parsed.hostname.includes("."));
        } catch {
          return false;
        }
      },
      { message: "Please enter a valid website URL or leave blank." }
    )
    .optional()
    .default(""),
  servicesNeeded: z
    .array(z.string().trim().min(1))
    .min(1, "Please select at least one service you are interested in."),
  monthlyVolume: z
    .string()
    .trim()
    .min(2, "Please select an estimated monthly volume.")
    .max(80),
  message: z
    .string()
    .trim()
    .min(15, "Please describe your agency workflow or documentation requirements (at least 15 characters).")
    .max(3000, "Message must be 3,000 characters or fewer."),
  consent: z.literal(true, {
    error: "You must agree to the accuracy and partnership communication consent statement.",
  }),
  company_fax_hp: z.string().max(200).optional().default(""),
});

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer."),
  phone: z
    .string()
    .trim()
    .refine((val) => !val || phoneRegex.test(val), {
      message: "Please enter a valid phone number or leave blank.",
    })
    .optional()
    .default(""),
  inquiryType: z.enum(
    ["Individual Credit Repair", "Business / Agency Partnership", "General Question"],
    { error: "Please select an inquiry type." }
  ),
  message: z
    .string()
    .trim()
    .min(10, "Please enter a message (at least 10 characters).")
    .max(2500, "Message must be 2,500 characters or fewer."),
  consent: z.literal(true, {
    error: "You must confirm that your information is accurate and consent to contact.",
  }),
  alt_field_hp: z.string().max(200).optional().default(""),
});

export type ConsultationInput = z.infer<typeof consultationSchema>;
export type PartnerInput = z.infer<typeof partnerSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
