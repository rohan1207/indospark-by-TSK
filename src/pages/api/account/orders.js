import { getCustomerSession } from "@/lib/customerSession";
import { listOrders } from "@/lib/orders";
import { findUserById } from "@/lib/db/usersRepo";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const session = await getCustomerSession(req);
  if (!session?.userId) return res.status(401).json({ error: "Unauthorized" });

  const user = await findUserById(session.userId);
  const byUser = await listOrders({ userId: session.userId, limit: 100 });
  const byEmail = user?.email
    ? await listOrders({ email: user.email, limit: 100 })
    : [];

  const map = new Map();
  for (const order of [...byUser, ...byEmail]) {
    const key = order.orderNumber || order.id;
    if (!map.has(key)) map.set(key, order);
  }

  const orders = Array.from(map.values()).sort((a, b) =>
    String(b.createdAt || "").localeCompare(String(a.createdAt || ""))
  );

  return res.status(200).json({ orders });
}
