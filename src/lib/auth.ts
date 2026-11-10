import crypto from "crypto";
import { cookies } from "next/headers";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "anubhavsingh.dev@gmail.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "anubhav@admin2025";
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || "anubhav-portfolio-dev-secret-session-key-32-characters";
const COOKIE_NAME = "portfolio_admin_session";

export function signToken(payload: string): string {
  const hmac = crypto.createHmac("sha256", SESSION_SECRET);
  hmac.update(payload);
  const signature = hmac.digest("hex");
  return `${payload}.${signature}`;
}

export function verifyToken(token: string): boolean {
  try {
    const parts = token.split(".");
    if (parts.length !== 2) return false;
    const [payload, signature] = parts;
    const expected = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
    return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  } catch {
    return false;
  }
}

export function validateCredentials(email: string, pass: string): boolean {
  const cleanEmail = email.trim().toLowerCase();
  const targetEmail = ADMIN_EMAIL.trim().toLowerCase();
  return cleanEmail === targetEmail && pass === ADMIN_PASSWORD;
}

export function getAdminSessionCookieName(): string {
  return COOKIE_NAME;
}

export async function isCurrentUserAdmin(): Promise<boolean> {
  const cookieStore = cookies();
  const sessionCookie = cookieStore.get(COOKIE_NAME);
  if (!sessionCookie || !sessionCookie.value) return false;
  return verifyToken(sessionCookie.value);
}

