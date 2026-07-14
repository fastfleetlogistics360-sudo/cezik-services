import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, adminCookieOptions, adminIsConfigured, createAdminSession, verifyAdminCredentials } from "../../../lib/admin-auth";

const attempts = new Map<string, { count: number; resetAt: number }>();

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const attempt = attempts.get(ip);
  if (attempt && attempt.resetAt > now && attempt.count >= 8) {
    return NextResponse.json({ error: "Too many sign-in attempts. Please wait before trying again." }, { status: 429 });
  }
  if (!adminIsConfigured()) return NextResponse.json({ error: "Admin access has not been configured." }, { status: 503 });
  const body = await request.json().catch(() => ({}));
  if (!verifyAdminCredentials(String(body.username ?? ""), String(body.password ?? ""))) {
    attempts.set(ip, { count: attempt && attempt.resetAt > now ? attempt.count + 1 : 1, resetAt: now + 15 * 60 * 1000 });
    return NextResponse.json({ error: "Incorrect username or password." }, { status: 401 });
  }
  attempts.delete(ip);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, createAdminSession(), adminCookieOptions);
  return response;
}
