import { verifyUserCredentials } from "@/lib/db/usersRepo";
import {
  buildSessionCookie,
  encryptCustomerSession,
} from "@/lib/customerSession";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { login, password } = req.body || {};
    if (!login || !password) {
      return res.status(400).json({ error: "Email/phone and password are required" });
    }

    const user = await verifyUserCredentials(login, password);
    if (!user) {
      return res.status(401).json({ error: "Invalid email/phone or password" });
    }

    const token = await encryptCustomerSession({
      userId: user.id,
      email: user.email,
      name: user.name,
    });
    res.setHeader("Set-Cookie", buildSessionCookie(token));
    return res.status(200).json({ ok: true, user });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Login failed" });
  }
}
