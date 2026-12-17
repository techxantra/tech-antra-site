import nodemailer from "nodemailer";

/**
 * Enquiry email delivery.
 *
 * Configure ONE of these in .env.local (or your host's environment settings):
 *
 *  A. Gmail SMTP (simplest for a Gmail inbox)
 *     SMTP_USER=techxantra@gmail.com
 *     SMTP_PASS=<16-character Google App Password>   (Google Account → Security → 2-Step Verification → App passwords)
 *
 *  B. Resend (for hosts that block SMTP)
 *     RESEND_API_KEY=re_...
 *     RESEND_FROM="Techxantra Website <enquiries@your-verified-domain.in>"
 *
 * ENQUIRY_TO overrides the destination inbox (default techxantra@gmail.com).
 */
export const ENQUIRY_INBOX = process.env.ENQUIRY_TO || "techxantra@gmail.com";

export type Mail = { subject: string; text: string; html: string; replyTo?: string };

export const mailConfigured = () => Boolean(process.env.RESEND_API_KEY || (process.env.SMTP_USER && process.env.SMTP_PASS));

export async function sendMail(mail: Mail): Promise<boolean> {
  if (process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "Techxantra Website <onboarding@resend.dev>",
        to: [ENQUIRY_INBOX],
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
        reply_to: mail.replyTo,
      }),
    }).catch(() => null);
    return Boolean(res?.ok);
  }

  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    try {
      await transport.sendMail({
        from: `"Techxantra Website" <${process.env.SMTP_USER}>`,
        to: ENQUIRY_INBOX,
        replyTo: mail.replyTo,
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
      });
      return true;
    } catch (err) {
      console.error("[enquiry] SMTP delivery failed:", err instanceof Error ? err.message : err);
      return false;
    }
  }

  return false;
}

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Renders label/value rows as a plain-text block and a minimal HTML table. */
export function formatRows(title: string, rows: [string, string][]) {
  const filled = rows.filter(([, v]) => v);
  const text = `${title}\n\n${filled.map(([k, v]) => `${k}: ${v}`).join("\n")}`;
  const html = `<div style="font-family:system-ui,sans-serif;font-size:14px;color:#111">
<h2 style="margin:0 0 12px;font-size:18px">${esc(title)}</h2>
<table cellpadding="6" style="border-collapse:collapse">${filled
    .map(
      ([k, v]) =>
        `<tr><td style="color:#666;vertical-align:top;white-space:nowrap;border-bottom:1px solid #eee">${esc(k)}</td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("")}</table></div>`;
  return { text, html };
}
