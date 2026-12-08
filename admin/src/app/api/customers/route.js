import { jsonOk, requireApiAdmin } from "@/lib/api";
import { readCollection } from "@/lib/sharedDb";
import { connectMongo, isMongoConfigured } from "@/lib/mongodb";
import { Customer } from "@/lib/models/Customer";

export async function GET(request) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;

  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();

  if (isMongoConfigured()) {
    await connectMongo();
    const filter = q
      ? {
          $or: [
            { name: new RegExp(q, "i") },
            { email: new RegExp(q, "i") },
            { phone: new RegExp(q, "i") },
            { company: new RegExp(q, "i") },
          ],
        }
      : {};
    const customers = await Customer.find(filter)
      .sort({ updatedAt: -1 })
      .limit(200)
      .lean();
    return jsonOk({ customers });
  }

  const users = readCollection("users").map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    phone: u.phone,
    company: u.company || "",
    orderCount: 0,
    totalSpent: 0,
    source: "account",
  }));
  const customers = readCollection("customers");
  const merged = [...customers, ...users];
  const filtered = q
    ? merged.filter(
        (c) =>
          String(c.name || "").toLowerCase().includes(q) ||
          String(c.email || "").toLowerCase().includes(q) ||
          String(c.phone || "").includes(q) ||
          String(c.company || "").toLowerCase().includes(q)
      )
    : merged;

  return jsonOk({ customers: filtered.slice(0, 200) });
}
