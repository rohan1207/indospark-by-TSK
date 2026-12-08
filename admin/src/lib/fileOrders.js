import { readCollection, withDb, nowIso } from "@/lib/sharedDb";
import { connectMongo, isMongoConfigured } from "@/lib/mongodb";
import { Order } from "@/lib/models/Order";

function sanitize(order) {
  if (!order) return null;
  const obj = typeof order.toObject === "function" ? order.toObject() : { ...order };
  if (obj._id && !obj.id) obj.id = String(obj._id);
  return obj;
}

export async function listOrdersAdmin({ status, limit = 200 } = {}) {
  if (isMongoConfigured()) {
    await connectMongo();
    const filter = status ? { status } : {};
    const orders = await Order.find(filter).sort({ createdAt: -1 }).limit(limit).lean();
    return orders.map(sanitize);
  }

  let orders = readCollection("orders");
  if (status) orders = orders.filter((o) => o.status === status);
  return orders.slice(0, limit);
}

export async function getOrderAdmin(id) {
  if (isMongoConfigured()) {
    await connectMongo();
    const order =
      (await Order.findById(id).catch(() => null)) ||
      (await Order.findOne({ orderNumber: id })) ||
      (await Order.findOne({ id }));
    return sanitize(order);
  }

  return (
    readCollection("orders").find(
      (o) => o.id === id || o.orderNumber === id || String(o._id) === id
    ) || null
  );
}

export async function updateOrderAdmin(id, patch) {
  if (isMongoConfigured()) {
    await connectMongo();
    const order = await getOrderAdmin(id);
    if (!order) return null;
    const doc = await Order.findById(order._id || order.id);
    if (!doc) return null;
    Object.assign(doc, patch);
    await doc.save();
    return sanitize(doc);
  }

  return withDb((db) => {
    const idx = db.orders.findIndex(
      (o) => o.id === id || o.orderNumber === id || String(o._id) === id
    );
    if (idx < 0) return null;
    db.orders[idx] = { ...db.orders[idx], ...patch, updatedAt: nowIso() };
    return db.orders[idx];
  });
}
