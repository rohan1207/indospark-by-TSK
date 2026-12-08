import Image from "next/image";
import Link from "next/link";

const BENEFITS = [
  "Order chemical and mechanical anchors online, anytime",
  "Check pricing and stock for site-ready products",
  "Track order history and delivery status",
  "Save site addresses for faster checkout",
  "Chat with IndoSpark support from your account",
  "Built for professional contractors and project teams",
];

/** Utility strip (h-11) + main nav (h-[3.85rem]) ≈ 6.6rem */
const AUTH_VIEWPORT =
  "min-h-[calc(100svh-6.6rem)] lg:h-[calc(100svh-6.6rem)]";

export default function AuthShell({ mode = "login", children }) {
  const isLogin = mode === "login";

  return (
    <div className={`bg-white ${AUTH_VIEWPORT}`}>
      <div className="grid min-h-[inherit] lg:h-full lg:grid-cols-2">
        {/* Value panel */}
        <section
          className={`relative flex flex-col justify-center overflow-hidden px-5 py-8 sm:px-8 lg:h-full lg:px-10 xl:px-14 ${
            isLogin ? "order-2 bg-white lg:order-1" : "order-1 bg-white"
          }`}
        >
          {isLogin ? (
            <>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
                Create your IndoSpark account
              </p>
              <h1 className="mt-3 max-w-md text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[#24303c]">
                No account yet?
              </h1>
              <p className="mt-4 text-[15px] font-medium text-ink/55">
                Register with IndoSpark to:
              </p>
              <ul className="mt-4 max-w-lg space-y-2.5">
                {BENEFITS.map((item) => (
                  <li key={item} className="flex gap-3 text-[14px] leading-snug text-ink/70">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/account/signup"
                className="mt-7 inline-flex h-11 w-full max-w-md items-center justify-center rounded-xl border border-brand bg-white text-[12px] font-bold uppercase tracking-[0.16em] text-brand transition hover:bg-brand hover:text-white"
              >
                Get started now
              </Link>
              <p className="mt-4 max-w-md text-[12px] leading-relaxed text-ink/40">
                IndoSpark / ICFS supplies chemical and mechanical anchor systems for professional
                construction projects across India.
              </p>
            </>
          ) : (
            <>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand">
                Create your IndoSpark account
              </p>
              <h1 className="mt-2 max-w-md text-[clamp(1.55rem,2.8vw,2.15rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[#24303c]">
                Join IndoSpark
              </h1>
              <p className="mt-2 max-w-md text-[13px] leading-relaxed text-ink/55">
                Email is required. Track orders, site addresses, and support in one place.
              </p>
              <div className="mt-4 w-full max-w-md rounded-2xl border border-black/[0.06] bg-[#fafafa] p-4 sm:p-5">
                {children}
              </div>
            </>
          )}
        </section>

        {/* Image + form panel */}
        <section className="relative order-1 flex min-h-[55svh] items-center justify-center overflow-hidden px-5 py-10 sm:px-8 lg:order-2 lg:h-full lg:min-h-0 lg:px-10">
          <Image
            src="/images/banners/pull-out-test-banner.jpg"
            alt="ICFS pull-out testing on site for chemical and mechanical anchors"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[72%_center]"
          />
          <div className="absolute inset-0 bg-[#1c252e]/50" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 65% 50% at 85% 30%, rgba(201,52,46,0.28), transparent 55%), linear-gradient(105deg, rgba(28,37,46,0.72) 0%, rgba(28,37,46,0.35) 55%, rgba(28,37,46,0.2) 100%)",
            }}
          />

          {isLogin ? (
            <div className="relative w-full max-w-[400px] rounded-2xl bg-white p-6 shadow-[0_28px_80px_rgba(0,0,0,0.28)] sm:p-8">
              <h2 className="text-[1.55rem] font-bold tracking-[-0.03em] text-[#24303c]">Log in</h2>
              <p className="mt-1.5 text-[13px] text-ink/50">
                Sign in with your email or phone and password.
              </p>
              <div className="mt-5">{children}</div>
            </div>
          ) : (
            <div className="relative w-full max-w-md rounded-2xl border border-white/15 bg-white/10 p-5 text-white backdrop-blur-md sm:p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/70">
                Already registered?
              </p>
              <h2 className="mt-2 text-[clamp(1.5rem,2.6vw,2rem)] font-bold leading-[1.05] tracking-[-0.035em]">
                Welcome back to IndoSpark
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-white/70">
                Access your order history, saved site addresses, and support chat from your account.
              </p>
              <ul className="mt-4 space-y-1.5 text-[13px] text-white/75">
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  Continue unfinished checkout faster
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  Review paid and quote requests instantly
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  Reach ICFS support when the site schedule is tight
                </li>
              </ul>
              <Link
                href="/account/login"
                className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-xl bg-brand text-[12px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-brand-deep"
              >
                Sign in
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
