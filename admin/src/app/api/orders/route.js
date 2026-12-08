import { jsonOk, requireApiAdmin } from "@/lib/api";
import { listOrdersAdmin } from "@/lib/fileOrders";

export async function GET(request) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") || "";
  const orders = await listOrdersAdmin({ status: status || undefined, limit: 200 });
  return jsonOk({ orders, source: process.env.MONGODB_URI ? "mongo" : "file" });
}
