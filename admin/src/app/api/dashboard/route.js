import { Product } from "@/lib/models/Product";
import { Category } from "@/lib/models/Category";
import { Order } from "@/lib/models/Order";
import { Customer } from "@/lib/models/Customer";
import { NewsItem } from "@/lib/models/NewsItem";
import { VisitMetric } from "@/lib/models/VisitMetric";
import { jsonError, jsonOk, requireApiAdmin } from "@/lib/api";
import { isMongoConfigured, connectMongo } from "@/lib/mongodb";
import { fileDashboardStats } from "@/lib/fileStoreStats";

function lastNDates(n) {
  const out = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i -= 1) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

export async function GET() {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;

  if (!isMongoConfigured()) {
    return jsonOk(fileDashboardStats());
  }

  try {
    await connectMongo();
    const [
      productCount,
      categoryCount,
      orderCount,
      customerCount,
      newsCount,
      recentOrders,
      recentNews,
      productsByCategory,
      orderStatus,
      visitRows,
    ] = await Promise.all([
      Product.countDocuments(),
      Category.countDocuments({ active: true }),
      Order.countDocuments(),
      Customer.countDocuments(),
      NewsItem.countDocuments({ published: true }),
      Order.find().sort({ createdAt: -1 }).limit(6).lean(),
      NewsItem.find().sort({ publishedAt: -1, createdAt: -1 }).limit(5).lean(),
      Product.aggregate([
        { $group: { _id: "$categoryId", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Order.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      VisitMetric.find({ date: { $in: lastNDates(14) } })
        .sort({ date: 1 })
        .lean(),
    ]);

    const dates = lastNDates(14);
    const visitMap = Object.fromEntries(visitRows.map((r) => [r.date, r]));
    const visitsSeries = dates.map((date) => ({
      date,
      visits: visitMap[date]?.visits || 0,
      pageViews: visitMap[date]?.pageViews || 0,
      uniqueVisitors: visitMap[date]?.uniqueVisitors || 0,
    }));

    const revenue = await Order.aggregate([
      {
        $match: {
          status: { $ne: "cancelled" },
          $or: [{ paymentStatus: "paid" }, { status: "paid" }],
        },
      },
      { $group: { _id: null, total: { $sum: "$total" } } },
    ]);

    return jsonOk({
      overview: {
        products: productCount,
        categories: categoryCount,
        orders: orderCount,
        customers: customerCount,
        news: newsCount,
        revenue: revenue[0]?.total || 0,
      },
      recentOrders,
      recentNews,
      productsByCategory: productsByCategory.map((r) => ({
        categoryId: r._id || "uncategorized",
        count: r.count,
      })),
      orderStatus: orderStatus.map((r) => ({
        status: r._id || "unknown",
        count: r.count,
      })),
      visitsSeries,
      note:
        visitRows.length === 0
          ? "Visit metrics will populate once the storefront is linked and sending analytics."
          : null,
    });
  } catch (err) {
    return jsonError(err.message || "Failed to load dashboard", 500);
  }
}
