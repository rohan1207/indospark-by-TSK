"use client";

import Image from "next/image";
import Link from "next/link";
import { formatMoney, useCartWishlist } from "@/components/shop/CartWishlistContext";

export default function CartPageView() {
  const {
    hydrated,
    cartLines,
    cartCount,
    cartSubtotal,
    setQty,
    removeFromCart,
    openCart,
  } = useCartWishlist();

  if (!hydrated) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center bg-[#fafafa] text-[16px] text-ink/45">
        Loading cart…
      </div>
    );
  }

  if (cartCount === 0) {
    return (
      <div className="bg-[#fafafa]">
        <div className="mx-auto max-w-[720px] px-4 py-16 text-center sm:px-5">
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-brand">Cart</p>
          <h1 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-[-0.03em] text-ink">
            Your cart is empty
          </h1>
          <p className="mt-2 text-[16px] text-ink/55">
            Browse the shop and add anchors, mortars, or foam to get started.
          </p>
          <Link
            href="/shop"
            className="cursor-target btn-shine mt-8 inline-flex h-11 items-center rounded-full bg-brand px-6 text-[15px] font-semibold text-white transition hover:bg-brand-deep"
          >
            Go to shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#fafafa]">
      <div className="mx-auto max-w-[960px] px-4 py-10 sm:px-5 lg:py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-brand">Cart</p>
            <h1 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-[-0.03em] text-ink">
              {cartCount} {cartCount === 1 ? "item" : "items"}
            </h1>
          </div>
          <button
            type="button"
            onClick={openCart}
            className="cursor-target text-[14px] font-semibold text-ink/50 transition hover:text-brand"
          >
            Open quick cart →
          </button>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_280px]">
          <ul className="space-y-3">
            {cartLines.map(({ key, product, qty, lineTotal, optionsLabel, totalPieces }) => (
              <li
                key={key}
                className="flex flex-col gap-4 rounded-2xl bg-white p-4 ring-1 ring-black/[0.06] sm:flex-row sm:items-center"
              >
                <Link
                  href={product.href}
                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#fafafa] ring-1 ring-black/[0.05]"
                >
                  <Image
                    src={product.image}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-contain p-2"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    href={product.href}
                    className="line-clamp-2 text-[15px] font-semibold text-ink transition hover:text-brand"
                  >
                    {product.name}
                  </Link>
                  {optionsLabel ? (
                    <p className="mt-1 text-[13px] leading-snug text-ink/45">{optionsLabel}</p>
                  ) : null}
                  <p className="mt-1 text-[14px] text-ink/45">
                    {product.priceLabel}
                    {totalPieces != null ? ` · ${totalPieces} pcs` : ""}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center rounded-full border border-black/10 bg-white">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        className="cursor-target h-9 w-9 text-ink/60 transition hover:text-brand"
                        onClick={() => setQty(key, qty - 1)}
                      >
                        −
                      </button>
                      <span className="min-w-[2rem] text-center text-[14px] font-semibold tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        className="cursor-target h-9 w-9 text-ink/60 transition hover:text-brand"
                        onClick={() => setQty(key, qty + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(key)}
                      className="cursor-target text-[13px] font-semibold text-brand/80 transition hover:text-brand"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <p className="shrink-0 text-[16px] font-bold tabular-nums text-ink sm:text-right">
                  {formatMoney(lineTotal)}
                </p>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-2xl bg-white p-5 ring-1 ring-black/[0.06]">
            <h2 className="text-[15px] font-bold text-ink">Summary</h2>
            <div className="mt-4 flex justify-between text-[15px] text-ink/55">
              <span>Subtotal</span>
              <span className="font-semibold text-ink">{formatMoney(cartSubtotal)}</span>
            </div>
            <p className="mt-2 text-[13px] text-ink/40">Shipping calculated at checkout.</p>
            <Link
              href="/checkout"
              className="cursor-target btn-shine mt-5 inline-flex h-11 w-full items-center justify-center rounded-full bg-brand text-[15px] font-semibold text-white transition hover:bg-brand-deep"
            >
              Proceed to checkout
            </Link>
            <Link
              href="/shop"
              className="mt-3 inline-flex h-10 w-full items-center justify-center text-[14px] font-semibold text-ink/55 transition hover:text-brand"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
