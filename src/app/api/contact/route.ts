import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { escapeHtml, sendSubmissionEmail } from "@/lib/mailer";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Silent honeypot rejection
  if (data.alt_field_hp.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  try {
    const subject = `New Contact Inquiry (${data.inquiryType}) — ${data.name}`;
    const text = [
      "New General Contact Submission (FixMyScore.pro)",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Inquiry Type: ${data.inquiryType}`,
      `Message: ${data.message}`,
      `Consent Given: Yes`,
    ].join("\n");

    const html = `
      <h2>New Contact Submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(data.phone || "Not provided")}</p>
      <p><strong>Inquiry Type:</strong> ${escapeHtml(data.inquiryType)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(data.message).replaceAll("\n", "<br />")}</p>
      <p><strong>Accuracy &amp; Consent Confirmed:</strong> Yes</p>
    `;

    const result = await sendSubmissionEmail({
      subject,
      replyTo: data.email,
      text,
      html,
    });

    return NextResponse.json({ ok: true, mode: result.mode });
  } catch (error) {
    console.error("[Contact API] Failed to process request:", error);
    return NextResponse.json(
      { ok: false, message: "Unable to send your message right now. Please try again shortly." },
      { status: 500 }
    );
  }
}
