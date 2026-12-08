"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useAuth } from "@/components/account/AuthContext";
import { formatMoney } from "@/components/shop/CartWishlistContext";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "profile", label: "Profile" },
  { id: "orders", label: "Orders" },
  { id: "addresses", label: "Addresses" },
  { id: "support", label: "Support chat" },
];

const inputClass =
  "h-11 w-full rounded-xl border border-black/[0.08] bg-[#f7f6f4] px-3.5 text-[15px] text-ink outline-none transition focus:border-brand/40 focus:bg-white focus:ring-2 focus:ring-brand/15";

function money(n) {
  return formatMoney(n || 0);
}

function statusTone(status, paymentStatus) {
  if (paymentStatus === "paid" || status === "paid") return "bg-emerald-50 text-emerald-700";
  if (status === "cancelled") return "bg-brand/10 text-brand";
  return "bg-steel/10 text-steel";
}

export default function AccountDashboard() {
  const { user, loading, logout, refresh } = useAuth();
  const router = useRouter();
  const tab = typeof router.query.tab === "string" ? router.query.tab : "overview";
  const [orders, setOrders] = useState([]);
  const [chat, setChat] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    password: "",
  });
  const [addressForm, setAddressForm] = useState({
    label: "Site / office",
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    company: "",
    isDefault: false,
  });

  const setTab = (id) => {
    router.replace({ pathname: "/account", query: id === "overview" ? {} : { tab: id } }, undefined, {
      shallow: true,
    });
  };

  const loadOrders = useCallback(async () => {
    const res = await fetch("/api/account/orders");
    const json = await res.json();
    if (res.ok) setOrders(json.orders || []);
  }, []);

  const loadChat = useCallback(async () => {
    const res = await fetch("/api/account/chat");
    const json = await res.json();
    if (res.ok) setChat(json.chat);
  }, []);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/account/login?next=/account");
    }
  }, [loading, user, router]);

  useEffect(() => {
    if (!user) return;
    setProfile({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      company: user.company || "",
      password: "",
    });
    setAddressForm((f) => ({
      ...f,
      fullName: user.name || "",
      phone: user.phone || "",
    }));
    loadOrders();
    loadChat();
  }, [user, loadOrders, loadChat]);

  const stats = useMemo(() => {
    const paid = orders.filter((o) => o.paymentStatus === "paid" || o.status === "paid");
    const spend = paid.reduce((n, o) => n + Number(o.total || 0), 0);
    return {
      orders: orders.length,
      paid: paid.length,
      spend,
      addresses: user?.addresses?.length || 0,
    };
  }, [orders, user]);

  const saveProfile = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const payload = {
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        company: profile.company,
      };
      if (profile.password) payload.password = profile.password;
      const res = await fetch("/api/account/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Update failed");
      setNotice("Profile updated.");
      setProfile((p) => ({ ...p, password: "" }));
      await refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const saveAddress = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const res = await fetch("/api/account/addresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(addressForm),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not save address");
      setNotice("Address added.");
      setAddressForm((f) => ({
        ...f,
        label: "Site / office",
        address: "",
        city: "",
        state: "",
        pincode: "",
        isDefault: false,
      }));
      await refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const makeDefault = async (id) => {
    await fetch("/api/account/addresses", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, setDefault: true }),
    });
    await refresh();
  };

  const removeAddress = async (id) => {
    if (!confirm("Remove this address?")) return;
    await fetch("/api/account/addresses", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    await refresh();
  };

  const sendChat = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setBusy(true);
    try {
      const res = await fetch("/api/account/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: message, chatId: chat?.id }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not send");
      setChat(json.chat);
      setMessage("");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-[#f4f5f7] text-ink/45">
        Loading account…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f5f7]">
      <section className="relative overflow-hidden border-b border-black/[0.06] bg-[#1c252e] text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 85% 20%, rgba(201,52,46,0.35), transparent 55%), linear-gradient(135deg, rgba(255,255,255,0.04), transparent)",
          }}
        />
        <div className="relative mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-4 px-4 py-10 sm:px-5 lg:px-8">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Customer account
            </p>
            <h1 className="mt-2 text-[clamp(1.75rem,3vw,2.6rem)] font-semibold tracking-tight">
              {user.name}
            </h1>
            <p className="mt-2 text-[15px] text-white/60">
              {user.email}
              {user.phone ? ` · ${user.phone}` : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/shop"
              className="inline-flex h-10 items-center rounded-full bg-brand px-5 text-[14px] font-semibold text-white hover:bg-brand-deep"
            >
              Continue shopping
            </Link>
            <button
              type="button"
              onClick={async () => {
                await logout();
                router.push("/");
              }}
              className="inline-flex h-10 items-center rounded-full border border-white/20 px-5 text-[14px] font-semibold text-white/85 hover:bg-white/10"
            >
              Sign out
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1440px] gap-6 px-4 py-8 sm:px-5 lg:grid-cols-[240px_1fr] lg:px-8">
        <aside className="h-fit rounded-2xl border border-black/[0.06] bg-white p-3">
          <nav className="space-y-1">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex w-full items-center rounded-xl px-3 py-2.5 text-left text-[14px] font-semibold transition ${
                  tab === item.id
                    ? "bg-[#1c252e] text-white"
                    : "text-ink/65 hover:bg-black/[0.03] hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="space-y-5">
          {notice ? (
            <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              {notice}
            </p>
          ) : null}
          {error ? (
            <p className="rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-sm text-brand">
              {error}
            </p>
          ) : null}

          {tab === "overview" && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  ["Orders", stats.orders],
                  ["Paid orders", stats.paid],
                  ["Lifetime spent", money(stats.spend)],
                  ["Saved addresses", stats.addresses],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-black/[0.06] bg-white p-5"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/40">
                      {label}
                    </p>
                    <p className="mt-2 text-2xl font-semibold tracking-tight text-ink">{value}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-black/[0.06] bg-white p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-[16px] font-semibold text-ink">Recent orders</h2>
                  <button
                    type="button"
                    onClick={() => setTab("orders")}
                    className="text-[13px] font-semibold text-brand"
                  >
                    View all
                  </button>
                </div>
                {orders.length === 0 ? (
                  <p className="text-sm text-ink/50">
                    No orders yet.{" "}
                    <Link href="/shop" className="font-semibold text-brand">
                      Browse the catalog
                    </Link>
                  </p>
                ) : (
                  <ul className="divide-y divide-black/[0.05]">
                    {orders.slice(0, 4).map((order) => (
                      <li key={order.orderNumber || order.id} className="flex items-center justify-between gap-3 py-3">
                        <div>
                          <p className="font-semibold text-ink">{order.orderNumber}</p>
                          <p className="text-[13px] text-ink/45">
                            {order.items?.length || 0} item(s) ·{" "}
                            {order.createdAt
                              ? new Date(order.createdAt).toLocaleDateString("en-IN")
                              : ""}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{money(order.total)}</p>
                          <span
                            className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize ${statusTone(
                              order.status,
                              order.paymentStatus
                            )}`}
                          >
                            {order.paymentStatus || order.status}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {tab === "profile" && (
            <form
              onSubmit={saveProfile}
              className="space-y-4 rounded-2xl border border-black/[0.06] bg-white p-5 sm:p-6"
            >
              <h2 className="text-[16px] font-semibold text-ink">Profile details</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-ink/40">
                    Name
                  </label>
                  <input
                    className={inputClass}
                    value={profile.name}
                    onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-ink/40">
                    Email
                  </label>
                  <input
                    type="email"
                    className={inputClass}
                    value={profile.email}
                    onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-ink/40">
                    Phone
                  </label>
                  <input
                    className={inputClass}
                    value={profile.phone}
                    onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-ink/40">
                    Company
                  </label>
                  <input
                    className={inputClass}
                    value={profile.company}
                    onChange={(e) => setProfile((p) => ({ ...p, company: e.target.value }))}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-ink/40">
                    New password (optional)
                  </label>
                  <input
                    type="password"
                    className={inputClass}
                    value={profile.password}
                    onChange={(e) => setProfile((p) => ({ ...p, password: e.target.value }))}
                    placeholder="Leave blank to keep current"
                    minLength={6}
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex h-11 items-center rounded-full bg-[#1c252e] px-5 text-[14px] font-semibold text-white hover:bg-brand disabled:opacity-60"
              >
                {busy ? "Saving…" : "Save profile"}
              </button>
            </form>
          )}

          {tab === "orders" && (
            <div className="rounded-2xl border border-black/[0.06] bg-white p-5 sm:p-6">
              <h2 className="text-[16px] font-semibold text-ink">Order history</h2>
              <p className="mt-1 text-sm text-ink/45">
                Paid and quote requests placed with this account.
              </p>
              {orders.length === 0 ? (
                <p className="mt-6 text-sm text-ink/50">No orders yet.</p>
              ) : (
                <ul className="mt-5 space-y-4">
                  {orders.map((order) => (
                    <li
                      key={order.orderNumber || order.id}
                      className="rounded-2xl border border-black/[0.06] bg-[#fafafa] p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-ink">{order.orderNumber}</p>
                          <p className="mt-1 text-[13px] text-ink/45">
                            {order.createdAt
                              ? new Date(order.createdAt).toLocaleString("en-IN")
                              : ""}{" "}
                            · {order.paymentMethod || "—"} · {order.deliveryMethod || "—"}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-semibold">{money(order.total)}</p>
                          <span
                            className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize ${statusTone(
                              order.status,
                              order.paymentStatus
                            )}`}
                          >
                            {order.paymentStatus || order.status}
                          </span>
                        </div>
                      </div>
                      <ul className="mt-3 space-y-1 border-t border-black/[0.05] pt-3">
                        {(order.items || []).map((item, i) => (
                          <li
                            key={`${item.productId}-${i}`}
                            className="flex justify-between gap-3 text-[14px] text-ink/70"
                          >
                            <span>
                              {item.name} × {item.qty}
                              {item.optionsLabel ? (
                                <span className="mt-0.5 block text-[12px] text-ink/45">
                                  {item.optionsLabel}
                                </span>
                              ) : null}
                            </span>
                            <span className="tabular-nums">
                              {money(item.price * item.qty)}
                            </span>
                          </li>
                        ))}
                      </ul>
                      {order.shippingAddress ? (
                        <p className="mt-3 text-[13px] text-ink/45">
                          Ship to: {order.shippingAddress.address}, {order.shippingAddress.city}{" "}
                          {order.shippingAddress.pincode}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {tab === "addresses" && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-black/[0.06] bg-white p-5 sm:p-6">
                <h2 className="text-[16px] font-semibold text-ink">Saved addresses</h2>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {(user.addresses || []).length === 0 ? (
                    <p className="text-sm text-ink/50 md:col-span-2">
                      No addresses yet. Add a site or billing address below.
                    </p>
                  ) : (
                    user.addresses.map((addr) => (
                      <article
                        key={addr.id}
                        className={`rounded-2xl border p-4 ${
                          addr.isDefault
                            ? "border-brand/40 bg-brand/[0.03]"
                            : "border-black/[0.06] bg-[#fafafa]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-semibold text-ink">{addr.label}</p>
                            {addr.isDefault ? (
                              <p className="text-[11px] font-semibold uppercase tracking-wide text-brand">
                                Default
                              </p>
                            ) : null}
                          </div>
                        </div>
                        <p className="mt-2 text-[14px] leading-relaxed text-ink/65">
                          {addr.fullName}
                          <br />
                          {addr.address}
                          <br />
                          {addr.city}
                          {addr.state ? `, ${addr.state}` : ""} {addr.pincode}
                          <br />
                          {addr.phone}
                        </p>
                        <div className="mt-3 flex gap-2">
                          {!addr.isDefault ? (
                            <button
                              type="button"
                              onClick={() => makeDefault(addr.id)}
                              className="rounded-full border border-black/10 px-3 py-1.5 text-[12px] font-semibold"
                            >
                              Set default
                            </button>
                          ) : null}
                          <button
                            type="button"
                            onClick={() => removeAddress(addr.id)}
                            className="rounded-full border border-brand/20 px-3 py-1.5 text-[12px] font-semibold text-brand"
                          >
                            Remove
                          </button>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </div>

              <form
                onSubmit={saveAddress}
                className="space-y-4 rounded-2xl border border-black/[0.06] bg-white p-5 sm:p-6"
              >
                <h2 className="text-[16px] font-semibold text-ink">Add address</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["label", "Label"],
                    ["fullName", "Full name"],
                    ["phone", "Phone"],
                    ["company", "Company"],
                    ["address", "Street address"],
                    ["city", "City"],
                    ["state", "State"],
                    ["pincode", "Pincode"],
                  ].map(([key, label]) => (
                    <div key={key} className={key === "address" ? "sm:col-span-2" : ""}>
                      <label className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-ink/40">
                        {label}
                      </label>
                      <input
                        className={inputClass}
                        value={addressForm[key]}
                        onChange={(e) =>
                          setAddressForm((f) => ({ ...f, [key]: e.target.value }))
                        }
                        required={["address", "city", "pincode", "fullName"].includes(key)}
                      />
                    </div>
                  ))}
                </div>
                <label className="inline-flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={addressForm.isDefault}
                    onChange={(e) =>
                      setAddressForm((f) => ({ ...f, isDefault: e.target.checked }))
                    }
                  />
                  Set as default shipping address
                </label>
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex h-11 items-center rounded-full bg-[#1c252e] px-5 text-[14px] font-semibold text-white hover:bg-brand disabled:opacity-60"
                >
                  {busy ? "Saving…" : "Add address"}
                </button>
              </form>
            </div>
          )}

          {tab === "support" && (
            <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white">
              <div className="border-b border-black/[0.06] bg-[#1c252e] px-5 py-4 text-white">
                <h2 className="text-[16px] font-semibold">Support chat</h2>
                <p className="text-[13px] text-white/55">
                  Order help, delivery, technical selection — chat history is saved to your account.
                </p>
              </div>
              <div className="flex max-h-[420px] flex-col gap-3 overflow-y-auto bg-[#f7f8fa] p-4">
                {(chat?.messages || []).map((msg) => (
                  <div
                    key={msg.id}
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed ${
                      msg.from === "user"
                        ? "ml-auto bg-brand text-white"
                        : msg.from === "system"
                          ? "bg-white text-ink/55 ring-1 ring-black/[0.05]"
                          : "bg-white text-ink ring-1 ring-black/[0.05]"
                    }`}
                  >
                    <p>{msg.body}</p>
                    <p
                      className={`mt-1 text-[11px] ${
                        msg.from === "user" ? "text-white/70" : "text-ink/35"
                      }`}
                    >
                      {msg.createdAt ? new Date(msg.createdAt).toLocaleString("en-IN") : ""}
                    </p>
                  </div>
                ))}
              </div>
              <form onSubmit={sendChat} className="flex gap-2 border-t border-black/[0.06] p-4">
                <input
                  className={inputClass}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message…"
                />
                <button
                  type="submit"
                  disabled={busy || !message.trim()}
                  className="inline-flex h-11 shrink-0 items-center rounded-full bg-brand px-5 text-[14px] font-semibold text-white hover:bg-brand-deep disabled:opacity-60"
                >
                  Send
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
