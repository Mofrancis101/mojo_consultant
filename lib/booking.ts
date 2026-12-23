/**
 * Booking requests: checks the visitor's input and emails it to you.
 *
 * This is the only file that knows how email is sent. It uses Resend's
 * plain HTTP API (https://resend.com/docs/api-reference/emails/send-email),
 * so it runs on any host that runs Next.js server code. To switch providers,
 * replace `sendEmail` below and nothing else.
 *
 * Settings come from environment variables (see .env.example):
 *   RESEND_API_KEY       required; without it the form says it cannot send
 *   BOOKING_TO_EMAIL     optional; defaults to the email in site.config.ts
 *   BOOKING_FROM_EMAIL   optional; defaults to Resend's test sender
 */
import { site } from "@/site.config";
import { FORMS, KINDS, isForm, isKind } from "@/lib/catalog";
import { clockTime, isOfferedSlot, isValidTimeZone, longDate } from "@/lib/slots";

export type BookingField = "form" | "slot" | "name" | "email" | "biz" | "msg";

export type BookingResponse =
  | { ok: true }
  | {
      ok: false;
      code: "invalid" | "not_configured" | "send_failed" | "rate_limited" | "too_fast";
      message: string;
      field?: BookingField;
    };

const LIMITS = { biz: 28, msg: 600, name: 60, email: 120 } as const;
/** A person needs at least this long between choosing a time and sending. */
const MIN_FILL_MS = 2500;
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

/* ---------- basic spam protection: a few requests per address ---------- */
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
function rateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // never grow without bound
  return recent.length > MAX_PER_WINDOW;
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\r\n?/g, "\n").trim().slice(0, max + 1) : "");
const oneLine = (s: string) => s.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const bad = (field: BookingField, message: string): BookingResponse => ({ ok: false, code: "invalid", field, message });

type Clean = {
  form: string;
  kind: string;
  biz: string;
  msg: string;
  slot: Date;
  tz: string;
  name: string;
  email: string;
};

function validate(input: Record<string, unknown>, now: number): BookingResponse | Clean {
  if (!isForm(input.form)) return bad("form", "Choose the type of project.");
  const kind = isKind(input.kind) ? KINDS[input.kind].n : "Not given";

  const biz = oneLine(str(input.biz, LIMITS.biz));
  if (biz.length > LIMITS.biz) return bad("biz", `Keep the business name under ${LIMITS.biz} characters.`);
  const msg = str(input.msg, LIMITS.msg).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "");
  if (msg.length > LIMITS.msg) return bad("msg", `Keep the message under ${LIMITS.msg} characters.`);

  if (!isOfferedSlot(input.slot, now)) return bad("slot", "That time is no longer open. Choose another day and time.");

  const name = oneLine(str(input.name, LIMITS.name));
  if (!name) return bad("name", "Add your name so I know who I am calling.");
  if (name.length > LIMITS.name) return bad("name", `Keep your name under ${LIMITS.name} characters.`);

  const email = str(input.email, LIMITS.email);
  if (email.length > LIMITS.email || !EMAIL_RE.test(email))
    return bad("email", "Check the email address. It should look like name@example.com.");

  const tz = isValidTimeZone(input.tz) ? input.tz : "Unknown";
  return { form: FORMS[input.form].n, kind, biz, msg, slot: new Date(input.slot as string), tz, name, email };
}

function compose(b: Clean) {
  const visitorTz = b.tz === "Unknown" ? undefined : b.tz;
  const theirs = `${longDate(b.slot, visitorTz)} at ${clockTime(b.slot, visitorTz)} (${b.tz.replace(/_/g, " ")})`;
  const yours = `${longDate(b.slot, site.availability.timeZone)} at ${clockTime(b.slot, site.availability.timeZone)} (${site.availability.timeZone.replace(/_/g, " ")})`;
  const rows: [string, string][] = [
    ["Project type", b.form],
    ["Kind of business", b.kind],
    ["Business name", b.biz || "Not given"],
    ["Message", b.msg || "None"],
    ["Requested time, theirs", theirs],
    ["Requested time, yours", yours],
    ["Their time zone", b.tz],
    ["Name", b.name],
    ["Email", b.email],
  ];
  const subject = `Call request: ${b.form} for ${b.biz || b.name}`;
  const text =
    `New call request from your website. It is not on your calendar yet: reply to confirm the time.\n\n` +
    rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html =
    `<p>New call request from your website. It is not on your calendar yet: reply to confirm the time.</p><table cellpadding="6" style="border-collapse:collapse">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><th align="left" valign="top">${escapeHtml(k)}</th><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
      )
      .join("") +
    `</table>`;
  return { subject: oneLine(subject).slice(0, 150), text, html };
}

async function sendEmail(apiKey: string, b: Clean): Promise<boolean> {
  const { subject, text, html } = compose(b);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.BOOKING_FROM_EMAIL || "Website booking <onboarding@resend.dev>",
      to: [process.env.BOOKING_TO_EMAIL || site.email],
      reply_to: b.email,
      subject,
      text,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) console.error("Booking email failed:", res.status, (await res.text()).slice(0, 300));
  return res.ok;
}

/** Handles one booking request. Returns an HTTP status and a JSON body. */
export async function handleBooking(input: unknown, ip: string): Promise<{ status: number; body: BookingResponse }> {
  const now = Date.now();
  if (!input || typeof input !== "object" || Array.isArray(input))
    return { status: 400, body: { ok: false, code: "invalid", message: "Something in the form was not readable." } };
  const data = input as Record<string, unknown>;

  // Hidden field that people never see. Bots fill it; pretend all is well.
  if (typeof data.website === "string" && data.website.trim() !== "") return { status: 200, body: { ok: true } };

  if (typeof data.elapsedMs !== "number" || data.elapsedMs < MIN_FILL_MS)
    return { status: 400, body: { ok: false, code: "too_fast", message: "That was quick. Wait a moment and send it again." } };

  if (rateLimited(ip, now))
    return { status: 429, body: { ok: false, code: "rate_limited", message: "Too many requests from this connection. Try again in a few minutes." } };

  const checked = validate(data, now);
  if ("ok" in checked) return { status: 400, body: checked };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Booking email not sent: RESEND_API_KEY is not set.");
    return { status: 503, body: { ok: false, code: "not_configured", message: "The booking form is not connected to email yet." } };
  }

  try {
    if (await sendEmail(apiKey, checked)) return { status: 200, body: { ok: true } };
  } catch (e) {
    console.error("Booking email failed:", e);
  }
  return { status: 502, body: { ok: false, code: "send_failed", message: "The email service did not accept the request." } };
}
