"use client";

import Link from "next/link";
import { FEATURED_VIDEO_TESTIMONIAL } from "@/data/videoTestimonials";

const TESTIMONIALS = [
  {
    quote:
      "We are glad to work with ICFS. Clear advice and strong products have helped our projects.",
    name: "Prashant S. Hadkar",
    role: "Consulting Structural Engineer",
    company: "Structural Practice",
  },
  {
    quote:
      "Professional team, careful detailing, and fasteners we trust on site. A pleasure to work with.",
    name: "Hindurao Patil",
    role: "Structural Consultant",
    company: "Consulting",
  },
  {
    quote:
      "Reliable products and a team that knows anchoring. ICFS adds real value to our work.",
    name: "Jaiprakash Mane",
    role: "Consulting Engineer",
    company: "Kaivalya",
  },
  {
    quote:
      "I chose ICFS anchor fasteners. They are strong, durable, and easy to use. I would use them again.",
    name: "Anil R. Panjwani",
    role: "Structural Consultant",
    company: "Acme Structural",
  },
  {
    quote:
      "Good quality and clear technical support. The team went the extra mile on our project.",
    name: "Aqueel M.H.",
    role: "Structural Engineer",
    company: "Structure Vizion",
  },
  {
    quote:
      "We have used ICFS anchor fasteners on many projects. Quality matches well-known global brands.",
    name: "Pramod Beri",
    role: "Chairman",
    company: "Beri Builtspace",
  },
  {
    quote:
      "I recommend ICFS anchor fasteners for quality products and helpful support.",
    name: "Indrajeet Nageshkar",
    role: "Architect & Urban Designer",
    company: "Practice",
  },
  {
    quote:
      "Responsive partners who deliver. Easy to work with on fastener supply and advice.",
    name: "Arun Gokhale",
    role: "Principal",
    company: "Gokhale & Associates",
  },
  {
    quote:
      "Chemical anchors performed as specified. Specs were clear and delivery was on time.",
    name: "Girish Malu",
    role: "Structural Consultant",
    company: "Elite Consultants",
  },
  {
    quote:
      "Solid product range and practical guidance for choosing the right fixing.",
    name: "Mukul Parikh",
    role: "Principal",
    company: "Parikh Associates",
  },
  {
    quote:
      "ICFS is our go-to for chemical and mechanical anchors. Quality and service are consistent.",
    name: "Prasad Dabeer",
    role: "Owner",
    company: "Designs",
  },
  {
    quote:
      "We use ICFS rebaring chemical on site. Product quality and performance exceeded expectations.",
    name: "Bhimrao More",
    role: "Developer",
    company: "Suraj Estate",
  },
];

const COLUMN_A = TESTIMONIALS.filter((_, i) => i % 2 === 0);
const COLUMN_B = TESTIMONIALS.filter((_, i) => i % 2 === 1);

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function TestimonialCard({ item }) {
  return (
    <article className="rounded-2xl border border-black/[0.06] bg-[#f7f7f7] p-5">
      <p className="text-[16px] leading-relaxed text-ink/80">
        &ldquo;{item.quote}&rdquo;
      </p>
      <div className="mt-5 flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-[13px] font-bold text-white">
          {initials(item.name)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-semibold text-ink">{item.name}</p>
          <p className="truncate text-[13px] text-ink/45">{item.role}</p>
        </div>
        <p className="hidden max-w-[90px] truncate text-right text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/35 sm:block">
          {item.company}
        </p>
      </div>
    </article>
  );
}

function MarqueeColumn({ items, direction, className = "" }) {
  const loop = [...items, ...items];

  return (
    <div className={`relative h-full overflow-hidden ${className}`}>
      <div
        className={`flex flex-col gap-3 will-change-transform hover:[animation-play-state:paused] ${
          direction === "down" ? "animate-marquee-down" : "animate-marquee-up"
        }`}
      >
        {loop.map((item, index) => (
          <TestimonialCard key={`${item.name}-${index}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-white text-ink"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-10 sm:px-5 sm:py-12 lg:h-[min(34rem,calc(100svh-7.5rem))] lg:grid-cols-12 lg:items-stretch lg:gap-8 lg:px-6 lg:py-12 xl:px-8">
        <div className="flex min-h-0 flex-col lg:col-span-5 lg:h-full">
          <div className="shrink-0">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brand">
              Testimonials
            </p>
            <h2
              id="testimonials-heading"
              className="mt-1.5 max-w-[16rem] text-[clamp(1.2rem,2vw,1.55rem)] font-bold leading-[1.15] tracking-[-0.03em] text-ink"
            >
              Trusted By Structural Engineers &amp; Builders
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
              <p className="text-[13px] leading-snug text-ink/55">
                Structural Consultants rely on ICFS Anchor Fasteners.
              </p>
              <span className="inline-flex items-center gap-1.5 text-[13px] text-ink/65">
                <span className="tracking-wide text-brand" aria-hidden="true">
                  ★★★★★
                </span>
                4.9
              </span>
              <Link
                href="/contact"
                className="cursor-target btn-shine inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-[13px] font-semibold text-white transition-colors hover:bg-brand"
              >
                Talk to us
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="mt-3 flex min-h-0 flex-1 flex-col">
            <div className="relative min-h-[16rem] flex-1 overflow-hidden rounded-[1.15rem] bg-ink shadow-[0_18px_40px_-28px_rgba(0,0,0,0.45)] ring-1 ring-black/[0.08] sm:min-h-[18rem] sm:rounded-[1.35rem] lg:min-h-0">
              <video
                className="absolute inset-0 h-full w-full object-cover"
                src={FEATURED_VIDEO_TESTIMONIAL.src}
                poster={FEATURED_VIDEO_TESTIMONIAL.poster}
                title={`${FEATURED_VIDEO_TESTIMONIAL.name} testimonial`}
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="auto"
              />
            </div>
            <Link
              href="/testimonials"
              className="cursor-target btn-shine mt-3 inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-[14px] font-semibold text-ink transition hover:border-brand hover:text-brand"
            >
              View all visuals
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="relative h-[22rem] min-h-0 sm:h-[24rem] lg:col-span-7 lg:h-full">
          <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-2">
            <MarqueeColumn items={COLUMN_A} direction="up" />
            <MarqueeColumn items={COLUMN_B} direction="down" className="hidden sm:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
