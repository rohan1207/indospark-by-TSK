import { getCustomerSession } from "@/lib/customerSession";
import { findUserById, publicUser } from "@/lib/db/usersRepo";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const session = await getCustomerSession(req);
  if (!session?.userId) {
    return res.status(401).json({ error: "Unauthorized", user: null });
  }

  const user = await findUserById(session.userId);
  if (!user) {
    return res.status(401).json({ error: "Unauthorized", user: null });
  }

  return res.status(200).json({ ok: true, user: publicUser(user) });
}
