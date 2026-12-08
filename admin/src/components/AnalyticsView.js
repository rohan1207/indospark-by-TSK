"use client";

import { useEffect, useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function AnalyticsView() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch("/api/dashboard");
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Failed to load analytics");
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

  if (loading) return <p className="text-sm text-ink-muted">Loading analytics…</p>;
  if (error) {
    return (
      <p className="rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-sm text-brand">
        {error}
      </p>
    );
  }

  const totals = (data.visitsSeries || []).reduce(
    (acc, row) => {
      acc.visits += row.visits || 0;
      acc.pageViews += row.pageViews || 0;
      acc.uniqueVisitors += row.uniqueVisitors || 0;
      return acc;
    },
    { visits: 0, pageViews: 0, uniqueVisitors: 0 }
  );

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Analytics</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Website visit performance. Metrics fill in after the frontend tracking link is added.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Visits (14d)", totals.visits],
          ["Page views (14d)", totals.pageViews],
          ["Unique visitors (14d)", totals.uniqueVisitors],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-line bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              {label}
            </p>
            <p className="mt-2 text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-line bg-white p-5">
        <h2 className="mb-4 text-base font-semibold">Traffic trend</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.visitsSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e8eaee" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(v) => v.slice(5)} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="visits" stroke="#c9342e" strokeWidth={2} dot={false} />
              <Line
                type="monotone"
                dataKey="pageViews"
                stroke="#24303c"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="uniqueVisitors"
                stroke="#4b6280"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        {data.note ? <p className="mt-3 text-xs text-ink-muted">{data.note}</p> : null}
      </div>
    </div>
  );
}
