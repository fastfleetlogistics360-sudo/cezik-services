import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

export const ADMIN_COOKIE = "cezik_admin_session";
const SESSION_SECONDS = 60 * 60 * 8;

function safeEqual(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

function secret() {
  return process.env.ADMIN_SESSION_SECRET ?? "";
}

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

export function adminIsConfigured() {
  return Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD && secret().length >= 32);
}

export function verifyAdminCredentials(username: string, password: string) {
  if (!adminIsConfigured()) return false;
  return safeEqual(username, process.env.ADMIN_USERNAME ?? "") && safeEqual(password, process.env.ADMIN_PASSWORD ?? "");
}

export function createAdminSession() {
  const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const value = `admin.${expires}`;
  return `${value}.${sign(value)}`;
}

export function verifyAdminSession(token?: string) {
  if (!token || !adminIsConfigured()) return false;
  const [role, expiry, signature] = token.split(".");
  if (role !== "admin" || !expiry || !signature || Number(expiry) < Math.floor(Date.now() / 1000)) return false;
  return safeEqual(signature, sign(`${role}.${expiry}`));
}

export function requestIsAdmin(request: NextRequest) {
  return verifyAdminSession(request.cookies.get(ADMIN_COOKIE)?.value);
}

export const adminCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
  maxAge: SESSION_SECONDS,
};
