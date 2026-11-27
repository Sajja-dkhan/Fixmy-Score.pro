import { NextResponse } from "next/server";
import { consultationSchema } from "@/lib/validations";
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

  const parsed = consultationSchema.safeParse(rawBody);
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
  if (data.website_hp.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  try {
    const subject = `New Individual Consultation Request — ${data.name} (${data.state})`;
    const text = [
      "New Individual Consultation Request (FixMyScore.pro)",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `State: ${data.state}`,
      `Description: ${data.description}`,
      `Consent Given: Yes`,
    ].join("\n");

    const html = `
      <h2>New Individual Consultation Request</h2>
      <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
      <p><strong>State:</strong> ${escapeHtml(data.state)}</p>
      <p><strong>Description:</strong></p>
      <p>${escapeHtml(data.description).replaceAll("\n", "<br />")}</p>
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
    console.error("[Consultation API] Failed to process request:", error);
    return NextResponse.json(
      { ok: false, message: "Unable to submit your request right now. Please try again shortly." },
      { status: 500 }
    );
  }
}
