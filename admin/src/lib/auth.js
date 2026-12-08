import "server-only";
import { timingSafeEqual } from "crypto";
import { redirect } from "next/navigation";
import { createSession, deleteSession, requireSession } from "@/lib/session";

function safeEqual(a, b) {
  const left = Buffer.from(String(a ?? ""));
  const right = Buffer.from(String(b ?? ""));
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function getAdminCredentials() {
  return {
    email: process.env.ADMIN_EMAIL || "",
    password: process.env.ADMIN_PASSWORD || "",
  };
}

export function isAuthConfigured() {
  const { email, password } = getAdminCredentials();
  return Boolean(
    email &&
      password &&
      password !== "change-me-to-a-strong-password" &&
      process.env.SESSION_SECRET &&
      process.env.SESSION_SECRET.length >= 16
  );
}

export async function verifyAdminLogin(email, password) {
  const creds = getAdminCredentials();
  if (!creds.email || !creds.password) {
    return { ok: false, error: "Admin credentials are not configured in .env" };
  }

  const emailOk = safeEqual(
    String(email).trim().toLowerCase(),
    String(creds.email).trim().toLowerCase()
  );
  const passwordOk = safeEqual(password, creds.password);

  if (!emailOk || !passwordOk) {
    return { ok: false, error: "Invalid email or password" };
  }

  await createSession({ email: creds.email.trim().toLowerCase(), role: "admin" });
  return { ok: true };
}

export async function logoutAdmin() {
  await deleteSession();
}

export async function requireAdmin() {
  const session = await requireSession();
  if (!session) redirect("/login");
  return session;
}
