import { readCollection } from "@/lib/sharedDb";
import { isMongoConfigured } from "@/lib/mongodb";

export function fileDashboardStats() {
  const orders = readCollection("orders");
  const customers = readCollection("customers");
  const users = readCollection("users");
  const chats = readCollection("chats");
  const products = readCollection("products");
  const categories = readCollection("categories");
  const news = readCollection("news");

  const revenue = orders
    .filter((o) => o.status !== "cancelled" && (o.paymentStatus === "paid" || o.status === "paid"))
    .reduce((n, o) => n + Number(o.total || 0), 0);

  const orderStatusMap = {};
  for (const o of orders) {
    const key = o.status || "pending";
    orderStatusMap[key] = (orderStatusMap[key] || 0) + 1;
  }

  return {
    overview: {
      products: products.length,
      categories: categories.length,
      orders: orders.length,
      customers: Math.max(customers.length, users.length),
      news: news.length,
      revenue,
      openChats: chats.filter((c) => c.status === "open").length,
    },
    recentOrders: orders.slice(0, 6),
    recentNews: news.slice(0, 5),
    productsByCategory: [],
    orderStatus: Object.entries(orderStatusMap).map(([status, count]) => ({
      status,
      count,
    })),
    visitsSeries: Array.from({ length: 14 }).map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (13 - i));
      return {
        date: d.toISOString().slice(0, 10),
        visits: 0,
        pageViews: 0,
        uniqueVisitors: 0,
      };
    }),
    note: isMongoConfigured()
      ? null
      : "Using local shared data store (data/store.json). Set MONGODB_URI on both apps for production.",
  };
}
