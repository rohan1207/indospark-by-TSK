import { jsonError, jsonOk, requireApiAdmin } from "@/lib/api";
import { getOrderAdmin, updateOrderAdmin } from "@/lib/fileOrders";

export async function GET(_request, { params }) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;

  const { id } = await params;
  const order = await getOrderAdmin(id);
  if (!order) return jsonError("Order not found", 404);
  return jsonOk({ order });
}

export async function PUT(request, { params }) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;

  const { id } = await params;
  const body = await request.json();
  const patch = {};
  if (body.status) patch.status = body.status;
  if (body.paymentStatus) patch.paymentStatus = body.paymentStatus;
  if (body.notes != null) patch.notes = body.notes;

  const order = await updateOrderAdmin(id, patch);
  if (!order) return jsonError("Order not found", 404);
  return jsonOk({ order });
}
