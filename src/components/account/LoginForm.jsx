"use client";

import { useState } from "react";
import { useRouter } from "next/router";
import { useAuth } from "@/components/account/AuthContext";

const inputClass =
  "h-11 w-full rounded-xl border border-black/15 bg-white px-3.5 text-[15px] text-ink outline-none transition placeholder:text-ink/35 focus:border-brand focus:ring-2 focus:ring-brand/15";

export default function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const next = typeof router.query.next === "string" ? router.query.next : "/account";

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await login(loginId, password);
      router.replace(next.startsWith("/") ? next : "/account");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-3.5">
      <div>
        <label className="mb-1.5 block text-[12px] font-semibold text-ink/55">
          <span className="text-brand">*</span> Email or phone
        </label>
        <input
          className={inputClass}
          value={loginId}
          onChange={(e) => setLoginId(e.target.value)}
          placeholder="you@company.com or mobile"
          autoComplete="username"
          required
        />
      </div>
      <div>
        <label className="mb-1.5 block text-[12px] font-semibold text-ink/55">
          <span className="text-brand">*</span> Password
        </label>
        <input
          type="password"
          className={inputClass}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          autoComplete="current-password"
          required
        />
      </div>
      {error ? (
        <p className="rounded-xl border border-brand/20 bg-brand/5 px-3 py-2 text-sm text-brand">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={busy}
        className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-brand text-[12px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-brand-deep disabled:opacity-60"
      >
        {busy ? "Signing in…" : "Continue"}
      </button>
      <button
        type="button"
        className="text-[14px] font-medium text-ink/55 underline decoration-ink/25 underline-offset-2 transition hover:text-brand"
        onClick={() =>
          setError("Password reset will be available soon. Contact support if you need help.")
        }
      >
        Forgot password?
      </button>
    </form>
  );
}
