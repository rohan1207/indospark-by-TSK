"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

function money(n) {
  return `₹${Number(n || 0).toLocaleString("en-IN")}`;
}

export default function OrderDetailView({ id }) {
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    setError("");
    try {
      const res = await fetch(`/api/orders/${id}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to load order");
      setOrder(json.order);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const updateStatus = async (status) => {
    setBusy(true);
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Update failed");
      setOrder(json.order);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (error && !order) {
    return (
      <p className="rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-sm text-brand">
        {error}
      </p>
    );
  }

  if (!order) return <p className="text-sm text-ink-muted">Loading order…</p>;

  const addr = order.shippingAddress || {};

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Link href="/orders" className="text-sm font-medium text-brand hover:underline">
            ← All orders
          </Link>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
            {order.orderNumber}
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            {order.createdAt ? new Date(order.createdAt).toLocaleString("en-IN") : ""} ·{" "}
            {order.source || "website"}
          </p>
        </div>
        <select
          className="field-input max-w-xs"
          disabled={busy}
          value={order.status}
          onChange={(e) => updateStatus(e.target.value)}
        >
          {["pending", "confirmed", "paid", "shipped", "delivered", "cancelled"].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {error ? (
        <p className="rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-sm text-brand">
          {error}
        </p>
      ) : null}

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <section className="rounded-2xl border border-line bg-white p-5">
            <h2 className="text-base font-semibold">Line items</h2>
            <ul className="mt-4 divide-y divide-line">
              {(order.items || []).map((item, i) => (
                <li key={`${item.productId}-${i}`} className="flex justify-between gap-3 py-3 text-sm">
                  <div>
                    <p className="font-medium text-ink">{item.name}</p>
                    <p className="text-xs text-ink-muted">
                      {item.sku || item.productId} · qty {item.qty}
                      {item.totalPieces != null ? ` · ${item.totalPieces} pcs` : ""}
                    </p>
                    {item.optionsLabel ? (
                      <p className="mt-1 text-xs text-ink-muted">{item.optionsLabel}</p>
                    ) : null}
                  </div>
                  <p className="font-semibold tabular-nums">
                    {money(item.price * item.qty)}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-1 border-t border-line pt-4 text-sm">
              <div className="flex justify-between text-ink-muted">
                <span>Subtotal</span>
                <span>{money(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-ink-muted">
                <span>Shipping</span>
                <span>{money(order.shippingFee)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-ink">
                <span>Total</span>
                <span>{money(order.total)}</span>
              </div>
            </div>
          </section>

          {order.notes ? (
            <section className="rounded-2xl border border-line bg-white p-5">
              <h2 className="text-base font-semibold">Notes</h2>
              <p className="mt-2 whitespace-pre-wrap text-sm text-ink-muted">{order.notes}</p>
            </section>
          ) : null}
        </div>

        <div className="space-y-4">
          <section className="rounded-2xl border border-line bg-white p-5 text-sm">
            <h2 className="text-base font-semibold">Customer</h2>
            <p className="mt-3 font-medium">{order.customerName}</p>
            <p className="text-ink-muted">{order.customerEmail}</p>
            <p className="text-ink-muted">{order.customerPhone}</p>
            {order.userId ? (
              <p className="mt-2 text-xs text-ink-muted">Account userId: {order.userId}</p>
            ) : null}
          </section>

          <section className="rounded-2xl border border-line bg-white p-5 text-sm">
            <h2 className="text-base font-semibold">Shipping</h2>
            <p className="mt-3 text-ink-muted">
              {addr.fullName}
              <br />
              {addr.address}
              <br />
              {addr.city}
              {addr.state ? `, ${addr.state}` : ""} {addr.pincode}
            </p>
            <p className="mt-2 capitalize text-ink-muted">
              Method: {order.deliveryMethod || "—"}
            </p>
          </section>

          <section className="rounded-2xl border border-line bg-white p-5 text-sm">
            <h2 className="text-base font-semibold">Payment</h2>
            <p className="mt-3 capitalize">
              {order.paymentMethod || "—"} · {order.paymentStatus || "unpaid"}
            </p>
            {order.razorpayOrderId ? (
              <p className="mt-2 break-all text-xs text-ink-muted">
                Razorpay order: {order.razorpayOrderId}
              </p>
            ) : null}
            {order.razorpayPaymentId ? (
              <p className="mt-1 break-all text-xs text-ink-muted">
                Payment: {order.razorpayPaymentId}
              </p>
            ) : null}
          </section>
        </div>
      </div>
    </div>
  );
}
