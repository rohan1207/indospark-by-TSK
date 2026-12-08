import { SignJWT, jwtVerify } from "jose";
import { parseCookieHeader, serializeCookie } from "@/lib/cookieUtil";

export const CUSTOMER_COOKIE = "indospark_customer_session";
const DAYS = 14;

function getSecret() {
  const secret =
    process.env.CUSTOMER_SESSION_SECRET ||
    process.env.SESSION_SECRET ||
    "indospark-dev-customer-secret-change-me";
  return new TextEncoder().encode(secret);
}

export async function encryptCustomerSession(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${DAYS}d`)
    .sign(getSecret());
}

export async function decryptCustomerSession(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret(), {
      algorithms: ["HS256"],
    });
    return payload;
  } catch {
    return null;
  }
}

export function buildSessionCookie(token) {
  const expires = new Date(Date.now() + DAYS * 24 * 60 * 60 * 1000);
  return serializeCookie(CUSTOMER_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Lax",
    path: "/",
    expires,
  });
}

export function clearSessionCookie() {
  return serializeCookie(CUSTOMER_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Lax",
    path: "/",
    expires: new Date(0),
  });
}

export function readSessionToken(req) {
  const header = req.headers.cookie || "";
  const cookies = parseCookieHeader(header);
  return cookies[CUSTOMER_COOKIE] || null;
}

export async function getCustomerSession(req) {
  const token = readSessionToken(req);
  const payload = await decryptCustomerSession(token);
  if (!payload?.userId) return null;
  return payload;
}
