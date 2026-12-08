import { createUser } from "@/lib/db/usersRepo";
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
    const { name, email, phone, password, confirmPassword } = req.body || {};
    if (!String(email || "").trim()) {
      return res.status(400).json({ error: "Email is required" });
    }
    if (!password || password !== confirmPassword) {
      return res.status(400).json({ error: "Passwords do not match" });
    }

    const user = await createUser({ name, email, phone, password });
    const token = await encryptCustomerSession({
      userId: user.id,
      email: user.email,
      name: user.name,
    });
    res.setHeader("Set-Cookie", buildSessionCookie(token));
    return res.status(201).json({ ok: true, user });
  } catch (err) {
    return res.status(400).json({ error: err.message || "Signup failed" });
  }
}
