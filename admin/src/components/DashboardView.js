"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Package,
  Tags,
  ShoppingCart,
  Users,
  Newspaper,
  IndianRupee,
} from "lucide-react";

const COLORS = ["#c9342e", "#24303c", "#4b6280", "#8a9bb0", "#d97706", "#1f7a4d"];

function money(n) {
  return `₹${Number(n || 0).toLocaleString("en-IN")}`;
}

function StatCard({ icon: Icon, label, value, hint }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            {label}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-ink">{value}</p>
          {hint ? <p className="mt-1 text-xs text-ink-muted">{hint}</p> : null}
        </div>
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-steel/5 text-steel">
          <Icon size={18} />
        </span>
      </div>
    </div>
  );
}

export default function DashboardView() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch("/api/dashboard");
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Failed to load dashboard");
        if (alive) setData(json);
      } catch (err) {
        if (alive) setError(err.message);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const pieData = useMemo(
    () =>
      (data?.productsByCategory || []).map((row) => ({
        name: row.categoryId || "uncategorized",
        value: row.count,
      })),
    [data]
  );

  if (loading) {
    return <p className="text-sm text-ink-muted">Loading dashboard…</p>;
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-brand/20 bg-brand/5 p-5 text-sm text-brand">
        {error}
        <p className="mt-2 text-ink-muted">
          Add <code className="rounded bg-white px-1">MONGODB_URI</code> in{" "}
          <code className="rounded bg-white px-1">admin/.env</code> to unlock live data.
        </p>
      </div>
    );
  }

  const o = data.overview;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">Dashboard</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Complete overview of catalog, commerce, visits, and news.
          </p>
        </div>
        <Link
          href="/products/new"
          className="inline-flex items-center rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-deep"
        >
          Add product
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        <StatCard icon={Package} label="Products" value={o.products} />
        <StatCard icon={Tags} label="Categories" value={o.categories} />
        <StatCard icon={ShoppingCart} label="Orders" value={o.orders} />
        <StatCard icon={Users} label="Customers" value={o.customers} />
        <StatCard icon={Newspaper} label="News / Events" value={o.news} />
        <StatCard icon={IndianRupee} label="Revenue" value={money(o.revenue)} />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="rounded-2xl border border-line bg-white p-5 xl:col-span-2">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-ink">Website visits</h2>
              <p className="text-xs text-ink-muted">Last 14 days performance</p>
            </div>
            <Link href="/analytics" className="text-sm font-medium text-brand hover:underline">
              Details
            </Link>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.visitsSeries}>
                <defs>
                  <linearGradient id="visitsFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c9342e" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#c9342e" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e8eaee" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(v) => v.slice(5)} />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="visits"
                  stroke="#c9342e"
                  fill="url(#visitsFill)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="pageViews"
                  stroke="#24303c"
                  fill="transparent"
                  strokeWidth={1.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          {data.note ? (
            <p className="mt-3 text-xs text-ink-muted">{data.note}</p>
          ) : null}
        </div>

        <div className="rounded-2xl border border-line bg-white p-5">
          <h2 className="text-base font-semibold text-ink">Products by category</h2>
          <p className="mb-4 text-xs text-ink-muted">Catalog distribution</p>
          <div className="h-56">
            {pieData.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={48} outerRadius={78}>
                    {pieData.map((entry, index) => (
                      <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-ink-muted">
                No products yet
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="rounded-2xl border border-line bg-white p-5">
          <h2 className="mb-4 text-base font-semibold text-ink">Order status</h2>
          <div className="h-52">
            {(data.orderStatus || []).length ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.orderStatus}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8eaee" />
                  <XAxis dataKey="status" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#24303c" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-ink-muted">
                Orders will appear after storefront checkout is linked.
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-ink">Recent orders</h2>
            <Link href="/orders" className="text-sm font-medium text-brand hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {(data.recentOrders || []).length === 0 ? (
              <p className="text-sm text-ink-muted">No orders yet.</p>
            ) : (
              data.recentOrders.map((order) => (
                <div
                  key={order._id}
                  className="flex items-center justify-between gap-3 border-b border-line pb-3 last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-ink">{order.orderNumber}</p>
                    <p className="text-xs text-ink-muted">
                      {order.customerName || order.customerEmail || "Customer"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{money(order.total)}</p>
                    <p className="text-xs capitalize text-ink-muted">{order.status}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-ink">News / Events</h2>
            <Link href="/news" className="text-sm font-medium text-brand hover:underline">
              Manage
            </Link>
          </div>
          <div className="space-y-3">
            {(data.recentNews || []).length === 0 ? (
              <p className="text-sm text-ink-muted">No news items yet.</p>
            ) : (
              data.recentNews.map((item) => (
                <div key={item._id} className="border-b border-line pb-3 last:border-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-brand">
                    {item.tag}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">{item.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-ink-muted">{item.excerpt}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
