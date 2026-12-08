"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

const OFFER_SLIDES = [
  {
    id: "mortars",
    eyebrow: "Limited offer",
    title: "Get 15% off chemical mortars*",
    description:
      "Stock up on injection mortars for high-load fixing. Valid on select cartridges this month.",
    cta: "Shop mortars",
    href: "/shop?category=mortars",
    image: "/images/categories/mortars-cm350vesf.png",
    imageFit: "contain",
    accent: "15% OFF",
    accentNote: "Use code MORTAR15 at checkout.",
    tone: "brand",
  },
  {
    id: "mechanical",
    eyebrow: "Site essentials",
    title: "Mechanical anchors pack deal",
    description:
      "Wedge and expansion anchors ready for tight schedules. Bundle pricing on bulk site packs.",
    cta: "Shop mechanical",
    href: "/shop?category=mechanical",
    image: "/images/about-preview/mechanical-anchor.png",
    imageFit: "contain",
    accent: "BULK DEAL",
    accentNote: "Ask dealers for volume rates.",
    tone: "ink",
  },
  {
    id: "accessories",
    eyebrow: "New season",
    title: "Guns & accessories showcase",
    description:
      "Dispensers, nozzles, and site kits matched to ICFS cartridges for cleaner installs.",
    cta: "Browse accessories",
    href: "/shop?category=guns",
    image: "/images/hero/collection.png",
    imageFit: "cover",
    accent: "NEW RANGE",
    accentNote: "See the full accessory line-up.",
    tone: "brand",
  },
];

const SIDE_CTAS = [
  {
    id: "hub",
    eyebrow: "Your one-stop engineering hub",
    title: "Connect with ICFS engineers for design support.",
    cta: "Explore the hub",
    href: "/design-software",
    image: "/images/news/software.png",
    alt: "Engineer reviewing ICFS design software",
  },
  {
    id: "pullout",
    eyebrow: "On-site service",
    title: "Book a pull-out test and get a co-signed report.",
    cta: "Book now",
    href: "/contact",
    image: "/images/banners/pull-out-test-banner.jpg",
    alt: "On-site pull-out testing service",
    showCalendar: true,
  },
];

export default function OffersPromo() {
  const [index, setIndex] = useState(0);
  const slide = OFFER_SLIDES[index];

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % OFFER_SLIDES.length);
    }, 5600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="offers"
      className="bg-white py-10 sm:py-12 lg:py-14"
      aria-labelledby="offers-heading"
    >
      <div className="mx-auto w-full max-w-[1500px] px-3 sm:px-4 lg:px-5 xl:px-6">
        <h2 id="offers-heading" className="sr-only">
          Offers and resources
        </h2>

        <div className="grid gap-2 sm:gap-2.5 lg:grid-cols-12 lg:gap-2.5">
          {/* Large offer slider */}
          <div className="relative min-h-[22rem] overflow-hidden rounded-[1.15rem] sm:min-h-[24rem] sm:rounded-[1.35rem] lg:col-span-8 lg:min-h-[28rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0"
              >
                <div
                  className={`absolute inset-0 ${
                    slide.tone === "ink"
                      ? "bg-gradient-to-br from-[#24303c] via-[#1a222b] to-[#12171d]"
                      : "bg-gradient-to-br from-brand via-brand to-brand-deep"
                  }`}
                  aria-hidden
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.18]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.55) 1px, transparent 0)",
                    backgroundSize: "22px 22px",
                  }}
                  aria-hidden
                />

                <div className="absolute inset-y-0 right-[-6%] hidden w-[58%] sm:block lg:w-[54%]">
                  <Image
                    src={slide.image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 55vw, 42vw"
                    className={`${
                      slide.imageFit === "contain"
                        ? "object-contain object-right p-6 lg:p-10"
                        : "object-cover object-center"
                    } opacity-95`}
                    aria-hidden
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${
                      slide.tone === "ink"
                        ? "from-[#1a222b] via-[#1a222b]/35 to-transparent"
                        : "from-brand via-brand/40 to-transparent"
                    }`}
                    aria-hidden
                  />
                </div>

                <div className="relative flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10">
                  <div className="max-w-md">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-white/70">
                      {slide.eyebrow}
                    </p>
                    <p className="mt-3 text-[clamp(1.65rem,3.2vw,2.55rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                      {slide.title}
                    </p>
                    <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/80 sm:text-[16px]">
                      {slide.description}
                    </p>
                    <Link
                      href={slide.href}
                      className="cursor-target btn-shine mt-6 inline-flex h-11 items-center rounded-md bg-white px-5 text-[14px] font-bold uppercase tracking-[0.06em] text-ink transition hover:bg-paper"
                    >
                      {slide.cta}
                    </Link>
                  </div>

                  <div className="mt-8 flex items-end justify-between gap-4">
                    <div className="flex gap-2" role="tablist" aria-label="Offer slides">
                      {OFFER_SLIDES.map((item, i) => (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={i === index}
                          aria-label={`Show offer ${i + 1}`}
                          onClick={() => setIndex(i)}
                          className={`cursor-target h-2 rounded-full transition-all ${
                            i === index ? "w-7 bg-white" : "w-2 bg-white/40 hover:bg-white/70"
                          }`}
                        />
                      ))}
                    </div>

                    <div className="relative overflow-hidden rounded-md bg-[#f5d90a] px-4 py-2.5 text-ink shadow-[0_10px_24px_-14px_rgba(0,0,0,0.55)] sm:px-5">
                      <div
                        className="pointer-events-none absolute inset-y-0 left-0 w-3 opacity-90"
                        style={{
                          backgroundImage:
                            "repeating-linear-gradient(-45deg,#111 0 4px,#f5d90a 4px 8px)",
                        }}
                        aria-hidden
                      />
                      <p className="pl-2 text-[15px] font-extrabold tracking-[-0.02em] sm:text-[16px]">
                        {slide.accent}
                      </p>
                      <p className="pl-2 text-[11px] font-medium text-ink/70 sm:text-[12px]">
                        {slide.accentNote}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right CTA stack */}
          <div className="grid gap-2 sm:grid-cols-2 sm:gap-2.5 lg:col-span-4 lg:grid-cols-1 lg:gap-2.5">
            {SIDE_CTAS.map((card) => (
              <Link
                key={card.id}
                href={card.href}
                className="group relative min-h-[11.5rem] overflow-hidden rounded-[1.15rem] sm:min-h-[12.5rem] sm:rounded-[1.35rem] lg:min-h-0 lg:flex-1"
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/20"
                  aria-hidden
                />
                <div className="relative flex h-full min-h-[11.5rem] flex-col justify-end p-5 sm:min-h-[12.5rem] sm:p-6 lg:min-h-[13.2rem]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/65 sm:text-[12px]">
                    {card.eyebrow}
                  </p>
                  <p className="mt-2 max-w-[18rem] text-[16px] font-bold leading-snug tracking-[-0.02em] text-white sm:text-[17px]">
                    {card.title}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition group-hover:gap-2.5">
                      <span aria-hidden>&gt;</span>
                      {card.cta}
                    </span>
                    {card.showCalendar && (
                      <span
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white shadow-[0_8px_18px_-10px_rgba(201,52,46,0.9)]"
                        aria-hidden
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                          <rect
                            x="3.5"
                            y="5"
                            width="17"
                            height="15.5"
                            rx="2.2"
                            stroke="currentColor"
                            strokeWidth="1.7"
                          />
                          <path
                            d="M8 3.5v3M16 3.5v3M3.5 10h17"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
