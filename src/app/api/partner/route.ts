import { NextResponse } from "next/server";
import { partnerSchema } from "@/lib/validations";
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

  const parsed = partnerSchema.safeParse(rawBody);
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
  if (data.company_fax_hp.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  try {
    const subject = `New Business Partner Inquiry — ${data.company} (${data.monthlyVolume})`;
    const servicesList = data.servicesNeeded.join(", ");
    const text = [
      "New Business & Agency Partner Inquiry (FixMyScore.pro)",
      `Company: ${data.company}`,
      `Primary Contact: ${data.contact}`,
      `Email: ${data.email}`,
      `Website: ${data.website || "Not provided"}`,
      `Services Needed: ${servicesList}`,
      `Estimated Monthly Volume: ${data.monthlyVolume}`,
      `Message: ${data.message}`,
      `Consent Given: Yes`,
    ].join("\n");

    const html = `
      <h2>New Business &amp; Agency Partner Inquiry</h2>
      <p><strong>Company:</strong> ${escapeHtml(data.company)}</p>
      <p><strong>Contact Name:</strong> ${escapeHtml(data.contact)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Website:</strong> ${escapeHtml(data.website || "Not provided")}</p>
      <p><strong>Services Needed:</strong> ${escapeHtml(servicesList)}</p>
      <p><strong>Monthly Volume:</strong> ${escapeHtml(data.monthlyVolume)}</p>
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
    console.error("[Partner API] Failed to process request:", error);
    return NextResponse.json(
      { ok: false, message: "Unable to submit your partnership inquiry right now. Please try again shortly." },
      { status: 500 }
    );
  }
}
