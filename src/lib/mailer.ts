import nodemailer from "nodemailer";

interface EmailPayload {
  subject: string;
  replyTo?: string;
  text: string;
  html: string;
}

export async function sendSubmissionEmail(payload: EmailPayload): Promise<{ delivered: boolean; mode: "smtp" | "dev-log" }> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT || "587");
  const secure = process.env.SMTP_SECURE === "true";
  const from = process.env.SMTP_FROM || "FixMyScore.pro <no-reply@fixmyscore.pro>";
  const to = process.env.CONTACT_RECIPIENT_EMAIL || "intake@fixmyscore.pro";

  const isConfigured = Boolean(host && host !== "smtp.example.com" && user && pass);

  if (!isConfigured) {
    console.info("[FixMyScore.pro Mailer] SMTP not configured. Submission logged locally:", {
      to,
      from,
      replyTo: payload.replyTo,
      subject: payload.subject,
      preview: payload.text.slice(0, 500),
    });
    return { delivered: true, mode: "dev-log" };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  });

  await transporter.sendMail({
    from,
    to,
    replyTo: payload.replyTo,
    subject: payload.subject,
    text: payload.text,
    html: payload.html,
  });

  return { delivered: true, mode: "smtp" };
}

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
