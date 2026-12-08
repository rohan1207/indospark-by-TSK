"use client";

import { useState } from "react";
import { useRouter } from "next/router";
import { useAuth } from "@/components/account/AuthContext";

const inputClass =
  "h-10 w-full rounded-xl border border-black/15 bg-white px-3 text-[14px] text-ink outline-none transition placeholder:text-ink/35 focus:border-brand focus:ring-2 focus:ring-brand/15";

export default function SignupForm() {
  const { signup } = useAuth();
  const router = useRouter();
  const next = typeof router.query.next === "string" ? router.query.next : "/account";
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await signup(form);
      router.replace(next.startsWith("/") ? next : "/account");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-2.5">
      <div>
        <label className="mb-1 block text-[11px] font-semibold text-ink/55">
          <span className="text-brand">*</span> Full name
        </label>
        <input className={inputClass} value={form.name} onChange={set("name")} required />
      </div>
      <div>
        <label className="mb-1 block text-[11px] font-semibold text-ink/55">
          <span className="text-brand">*</span> Email
        </label>
        <input
          type="email"
          className={inputClass}
          value={form.email}
          onChange={set("email")}
          required
        />
      </div>
      <div>
        <label className="mb-1 block text-[11px] font-semibold text-ink/55">Phone</label>
        <input
          type="tel"
          className={inputClass}
          value={form.phone}
          onChange={set("phone")}
          placeholder="10-digit mobile"
        />
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-[11px] font-semibold text-ink/55">
            <span className="text-brand">*</span> Password
          </label>
          <input
            type="password"
            className={inputClass}
            value={form.password}
            onChange={set("password")}
            minLength={6}
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-semibold text-ink/55">
            <span className="text-brand">*</span> Confirm
          </label>
          <input
            type="password"
            className={inputClass}
            value={form.confirmPassword}
            onChange={set("confirmPassword")}
            minLength={6}
            required
          />
        </div>
      </div>
      {error ? (
        <p className="rounded-xl border border-brand/20 bg-brand/5 px-3 py-1.5 text-[13px] text-brand">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={busy}
        className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-brand text-[12px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-brand-deep disabled:opacity-60"
      >
        {busy ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}
