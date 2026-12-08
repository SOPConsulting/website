import { NextResponse } from "next/server";
import { Resend } from "resend";
import { normalise, validate } from "@/lib/enquiry";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/*
 * POST /api/enquiry
 * Sends the enquiry to the inbox(es) in ENQUIRY_TO via Resend.
 * Secrets live only in server environment variables (see .env.example / SETUP.md).
 *
 * Responses:
 *   200 { ok: true }                     — Resend accepted the email
 *   400 { error: "invalid", fields }     — validation failed
 *   403 / 429                            — blocked origin / too many attempts
 *   503 { error: "not_configured" }      — email delivery not set up yet
 *   502 { error: "send_failed" }         — Resend rejected or was unreachable
 */

const MIN_FILL_MS = 3000; // humans take longer than this to complete the form
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// Best-effort per-instance limiter. On serverless hosts each instance has its own
// memory, so treat this as a speed bump, not a guarantee.
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  // Reject cross-site posts.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    } catch {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field. Bots get a quiet 200
  // so they don't retry; nothing is sent.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const startedAt = Number(body.startedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json(
      { error: "too_fast", message: "That was quicker than expected — please check your details and try again." },
      { status: 400 }
    );
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "rate_limited", message: "Too many attempts. Please wait a few minutes, or email us directly." },
      { status: 429 }
    );
  }

  const input = normalise(body);
  const fields = validate(input);
  if (Object.keys(fields).length) {
    return NextResponse.json({ error: "invalid", fields }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = (process.env.ENQUIRY_TO ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  // ENQUIRY_FROM wins; otherwise use the domain the Vercel–Resend integration verified.
  const from =
    process.env.ENQUIRY_FROM ||
    (process.env.RESEND_EMAIL_DOMAIN ? `SOP Website <enquiries@${process.env.RESEND_EMAIL_DOMAIN}>` : undefined);
  if (!apiKey || !to.length || !from) {
    console.error("[enquiry] Email delivery is not configured: set RESEND_API_KEY, ENQUIRY_TO and ENQUIRY_FROM (or RESEND_EMAIL_DOMAIN).");
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const subject = `Website enquiry — ${input.name.replace(/[\r\n]+/g, " ").slice(0, 80)}`;
  const text = [
    "New enquiry from the SOP website",
    "",
    `Name:  ${input.name}`,
    `Email: ${input.email}`,
    `Phone: ${input.phone}`,
    "",
    "Project / enquiry:",
    input.message,
  ].join("\n");
  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#1d1f22">
      <p style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8a6a18;margin:0 0 16px">New enquiry · SOP website</p>
      <table cellpadding="6" style="border-collapse:collapse">
        <tr><td style="color:#62625f">Name</td><td><strong>${esc(input.name)}</strong></td></tr>
        <tr><td style="color:#62625f">Email</td><td><a href="mailto:${esc(input.email)}">${esc(input.email)}</a></td></tr>
        <tr><td style="color:#62625f">Phone</td><td><a href="tel:${esc(input.phone.replace(/[^\d+]/g, ""))}">${esc(input.phone)}</a></td></tr>
      </table>
      <p style="margin:20px 0 6px;color:#62625f">Project / enquiry</p>
      <div style="white-space:pre-wrap;border-left:3px solid #c9a03a;padding-left:14px">${esc(input.message)}</div>
      <p style="margin-top:24px;font-size:12px;color:#62625f">Reply to this email to respond directly to ${esc(input.name)}.</p>
    </div>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({ from, to, replyTo: input.email, subject, text, html });
    if (error) {
      console.error("[enquiry] Resend rejected the message:", error);
      return NextResponse.json({ error: "send_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("[enquiry] Resend request failed:", err);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
