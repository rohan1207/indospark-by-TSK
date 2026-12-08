import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

export const metadata = {
  title: "Login · IndoSpark Admin",
};

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 15% 10%, rgba(201,52,46,0.18), transparent 55%), radial-gradient(ellipse 70% 50% at 90% 90%, rgba(36,48,60,0.22), transparent 50%), linear-gradient(160deg, #f7f7f8 0%, #eef0f3 45%, #e7ebf0 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E\")",
          backgroundSize: "180px 180px",
          mixBlendMode: "soft-light",
        }}
      />

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-3xl font-semibold tracking-tight text-steel sm:text-4xl">
            IndoSpark
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            Secure admin console for catalog, orders, and site overview
          </p>
        </div>

        <div className="rounded-2xl border border-black/8 bg-white/90 p-6 shadow-[0_24px_60px_rgba(28,37,46,0.12)] backdrop-blur-sm sm:p-8">
          <h1 className="mb-6 text-lg font-semibold text-ink">Admin sign in</h1>
          <Suspense fallback={<p className="text-sm text-ink-muted">Loading…</p>}>
            <LoginForm />
          </Suspense>
        </div>

        <p className="mt-5 text-center text-xs text-ink-muted">
          Protected area. Credentials are loaded from environment variables.
        </p>
      </div>
    </main>
  );
}
