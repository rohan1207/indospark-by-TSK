"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

export default function CustomersManager() {
  const [customers, setCustomers] = useState([]);
  const [q, setQ] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (q.trim()) params.set("q", q.trim());
      const res = await fetch(`/api/customers?${params}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to load customers");
      setCustomers(json.customers || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Customers</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Customer records will sync from the storefront when checkout is connected.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-[240px] flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input
            className="field-input pl-9"
            placeholder="Search name, email, company…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && load()}
          />
        </div>
        <button
          type="button"
          onClick={load}
          className="rounded-xl bg-steel px-4 py-2.5 text-sm font-semibold text-white"
        >
          Search
        </button>
      </div>

      {error ? (
        <p className="rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-sm text-brand">
          {error}
        </p>
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-line bg-paper/80 text-xs uppercase tracking-wide text-ink-muted">
            <tr>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Orders</th>
              <th className="px-4 py-3">Spent</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-ink-muted">
                  Loading…
                </td>
              </tr>
            ) : customers.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-ink-muted">
                  No customers yet.
                </td>
              </tr>
            ) : (
              customers.map((customer) => (
                <tr key={customer._id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3">
                    <p className="font-medium">{customer.name || "—"}</p>
                    <p className="text-xs text-ink-muted">{customer.email}</p>
                  </td>
                  <td className="px-4 py-3 text-ink-muted">{customer.company || "—"}</td>
                  <td className="px-4 py-3">{customer.orderCount || 0}</td>
                  <td className="px-4 py-3">
                    ₹{Number(customer.totalSpent || 0).toLocaleString("en-IN")}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
