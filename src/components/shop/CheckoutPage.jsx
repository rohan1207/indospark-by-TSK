"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";
import { formatMoney, useCartWishlist } from "./CartWishlistContext";
import CheckoutAnchorAssistant from "./CheckoutAnchorAssistant";
import { loadRazorpayScript } from "@/lib/loadRazorpay";
import { useAuth } from "@/components/account/AuthContext";

const STEPS = ["Details", "Delivery", "Review"];

const INITIAL = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  notes: "",
  delivery: "standard",
  payment: "razorpay",
};

function Field({ label, children, error }) {
  return (
    <label className="block">
      <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink/40">
        {label}
      </span>
      <div className="mt-1.5">{children}</div>
      {error && <p className="mt-1 text-[13px] font-medium text-brand">{error}</p>}
    </label>
  );
}

const inputClass =
  "h-11 w-full rounded-xl border border-black/[0.08] bg-[#f7f6f4] px-3.5 text-[16px] text-ink outline-none transition placeholder:text-ink/35 focus:border-brand/40 focus:bg-white focus:ring-2 focus:ring-brand/15";

export default function CheckoutPage() {
  const router = useRouter();
  const { cartLines, cartCount, cartSubtotal, clearCart, hydrated } = useCartWishlist();
  const { user, isAuthenticated } = useAuth();
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [paymentId, setPaymentId] = useState(null);
  const [submitError, setSubmitError] = useState("");
  const [prefilled, setPrefilled] = useState(false);

  useEffect(() => {
    if (!user || prefilled) return;
    const def = (user.addresses || []).find((a) => a.isDefault) || user.addresses?.[0];
    setForm((f) => ({
      ...f,
      fullName: def?.fullName || user.name || f.fullName,
      company: def?.company || user.company || f.company,
      email: user.email || f.email,
      phone: def?.phone || user.phone || f.phone,
      address: def?.address || f.address,
      city: def?.city || f.city,
      state: def?.state || f.state,
      pincode: def?.pincode || f.pincode,
    }));
    setPrefilled(true);
  }, [user, prefilled]);

  const shipping = useMemo(() => {
    if (cartSubtotal <= 0) return 0;
    if (form.delivery === "express") return 499;
    if (form.delivery === "pickup") return 0;
    return cartSubtotal >= 5000 ? 0 : 199;
  }, [cartSubtotal, form.delivery]);

  const total = cartSubtotal + shipping;

  const set = (key) => (e) => {
    const value = e?.target ? e.target.value : e;
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const validateDetails = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Valid email required";
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 10) {
      next.phone = "Valid 10-digit phone required";
    }
    if (!form.address.trim()) next.address = "Address is required";
    if (!form.city.trim()) next.city = "City is required";
    if (!form.pincode.trim() || form.pincode.replace(/\D/g, "").length < 6) {
      next.pincode = "Valid pincode required";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (step === 0 && !validateDetails()) return;
    setStep((s) => Math.min(2, s + 1));
  };

  const placeOrder = async () => {
    if (!validateDetails()) {
      setStep(0);
      return;
    }
    if (!cartLines.length) {
      setSubmitError("Your cart is empty.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      const payload = {
        items: cartLines.map(({ product, qty, options }) => ({
          productId: product.id,
          qty,
          options: options || {},
        })),
        customer: {
          fullName: form.fullName,
          company: form.company,
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
        },
        delivery: form.delivery,
        paymentMethod: form.payment,
        notes: form.notes,
      };

      const createRes = await fetch("/api/checkout/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const created = await createRes.json();
      if (!createRes.ok) {
        throw new Error(created.error || "Could not create order");
      }

      // Quote / COD — no Razorpay modal
      if (!created.requiresPayment) {
        setOrderId(created.orderNumber);
        clearCart();
        setSubmitting(false);
        return;
      }

      const RazorpayCtor = await loadRazorpayScript();
      const options = {
        key: created.keyId,
        amount: created.amount,
        currency: created.currency || "INR",
        name: "IndoSpark / ICFS",
        description: `Order ${created.orderNumber}`,
        order_id: created.razorpayOrderId,
        prefill: {
          name: created.customer?.name || form.fullName,
          email: created.customer?.email || form.email,
          contact: created.customer?.contact || form.phone,
        },
        notes: {
          orderNumber: created.orderNumber,
        },
        theme: { color: "#c9342e" },
        handler: async (response) => {
          try {
            const verifyRes = await fetch("/api/checkout/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...response,
                orderNumber: created.orderNumber,
                customer: created.customer,
                total: created.total,
              }),
            });
            const verified = await verifyRes.json();
            if (!verifyRes.ok) {
              throw new Error(verified.error || "Payment verification failed");
            }
            setPaymentId(verified.paymentId || response.razorpay_payment_id);
            setOrderId(verified.orderNumber || created.orderNumber);
            clearCart();
          } catch (err) {
            setSubmitError(err.message || "Payment received but verification failed. Contact support with your payment id.");
          } finally {
            setSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => {
            setSubmitting(false);
            setSubmitError("Payment was cancelled. You can try again when ready.");
          },
        },
      };

      const rzp = new RazorpayCtor(options);
      rzp.on("payment.failed", (response) => {
        setSubmitting(false);
        setSubmitError(
          response?.error?.description || "Payment failed. Please try again."
        );
      });
      rzp.open();
    } catch (err) {
      setSubmitError(err.message || "Checkout failed");
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (!hydrated) return;
    if (orderId) return;
    if (cartCount === 0) {
      // empty cart, leave them on page with empty state
    }
  }, [hydrated, cartCount, orderId]);

  if (!hydrated) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-[#fafafa] text-[16px] text-ink/45">
        Loading checkout…
      </div>
    );
  }

  if (orderId) {
    return (
      <div className="bg-[#fafafa]">
        <div className="mx-auto max-w-lg px-4 py-20 text-center sm:px-5">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="rounded-[1.75rem] bg-white p-8 ring-1 ring-black/[0.06] sm:p-10"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
                <path
                  d="M5 13l4 4L19 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h1 className="mt-5 text-[clamp(1.5rem,3vw,2rem)] font-bold tracking-[-0.03em] text-ink">
              {paymentId ? "Payment successful" : "Order received"}
            </h1>
            <p className="mt-2 text-[16px] text-ink/55">
              Thanks{form.fullName ? `, ${form.fullName.split(" ")[0]}` : ""}. We&apos;ll confirm
              stock and shipping shortly.
            </p>
            <p className="mt-4 rounded-full bg-[#f3f1ee] px-4 py-2 text-[15px] font-semibold text-ink">
              Order ID · {orderId}
            </p>
            {paymentId ? (
              <p className="mt-2 text-[13px] text-ink/45">
                Razorpay payment · {paymentId}
              </p>
            ) : null}
            <p className="mt-4 text-[15px] text-ink/45">
              A confirmation note will go to <span className="font-medium text-ink">{form.email}</span>
              {form.payment === "quote"
                ? " with a project quote."
                : form.payment === "cod"
                  ? " with COD instructions."
                  : "."}
            </p>
            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <Link
                href="/account?tab=orders"
                className="cursor-target btn-shine inline-flex h-11 items-center justify-center rounded-full bg-ink px-6 text-[15px] font-semibold text-white transition hover:bg-brand"
              >
                View in my account
              </Link>
              <Link
                href="/shop"
                className="cursor-target inline-flex h-11 items-center justify-center rounded-full border border-black/10 px-6 text-[15px] font-semibold text-ink transition hover:border-brand hover:text-brand"
              >
                Continue shopping
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  const attachQuoteNote = (note) => {
    setForm((f) => ({
      ...f,
      payment: "quote",
      notes: f.notes?.trim() ? `${f.notes.trim()}\n\n${note}` : note,
    }));
    setStep(0);
  };

  if (cartCount === 0) {
    return (
      <div className="bg-[#fafafa]">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-5 lg:py-16">
          <div className="mb-8 text-center">
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-brand">
              Checkout
            </p>
            <h1 className="mt-2 text-[clamp(1.5rem,3vw,2rem)] font-bold tracking-[-0.03em] text-ink">
              Build your order first
            </h1>
            <p className="mx-auto mt-2 max-w-lg text-[16px] text-ink/55">
              Use the smart selector or paste an IndoExperts BOM, then continue to checkout.
            </p>
          </div>
          <CheckoutAnchorAssistant onAttachQuoteNote={attachQuoteNote} />
          <div className="mt-8 text-center">
            <Link
              href="/shop"
              className="cursor-target inline-flex h-11 items-center rounded-full border border-black/10 px-6 text-[15px] font-semibold text-ink transition hover:border-brand hover:text-brand"
            >
              Or browse the full shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#fafafa]">
      <section className="border-b border-black/[0.06] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-5 lg:px-6 xl:px-8">
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-brand">
            Secure checkout
          </p>
          <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h1 className="text-[clamp(1.75rem,3.5vw,2.55rem)] font-bold tracking-[-0.035em] text-ink">
              Checkout
            </h1>
            <ol className="flex items-center gap-2">
              {STEPS.map((label, i) => (
                <li key={label} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (i < step) setStep(i);
                    }}
                    className={`flex h-8 items-center gap-2 rounded-full px-3 text-[14px] font-semibold transition ${
                      i === step
                        ? "bg-ink text-white"
                        : i < step
                          ? "bg-brand/10 text-brand"
                          : "bg-black/[0.04] text-ink/35"
                    }`}
                  >
                    <span className="tabular-nums">{i + 1}</span>
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                  {i < STEPS.length - 1 && (
                    <span className="h-px w-4 bg-black/10" aria-hidden />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-8 sm:px-5 lg:grid-cols-12 lg:gap-10 lg:px-6 lg:py-12 xl:px-8">
        {/* Form column */}
        <div className="space-y-6 lg:col-span-7">
          {!isAuthenticated ? (
            <div className="rounded-2xl border border-black/[0.06] bg-white px-4 py-3 text-[14px] text-ink/65 ring-1 ring-black/[0.02]">
              Have an account?{" "}
              <Link
                href="/account/login?next=/checkout"
                className="font-semibold text-brand hover:underline"
              >
                Sign in
              </Link>{" "}
              to track this order in your account.{" "}
              <Link href="/account/signup?next=/checkout" className="font-semibold text-brand hover:underline">
                Create one
              </Link>
            </div>
          ) : (
            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/80 px-4 py-3 text-[14px] text-emerald-900">
              Signed in as <span className="font-semibold">{user?.email}</span> — this order will appear in{" "}
              <Link href="/account?tab=orders" className="font-semibold underline">
                order history
              </Link>
              .
            </div>
          )}
          <CheckoutAnchorAssistant compact onAttachQuoteNote={attachQuoteNote} />

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="rounded-[1.5rem] bg-white p-5 ring-1 ring-black/[0.06] sm:rounded-[1.75rem] sm:p-7"
            >
              {step === 0 && (
                <div className="space-y-4">
                  <h2 className="text-[18px] font-bold tracking-[-0.02em] text-ink">
                    Contact & shipping
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Full name" error={errors.fullName}>
                      <input
                        className={inputClass}
                        value={form.fullName}
                        onChange={set("fullName")}
                        placeholder="Your name"
                        autoComplete="name"
                      />
                    </Field>
                    <Field label="Company (optional)">
                      <input
                        className={inputClass}
                        value={form.company}
                        onChange={set("company")}
                        placeholder="Company / site"
                        autoComplete="organization"
                      />
                    </Field>
                    <Field label="Email" error={errors.email}>
                      <input
                        type="email"
                        className={inputClass}
                        value={form.email}
                        onChange={set("email")}
                        placeholder="you@company.com"
                        autoComplete="email"
                      />
                    </Field>
                    <Field label="Phone" error={errors.phone}>
                      <input
                        type="tel"
                        className={inputClass}
                        value={form.phone}
                        onChange={set("phone")}
                        placeholder="+91 …"
                        autoComplete="tel"
                      />
                    </Field>
                  </div>
                  <Field label="Address" error={errors.address}>
                    <input
                      className={inputClass}
                      value={form.address}
                      onChange={set("address")}
                      placeholder="Street, area, landmark"
                      autoComplete="street-address"
                    />
                  </Field>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <Field label="City" error={errors.city}>
                      <input
                        className={inputClass}
                        value={form.city}
                        onChange={set("city")}
                        placeholder="City"
                        autoComplete="address-level2"
                      />
                    </Field>
                    <Field label="State">
                      <input
                        className={inputClass}
                        value={form.state}
                        onChange={set("state")}
                        placeholder="State"
                        autoComplete="address-level1"
                      />
                    </Field>
                    <Field label="Pincode" error={errors.pincode}>
                      <input
                        className={inputClass}
                        value={form.pincode}
                        onChange={set("pincode")}
                        placeholder="6 digits"
                        autoComplete="postal-code"
                      />
                    </Field>
                  </div>
                  <Field label="Order notes (optional)">
                    <textarea
                      rows={3}
                      className={`${inputClass} h-auto resize-none py-3`}
                      value={form.notes}
                      onChange={set("notes")}
                      placeholder="Shutdown window, delivery gate pass, PO number…"
                    />
                  </Field>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-[18px] font-bold tracking-[-0.02em] text-ink">
                      Delivery method
                    </h2>
                    <div className="mt-4 grid gap-2.5">
                      {[
                        {
                          id: "standard",
                          title: "Standard dispatch",
                          text: cartSubtotal >= 5000 ? "Free · 4-7 business days" : "₹199 · 4-7 business days",
                        },
                        {
                          id: "express",
                          title: "Express",
                          text: "₹499 · 1-3 business days (metros)",
                        },
                        {
                          id: "pickup",
                          title: "Branch pickup",
                          text: "Free · Kolhapur / Pune / Mumbai coordination",
                        },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => set("delivery")(opt.id)}
                          className={`cursor-target flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-left transition ${
                            form.delivery === opt.id
                              ? "border-brand bg-brand/[0.04]"
                              : "border-black/[0.08] hover:border-black/20"
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                              form.delivery === opt.id
                                ? "border-brand bg-brand"
                                : "border-black/20"
                            }`}
                          >
                            {form.delivery === opt.id && (
                              <span className="h-1.5 w-1.5 rounded-full bg-white" />
                            )}
                          </span>
                          <span>
                            <span className="block text-[16px] font-semibold text-ink">
                              {opt.title}
                            </span>
                            <span className="mt-0.5 block text-[14px] text-ink/50">{opt.text}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h2 className="text-[18px] font-bold tracking-[-0.02em] text-ink">
                      Payment
                    </h2>
                    <div className="mt-4 grid gap-2.5">
                      {[
                        {
                          id: "razorpay",
                          title: "Pay now (Razorpay)",
                          text: "UPI, cards, netbanking — secure test/live checkout.",
                        },
                        {
                          id: "quote",
                          title: "Request project quote",
                          text: "Best for bulk / site orders; our team confirms pricing.",
                        },
                        {
                          id: "cod",
                          title: "Cash on delivery / site",
                          text: "Pay on delivery for eligible pin codes.",
                        },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => set("payment")(opt.id)}
                          className={`cursor-target flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-left transition ${
                            form.payment === opt.id
                              ? "border-brand bg-brand/[0.04]"
                              : "border-black/[0.08] hover:border-black/20"
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                              form.payment === opt.id
                                ? "border-brand bg-brand"
                                : "border-black/20"
                            }`}
                          >
                            {form.payment === opt.id && (
                              <span className="h-1.5 w-1.5 rounded-full bg-white" />
                            )}
                          </span>
                          <span>
                            <span className="block text-[16px] font-semibold text-ink">
                              {opt.title}
                            </span>
                            <span className="mt-0.5 block text-[14px] text-ink/50">{opt.text}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <h2 className="text-[18px] font-bold tracking-[-0.02em] text-ink">
                    Review & place order
                  </h2>
                  <div className="rounded-2xl bg-[#f7f6f4] p-4 text-[15px] leading-relaxed text-ink/70">
                    <p className="font-semibold text-ink">{form.fullName}</p>
                    {form.company && <p>{form.company}</p>}
                    <p className="mt-2">
                      {form.address}
                      <br />
                      {form.city}
                      {form.state ? `, ${form.state}` : ""} {form.pincode}
                    </p>
                    <p className="mt-2">
                      {form.email} · {form.phone}
                    </p>
                    <p className="mt-3 text-[14px] text-ink/45">
                      Delivery:{" "}
                      <span className="font-medium text-ink/70">
                        {form.delivery === "express"
                          ? "Express"
                          : form.delivery === "pickup"
                            ? "Branch pickup"
                            : "Standard"}
                      </span>
                      {" · "}
                      Payment:{" "}
                      <span className="font-medium text-ink/70">
                        {form.payment === "cod"
                          ? "COD"
                          : form.payment === "quote"
                            ? "Project quote"
                            : "Razorpay (pay now)"}
                      </span>
                    </p>
                    {form.notes && (
                      <p className="mt-2 border-t border-black/5 pt-2 text-[14px]">
                        Notes: {form.notes}
                      </p>
                    )}
                  </div>
                  {submitError ? (
                    <p className="rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-[14px] font-medium text-brand">
                      {submitError}
                    </p>
                  ) : null}
                  <p className="text-[14px] text-ink/45">
                    By placing this order you agree to be contacted by ICFS for confirmation,
                    stock, and delivery.
                    {form.payment === "razorpay"
                      ? " You will complete payment securely via Razorpay."
                      : ""}
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-5">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="cursor-target text-[15px] font-semibold text-ink/50 transition hover:text-ink"
                  >
                    ← Back
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => router.push("/shop")}
                    className="cursor-target text-[15px] font-semibold text-ink/50 transition hover:text-ink"
                  >
                    ← Back to shop
                  </button>
                )}

                {step < 2 ? (
                  <button
                    type="button"
                    onClick={goNext}
                    className="cursor-target btn-shine inline-flex h-11 items-center rounded-full bg-ink px-6 text-[15px] font-semibold text-white transition hover:bg-brand"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={placeOrder}
                    className="cursor-target btn-shine inline-flex h-11 items-center rounded-full bg-brand px-6 text-[15px] font-semibold text-white transition hover:bg-brand-deep disabled:opacity-60"
                  >
                    {submitting
                      ? form.payment === "razorpay"
                        ? "Opening Razorpay…"
                        : "Placing order…"
                      : form.payment === "razorpay"
                        ? `Pay · ${formatMoney(total)}`
                        : `Place order · ${formatMoney(total)}`}
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-28 rounded-[1.5rem] bg-white p-5 ring-1 ring-black/[0.06] sm:rounded-[1.75rem] sm:p-6">
            <h2 className="text-[16px] font-bold tracking-[-0.02em] text-ink">Order summary</h2>
            <ul className="mt-4 max-h-[320px] space-y-3 overflow-y-auto pr-1">
              {cartLines.map(({ key, product, qty, lineTotal, optionsLabel, totalPieces }) => (
                <li key={key} className="flex gap-3">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-black/[0.06]">
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-contain p-1.5"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[15px] font-semibold leading-snug text-ink">
                      {product.name}
                    </p>
                    {optionsLabel ? (
                      <p className="mt-0.5 line-clamp-2 text-[12px] text-ink/45">{optionsLabel}</p>
                    ) : null}
                    <p className="mt-1 text-[14px] text-ink/45">
                      {product.priceLabel} × {qty}
                      {totalPieces != null ? ` · ${totalPieces} pcs` : ""}
                    </p>
                  </div>
                  <p className="shrink-0 text-[15px] font-bold text-ink">
                    {formatMoney(lineTotal)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2 border-t border-black/[0.06] pt-4 text-[15px]">
              <div className="flex justify-between text-ink/55">
                <span>Subtotal</span>
                <span className="font-medium text-ink">{formatMoney(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-ink/55">
                <span>Shipping</span>
                <span className="font-medium text-ink">
                  {shipping === 0 ? "Free" : formatMoney(shipping)}
                </span>
              </div>
              <div className="flex justify-between border-t border-black/[0.06] pt-3 text-[16px] font-bold text-ink">
                <span>Total</span>
                <span>{formatMoney(total)}</span>
              </div>
            </div>

            <Link
              href="/cart"
              className="mt-5 inline-flex text-[14px] font-semibold text-brand transition hover:underline"
            >
              Review / edit cart →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
