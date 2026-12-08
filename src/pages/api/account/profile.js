import { getCustomerSession } from "@/lib/customerSession";
import { findUserById, publicUser, updateUserProfile } from "@/lib/db/usersRepo";

export default async function handler(req, res) {
  const session = await getCustomerSession(req);
  if (!session?.userId) return res.status(401).json({ error: "Unauthorized" });

  if (req.method === "GET") {
    const user = await findUserById(session.userId);
    if (!user) return res.status(401).json({ error: "Unauthorized" });
    return res.status(200).json({ user: publicUser(user) });
  }

  if (req.method === "PUT") {
    try {
      const user = await updateUserProfile(session.userId, req.body || {});
      return res.status(200).json({ ok: true, user });
    } catch (err) {
      return res.status(400).json({ error: err.message || "Update failed" });
    }
  }

  res.setHeader("Allow", "GET, PUT");
  return res.status(405).json({ error: "Method not allowed" });
}
