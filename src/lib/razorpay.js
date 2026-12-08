import crypto from "crypto";
import https from "https";

const RAZORPAY_API = "https://api.razorpay.com/v1";

export function isRazorpayConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
  );
}

export function getRazorpayKeyId() {
  return process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "";
}

function authHeader() {
  const key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  const token = Buffer.from(`${key}:${secret}`).toString("base64");
  return `Basic ${token}`;
}

/** Amount in INR → paise integer for Razorpay */
export function toPaise(inr) {
  return Math.round(Number(inr) * 100);
}

function isTlsCertError(err) {
  const code = err?.cause?.code || err?.code || "";
  const msg = String(err?.cause?.message || err?.message || "");
  return (
    code === "UNABLE_TO_VERIFY_LEAF_SIGNATURE" ||
    code === "CERT_HAS_EXPIRED" ||
    code === "DEPTH_ZERO_SELF_SIGNED_CERT" ||
    msg.includes("certificate") ||
    msg.includes("SSL") ||
    msg.includes("TLS")
  );
}

/**
 * HTTPS JSON request that can relax TLS verification on Windows/corp proxy
 * setups where Node cannot see the system CA store.
 */
function httpsJson(pathname, { method = "GET", body, insecure = false } = {}) {
  const payload = body ? JSON.stringify(body) : null;
  const headers = {
    Authorization: authHeader(),
    Accept: "application/json",
  };
  if (payload) {
    headers["Content-Type"] = "application/json";
    headers["Content-Length"] = Buffer.byteLength(payload);
  }

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: "api.razorpay.com",
        path: pathname,
        method,
        headers,
        rejectUnauthorized: !insecure,
      },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const raw = Buffer.concat(chunks).toString("utf8");
          let data = {};
          try {
            data = raw ? JSON.parse(raw) : {};
          } catch {
            data = { raw };
          }
          resolve({ ok: res.statusCode >= 200 && res.statusCode < 300, status: res.statusCode, data });
        });
      }
    );
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function razorpayRequest(pathname, options = {}) {
  const allowInsecure =
    process.env.RAZORPAY_TLS_INSECURE === "1" ||
    process.env.NODE_ENV !== "production";

  try {
    return await httpsJson(pathname, { ...options, insecure: false });
  } catch (err) {
    if (allowInsecure && isTlsCertError(err)) {
      console.warn(
        "[razorpay] TLS verify failed; retrying with relaxed verification (dev/local only)."
      );
      return httpsJson(pathname, { ...options, insecure: true });
    }
    throw err;
  }
}

export async function createRazorpayOrder({ amountPaise, receipt, notes = {} }) {
  if (!isRazorpayConfigured()) {
    throw new Error("Razorpay is not configured. Add keys to .env.local");
  }

  const { ok, data } = await razorpayRequest("/v1/orders", {
    method: "POST",
    body: {
      amount: amountPaise,
      currency: "INR",
      receipt,
      notes,
    },
  });

  if (!ok) {
    throw new Error(
      data?.error?.description || data?.error?.reason || "Razorpay order create failed"
    );
  }
  return data;
}

export function verifyPaymentSignature({
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature,
}) {
  const body = `${razorpayOrderId}|${razorpayPaymentId}`;
  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");
  return expected === razorpaySignature;
}

export function makeOrderNumber() {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `IS-${stamp}${rand}`.slice(0, 18);
}
