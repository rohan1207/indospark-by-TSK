import { verifyAdminLogin } from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api";

export async function POST(request) {
  try {
    const body = await request.json();
    const email = String(body.email || "");
    const password = String(body.password || "");

    if (!email || !password) {
      return jsonError("Email and password are required.");
    }

    const result = await verifyAdminLogin(email, password);
    if (!result.ok) return jsonError(result.error, 401);
    return jsonOk({ ok: true });
  } catch (err) {
    return jsonError(err.message || "Login failed", 500);
  }
}
