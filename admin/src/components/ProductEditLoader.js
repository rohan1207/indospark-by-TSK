"use client";

import { useEffect, useState } from "react";
import ProductForm from "@/components/ProductForm";

export default function ProductEditLoader({ id }) {
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Product not found");
        if (alive) setProduct(json.product);
      } catch (err) {
        if (alive) setError(err.message);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [id]);

  if (loading) return <p className="text-sm text-ink-muted">Loading product…</p>;
  if (error) {
    return (
      <p className="rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-sm text-brand">
        {error}
      </p>
    );
  }

  return <ProductForm mode="edit" initialProduct={product} />;
}
