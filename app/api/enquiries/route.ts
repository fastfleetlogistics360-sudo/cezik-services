import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const requests = new Map<string, number[]>();
const recipient = process.env.CONTACT_RECIPIENT_EMAIL ?? "olasunkanmijoshua765@gmail.com";

function clean(value: unknown, max = 500) {
  return String(value ?? "").trim().replace(/[<>]/g, "").slice(0, max);
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (requests.get(ip) ?? []).filter((time) => now - time < 15 * 60 * 1000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many requests. Please wait a few minutes or call us." }, { status: 429 });

  const body = await request.json().catch(() => ({}));
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const fields = {
    name: clean(body.name, 100), email: clean(body.email, 160), phone: clean(body.phone, 40),
    state: clean(body.state, 80), city: clean(body.city, 80), service: clean(body.service, 120),
    property: clean(body.property, 120), date: clean(body.date, 40), frequency: clean(body.frequency, 80),
    details: clean(body.details, 2000),
  };
  if (!fields.name || !fields.email || !fields.phone || !fields.service || !fields.details) {
    return NextResponse.json({ error: "Please complete the required fields." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: "Email delivery is being configured. Please call (973) 524 8257 for immediate assistance." }, { status: 503 });
  }

  const rows = Object.entries(fields).map(([label, value]) => `<tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:700;text-transform:capitalize">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb">${escapeHtml(value || "Not provided")}</td></tr>`).join("");
  const resend = new Resend(process.env.RESEND_API_KEY);
  const result = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL ?? "CEZIK Services <bookings@cezikservices.com>",
    to: recipient,
    replyTo: fields.email,
    subject: `New CEZIK booking request from ${fields.name}`,
    html: `<div style="font-family:Arial,sans-serif;color:#102b46;max-width:680px"><h1 style="color:#072b52">New cleaning enquiry</h1><p>A visitor submitted a booking request through cezikservices.com.</p><table style="width:100%;border-collapse:collapse">${rows}</table></div>`,
  });
  if (result.error) return NextResponse.json({ error: "Your request could not be sent. Please try again or call us." }, { status: 502 });
  requests.set(ip, [...recent, now]);
  return NextResponse.json({ ok: true });
}
