"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SERVICES } from "./servicesData";

const SERVICE_OPTIONS = [
  { value: "pull-out-test", label: "Pull Out Test" },
  { value: "installation", label: "Installation" },
  { value: "both", label: "Both services" },
];

const EMPTY_ENQUIRY = {
  name: "",
  phone: "",
  email: "",
  service: "pull-out-test",
  message: "",
};

function FadeIn({ children, className = "", delay = 0, id }) {
  return (
    <motion.div
      id={id}
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ServiceEnquiryForm() {
  const [form, setForm] = useState(EMPTY_ENQUIRY);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (form.phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email.");
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[1.35rem] bg-white px-6 py-10 text-center ring-1 ring-black/[0.06] sm:rounded-[1.5rem] sm:px-10">
        <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-brand">
          Enquiry received
        </p>
        <h3 className="mt-2 text-[clamp(1.25rem,2.4vw,1.65rem)] font-bold tracking-[-0.03em] text-ink">
          Thanks{form.name ? `, ${form.name.split(" ")[0]}` : ""}. We will call you shortly.
        </h3>
        <p className="mx-auto mt-2 max-w-md text-[15px] text-ink/55">
          Our services team will confirm scope and schedule for your site.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm(EMPTY_ENQUIRY);
          }}
          className="cursor-target mt-6 inline-flex h-11 items-center rounded-full bg-ink px-5 text-[14px] font-semibold text-white transition hover:bg-brand"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const fieldClass =
    "h-11 w-full rounded-xl border border-black/10 bg-[#fafafa] px-3.5 text-[15px] text-ink outline-none transition placeholder:text-ink/35 focus:border-brand/40 focus:bg-white focus:ring-2 focus:ring-brand/10";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-[1.35rem] bg-white p-5 ring-1 ring-black/[0.06] sm:rounded-[1.5rem] sm:p-7"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-ink/40">
            Name *
          </span>
          <input
            className={fieldClass}
            value={form.name}
            onChange={set("name")}
            placeholder="Your name"
            autoComplete="name"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-ink/40">
            Phone *
          </span>
          <input
            className={fieldClass}
            value={form.phone}
            onChange={set("phone")}
            placeholder="Mobile number"
            inputMode="tel"
            autoComplete="tel"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-ink/40">
            Email *
          </span>
          <input
            className={fieldClass}
            type="email"
            value={form.email}
            onChange={set("email")}
            placeholder="you@company.com"
            autoComplete="email"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-ink/40">
            Service *
          </span>
          <select className={fieldClass} value={form.service} onChange={set("service")}>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1fr_auto] lg:items-end">
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-ink/40">
            Short message
          </span>
          <input
            className={fieldClass}
            value={form.message}
            onChange={set("message")}
            placeholder="Site city, preferred date, or brief requirement"
          />
        </label>
        <button
          type="submit"
          className="cursor-target btn-shine inline-flex h-11 w-full items-center justify-center rounded-xl bg-brand px-7 text-[14px] font-bold uppercase tracking-[0.06em] text-white transition hover:bg-brand-deep lg:w-auto lg:min-w-[10.5rem]"
        >
          Send enquiry
        </button>
      </div>

      {error ? (
        <p className="mt-3 text-[14px] font-medium text-brand">{error}</p>
      ) : (
        <p className="mt-3 text-[13px] text-ink/40">
          Or call toll free 1800 123 500 023 · email@icfs.in
        </p>
      )}
    </form>
  );
}

export default function ServicesHub() {
  return (
    <>
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-5 sm:py-12 lg:px-6 lg:py-14 xl:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12">
            <div>
              <span className="inline-flex rounded-full border border-brand/40 px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-brand">
                Site services
              </span>
              <h1 className="mt-4 max-w-xl text-[clamp(1.85rem,4.2vw,3.35rem)] font-bold uppercase leading-[1.05] tracking-[-0.03em] text-ink">
                Pull Out Test
                <br />
                &amp; Installation
              </h1>
            </div>
            <div className="lg:pb-1">
              <p className="max-w-md text-[16px] leading-relaxed text-ink/55">
                Two focused services from ICFS, prove anchor hold on site with calibrated pull-out
                testing, and install chemical and mechanical fasteners correctly.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#service-enquiry"
                  className="cursor-target btn-shine inline-flex h-11 items-center rounded-full bg-brand px-6 text-[14px] font-bold uppercase tracking-[0.06em] text-white transition hover:bg-brand-deep"
                >
                  Request service
                </a>
                <a
                  href="#service-lines"
                  className="cursor-target inline-flex h-11 items-center rounded-full border border-black/10 bg-white px-5 text-[14px] font-semibold text-ink transition hover:border-brand/40 hover:text-brand"
                >
                  View services
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="cursor-target group relative min-h-[280px] overflow-hidden rounded-[1.5rem] sm:min-h-[320px]"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <div className="flex flex-wrap gap-1.5">
                    {service.highlights.slice(0, 3).map((h) => (
                      <span
                        key={h}
                        className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/85 ring-1 ring-white/20"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                  <h2 className="mt-3 text-[clamp(1.35rem,2.5vw,1.85rem)] font-bold tracking-[-0.03em] text-white">
                    {service.title}
                  </h2>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-white/70">
                    {service.short}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-white">
                    Learn more <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <FadeIn className="mt-10 scroll-mt-28 sm:mt-12" id="service-enquiry">
            <div className="mb-5 max-w-2xl sm:mb-6">
              <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-brand">
                Get in touch
              </p>
              <h3 className="mt-2 text-[clamp(1.35rem,2.6vw,1.85rem)] font-bold tracking-[-0.03em] text-ink">
                Request a service
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/55">
                Tell us what you need on site. We will get back with the next step.
              </p>
            </div>
            <ServiceEnquiryForm />
          </FadeIn>
        </div>
      </section>

      <section id="service-lines" className="scroll-mt-28 bg-[#f7f6f4] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-5 lg:px-6 xl:px-8">
          <FadeIn>
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-brand">
              Our services
            </p>
            <h2 className="mt-2 max-w-xl text-[clamp(1.55rem,3vw,2.35rem)] font-bold tracking-[-0.03em] text-ink">
              Two services. Clear scope.
            </h2>
            <p className="mt-2 max-w-lg text-[16px] text-ink/55">
              Open either card for full details, equipment specs, and how we work on site.
            </p>
          </FadeIn>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {SERVICES.map((service, i) => (
              <FadeIn key={service.slug} delay={i * 0.06}>
                <article className="flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-black/[0.06]">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[12px] font-bold tracking-wide text-ink/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="text-[20px] font-bold tracking-[-0.02em] text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[16px] leading-relaxed text-ink/55">
                      {service.short}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {service.capabilities.slice(0, 4).map((item) => (
                        <li key={item} className="flex gap-2.5 text-[15px] text-ink/65">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/services/${service.slug}`}
                      className="cursor-target btn-shine mt-6 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-ink text-[15px] font-semibold text-white transition hover:bg-brand"
                    >
                      Read more
                      <span aria-hidden>→</span>
                    </Link>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
