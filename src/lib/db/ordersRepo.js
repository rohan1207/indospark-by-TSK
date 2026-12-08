import { newId, nowIso, readCollection, withDb } from "@/lib/fileDb";
import { connectMongo, isMongoConfigured } from "@/lib/mongodb";
import { Order } from "@/lib/models/Order";
import { Customer } from "@/lib/models/Customer";

function sanitizeOrder(order) {
  if (!order) return null;
  const obj = typeof order.toObject === "function" ? order.toObject() : { ...order };
  if (obj._id && !obj.id) obj.id = String(obj._id);
  return obj;
}

export async function saveOrderRecord(data) {
  if (isMongoConfigured()) {
    await connectMongo();
    const order = await Order.create(data);
    return sanitizeOrder(order);
  }

  return withDb((db) => {
    const record = {
      id: newId("ord"),
      ...data,
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };
    db.orders.unshift(record);
    return record;
  });
}

export async function updateOrderByRazorpayId(razorpayOrderId, patch) {
  if (isMongoConfigured()) {
    await connectMongo();
    const order = await Order.findOneAndUpdate(
      { razorpayOrderId },
      { $set: patch },
      { new: true }
    );
    return sanitizeOrder(order);
  }

  return withDb((db) => {
    const idx = db.orders.findIndex((o) => o.razorpayOrderId === razorpayOrderId);
    if (idx < 0) return null;
    db.orders[idx] = {
      ...db.orders[idx],
      ...patch,
      updatedAt: nowIso(),
    };
    return db.orders[idx];
  });
}

export async function findOrderByNumber(orderNumber) {
  if (isMongoConfigured()) {
    await connectMongo();
    return sanitizeOrder(await Order.findOne({ orderNumber }));
  }
  return readCollection("orders").find((o) => o.orderNumber === orderNumber) || null;
}

export async function listOrders({ userId, email, limit = 100 } = {}) {
  if (isMongoConfigured()) {
    await connectMongo();
    const filter = {};
    if (userId) filter.userId = userId;
    if (email) filter.customerEmail = String(email).toLowerCase();
    const orders = await Order.find(filter).sort({ createdAt: -1 }).limit(limit).lean();
    return orders.map(sanitizeOrder);
  }

  let orders = readCollection("orders");
  if (userId) orders = orders.filter((o) => o.userId === userId);
  if (email) {
    const e = String(email).toLowerCase();
    orders = orders.filter((o) => String(o.customerEmail || "").toLowerCase() === e);
  }
  return orders.slice(0, limit);
}

export async function getOrderById(id) {
  if (isMongoConfigured()) {
    await connectMongo();
    const order =
      (await Order.findById(id).catch(() => null)) ||
      (await Order.findOne({ orderNumber: id })) ||
      (await Order.findOne({ id }));
    return sanitizeOrder(order);
  }
  return (
    readCollection("orders").find(
      (o) => o.id === id || o.orderNumber === id || String(o._id) === id
    ) || null
  );
}

export async function upsertCustomerFromCheckout({
  fullName,
  email,
  phone,
  company,
  city,
  total,
  paid,
  userId,
}) {
  if (!email) return null;

  if (isMongoConfigured()) {
    await connectMongo();
    const existing = await Customer.findOne({ email: email.toLowerCase() });
    if (existing) {
      existing.name = fullName || existing.name;
      existing.phone = phone || existing.phone;
      existing.company = company || existing.company;
      existing.city = city || existing.city;
      existing.orderCount = (existing.orderCount || 0) + 1;
      if (paid) existing.totalSpent = (existing.totalSpent || 0) + Number(total || 0);
      existing.lastOrderAt = new Date();
      await existing.save();
      return existing;
    }
    return Customer.create({
      name: fullName || "",
      email: email.toLowerCase(),
      phone: phone || "",
      company: company || "",
      city: city || "",
      orderCount: 1,
      totalSpent: paid ? Number(total || 0) : 0,
      lastOrderAt: new Date(),
    });
  }

  return withDb((db) => {
    const e = email.toLowerCase();
    const idx = db.customers.findIndex((c) => c.email === e);
    if (idx >= 0) {
      const cur = db.customers[idx];
      db.customers[idx] = {
        ...cur,
        name: fullName || cur.name,
        phone: phone || cur.phone,
        company: company || cur.company,
        city: city || cur.city,
        userId: userId || cur.userId,
        orderCount: (cur.orderCount || 0) + 1,
        totalSpent: (cur.totalSpent || 0) + (paid ? Number(total || 0) : 0),
        lastOrderAt: nowIso(),
        updatedAt: nowIso(),
      };
      return db.customers[idx];
    }
    const row = {
      id: newId("cus"),
      name: fullName || "",
      email: e,
      phone: phone || "",
      company: company || "",
      city: city || "",
      userId: userId || null,
      orderCount: 1,
      totalSpent: paid ? Number(total || 0) : 0,
      lastOrderAt: nowIso(),
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };
    db.customers.unshift(row);
    return row;
  });
}
