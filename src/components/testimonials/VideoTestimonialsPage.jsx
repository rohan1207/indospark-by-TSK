"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { VIDEO_TESTIMONIALS } from "@/data/videoTestimonials";

export default function VideoTestimonialsPage() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section className="bg-white text-ink">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-5 sm:py-14 lg:px-6 lg:py-16 xl:px-8">
        <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-brand">
          Testimonials
        </p>
        <h1 className="mt-2 max-w-2xl text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.03em] text-ink">
          Video testimonials
        </h1>
        <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-ink/55">
          Engineers and builders on working with ICFS anchor fasteners.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {VIDEO_TESTIMONIALS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item)}
              className="cursor-target group overflow-hidden rounded-[1.25rem] bg-[#f7f7f7] text-left ring-1 ring-black/[0.06] transition hover:-translate-y-0.5 hover:ring-brand/30"
            >
              <div className="relative aspect-video bg-ink">
                <Image
                  src={item.poster}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute inset-0 bg-ink/25 transition group-hover:bg-ink/10" />
                <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg transition group-hover:scale-105">
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden>
                    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                  </svg>
                </span>
              </div>
              <div className="px-4 py-4 sm:px-5">
                <p className="text-[16px] font-semibold tracking-[-0.02em] text-ink">{item.name}</p>
                <p className="mt-1 text-[13px] text-ink/45">{item.role}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/80 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.name} video testimonial`}
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute -top-12 right-0 inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-[14px] font-semibold text-ink transition hover:bg-brand hover:text-white sm:-right-2 sm:-top-14"
            >
              Close
              <span aria-hidden>×</span>
            </button>
            <div className="overflow-hidden rounded-[1.15rem] bg-black shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)] sm:rounded-[1.35rem]">
              <video
                key={active.id}
                src={active.src}
                poster={active.poster}
                controls
                autoPlay
                playsInline
                preload="auto"
                className="aspect-video w-full bg-black"
              />
            </div>
            <p className="mt-3 text-[15px] font-semibold text-white">{active.name}</p>
            <p className="text-[13px] text-white/65">{active.role}</p>
          </div>
        </div>
      )}
    </section>
  );
}
