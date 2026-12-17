import { enquiries, isEnquiryType } from "@/content/enquiry";
import { offerById } from "@/content/offers";
import { solutions } from "@/content/solutions";
import { industries } from "@/content/industries";
import { formatRows, mailConfigured, sendMail } from "@/lib/mail";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX = 4000;

/**
 * Receives contact enquiries.
 *
 * Delivery:
 *  - Email to techxantra@gmail.com (or ENQUIRY_TO) when SMTP or Resend is
 *    configured — see src/lib/mail.ts and .env.example.
 *  - Optionally also ENQUIRY_WEBHOOK_URL, to copy each enquiry as JSON to a CRM,
 *    Slack/Teams, Zapier or Make.
 *  - With neither: in development the enquiry is logged; in production the
 *    visitor is told it failed and shown the email address, so nothing is lost silently.
 */

// Best-effort flood guard: at most 5 enquiries per address in 10 minutes. It lives in
// one server instance's memory, so on serverless hosts it slows abuse rather than stopping it.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const recent = new Map<string, number[]>();
function tooMany(ip: string, now: number) {
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > LIMIT;
}

export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || request.headers.get("x-real-ip") || "local";
  if (tooMany(ip, Date.now())) {
    return Response.json(
      { error: "You've sent several messages in a short time. Please wait a few minutes, or email techxantra@gmail.com." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Spam guards: bots fill the hidden field, or submit moments after loading. Pretend success, store nothing.
  const openedAt = Number(body.openedAt);
  const tooFast = Number.isFinite(openedAt) && Date.now() - openedAt < 2500;
  if ((typeof body.website === "string" && body.website.trim() !== "") || tooFast) {
    return Response.json({ ok: true, reference: "ENQ-000000" });
  }

  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim().slice(0, MAX) : "");

  // Topics are optional and may be several; without one the message is a general enquiry.
  const picked = (Array.isArray(body.type) ? body.type : [body.type]).filter(isEnquiryType).slice(0, enquiries.length);
  const topics = enquiries.filter((e) => picked.includes(e.type));
  const def = topics[0] ?? enquiries.find((e) => e.type === "general")!;
  const topicLabel = topics.length ? topics.map((t) => t.label).join(" + ") : def.label;

  if (str("name").length < 2) return Response.json({ error: "Please tell us your name." }, { status: 422 });
  const email = str("email");
  const phone = str("phone");
  if (!email && !phone)
    return Response.json({ error: "Please add an email address or a phone number, so we can reach you." }, { status: 422 });
  if (email && !EMAIL.test(email)) return Response.json({ error: "Please check the email address." }, { status: 422 });
  if (phone && phone.replace(/\D/g, "").length < 7)
    return Response.json({ error: "Please check the phone number." }, { status: 422 });

  // What the visitor arrived asking about (from /contact?offer=…, ?solution=…, ?sector=…). Known ids only.
  const offer = offerById(str("offer"));
  const solution = solutions.find((s) => s.id === str("solution"));
  const sector = industries.find((i) => i.id === str("sector"));
  const requested = offer?.title ?? solution?.title ?? "";
  if (!requested && str("message").length < 10)
    return Response.json({ error: "Please tell us a little more about what you need." }, { status: 422 });

  const reference = `ENQ-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const enquiry = {
    reference,
    receivedAt: new Date().toISOString(),
    type: def.type,
    topics: topics.map((t) => t.type),
    typeLabel: topicLabel,
    requested: offer ? { kind: "service", id: offer.id, title: offer.title } : solution ? { kind: "solution", id: solution.id, title: solution.title } : null,
    sector: sector ? { id: sector.id, name: sector.name } : null,
    contact: { name: str("name"), email, phone },
    message: str("message"),
  };

  const failed = () =>
    Response.json(
      { error: "We couldn't send your enquiry just now. Please try again, or email techxantra@gmail.com." },
      { status: 502 },
    );

  const hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!mailConfigured() && !hook) {
    if (process.env.NODE_ENV === "production") {
      // Never tell a visitor "sent" when the message has nowhere to go.
      console.error("[enquiry] No delivery configured (SMTP, Resend or ENQUIRY_WEBHOOK_URL). Enquiry not delivered:", reference);
      return failed();
    }
    console.info("[enquiry] (development: logged only)", JSON.stringify(enquiry));
    return Response.json({ ok: true, reference });
  }

  if (mailConfigured()) {
    const rows: [string, string][] = [
      ["Reference", reference],
      ["Looking for", topicLabel],
      ["Requested", requested],
      ["Sector", sector?.name ?? ""],
      ["Name", enquiry.contact.name],
      ["Email", enquiry.contact.email],
      ["Phone / WhatsApp", enquiry.contact.phone],
      ["Message", enquiry.message],
    ];
    const { text, html } = formatRows(`New enquiry from ${enquiry.contact.name}`, rows);
    const sent = await sendMail({
      subject: `[${reference}] ${requested || topicLabel}: ${enquiry.contact.name}`,
      text,
      html,
      replyTo: enquiry.contact.email || undefined,
    });
    if (!sent) return failed();
  }

  if (hook) {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
    }).catch(() => null);
    if (!res?.ok && !mailConfigured()) return failed();
  }

  return Response.json({ ok: true, reference });
}
