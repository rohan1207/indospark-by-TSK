"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { SingleAssetUploader } from "@/components/MediaUploader";

const BLANK = {
  title: "",
  tag: "News",
  excerpt: "",
  href: "",
  image: "",
  alt: "",
  external: false,
  isVideo: false,
  published: true,
  sortOrder: 0,
};

export default function NewsManager() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(BLANK);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/news");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to load news");
      setItems(json.items || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const reset = () => {
    setForm(BLANK);
    setEditingId(null);
  };

  const onEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || "",
      tag: item.tag || "News",
      excerpt: item.excerpt || "",
      href: item.href || "",
      image: item.image || "",
      alt: item.alt || "",
      external: Boolean(item.external),
      isVideo: Boolean(item.isVideo),
      published: item.published !== false,
      sortOrder: item.sortOrder || 0,
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const url = editingId ? `/api/news/${editingId}` : "/api/news";
      const res = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Save failed");
      reset();
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const onDelete = async (item) => {
    if (!confirm(`Delete “${item.title}”?`)) return;
    const res = await fetch(`/api/news/${item._id}`, { method: "DELETE" });
    const json = await res.json();
    if (!res.ok) {
      alert(json.error || "Delete failed");
      return;
    }
    await load();
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">News / Events</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Manage homepage news, events, and resource highlights.
        </p>
      </div>

      {error ? (
        <p className="rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-sm text-brand">
          {error}
        </p>
      ) : null}

      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-line bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">
            {editingId ? "Edit item" : "Add news / event"}
          </h2>
          {editingId ? (
            <button type="button" onClick={reset} className="text-sm text-ink-muted">
              Cancel
            </button>
          ) : null}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="field-label">Title *</label>
            <input
              className="field-input"
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            />
          </div>
          <div>
            <label className="field-label">Tag</label>
            <input
              className="field-input"
              value={form.tag}
              onChange={(e) => setForm((p) => ({ ...p, tag: e.target.value }))}
            />
          </div>
          <div>
            <label className="field-label">Link href</label>
            <input
              className="field-input"
              value={form.href}
              onChange={(e) => setForm((p) => ({ ...p, href: e.target.value }))}
            />
          </div>
          <div className="md:col-span-2">
            <label className="field-label">Excerpt</label>
            <textarea
              className="field-input min-h-24"
              value={form.excerpt}
              onChange={(e) => setForm((p) => ({ ...p, excerpt: e.target.value }))}
            />
          </div>
          <div className="md:col-span-2">
            <label className="field-label">Cover image</label>
            <SingleAssetUploader
              label="Upload cover"
              value={form.image}
              accept="image/*"
              folder="news"
              onChange={(url) => setForm((p) => ({ ...p, image: url }))}
            />
            <input
              className="field-input mt-2"
              placeholder="Or paste image URL"
              value={form.image}
              onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))}
            />
          </div>
          <div>
            <label className="field-label">Image alt</label>
            <input
              className="field-input"
              value={form.alt}
              onChange={(e) => setForm((p) => ({ ...p, alt: e.target.value }))}
            />
          </div>
          <div>
            <label className="field-label">Sort order</label>
            <input
              className="field-input"
              type="number"
              value={form.sortOrder}
              onChange={(e) =>
                setForm((p) => ({ ...p, sortOrder: Number(e.target.value) || 0 }))
              }
            />
          </div>
          <div className="flex flex-wrap gap-5 pt-2 text-sm">
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.external}
                onChange={(e) => setForm((p) => ({ ...p, external: e.target.checked }))}
              />
              External link
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isVideo}
                onChange={(e) => setForm((p) => ({ ...p, isVideo: e.target.checked }))}
              />
              Video item
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
              />
              Published
            </label>
          </div>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white"
        >
          <Plus size={15} />
          {editingId ? "Save item" : "Add item"}
        </button>
      </form>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {loading ? (
          <p className="text-sm text-ink-muted">Loading…</p>
        ) : items.length === 0 ? (
          <p className="text-sm text-ink-muted">No news items yet.</p>
        ) : (
          items.map((item) => (
            <article key={item._id} className="overflow-hidden rounded-2xl border border-line bg-white">
              <div className="aspect-[16/10] bg-paper">
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.image} alt="" className="h-full w-full object-cover" />
                ) : null}
              </div>
              <div className="space-y-2 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-brand">
                  {item.tag}
                </p>
                <h3 className="font-semibold text-ink">{item.title}</h3>
                <p className="line-clamp-2 text-sm text-ink-muted">{item.excerpt}</p>
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onEdit(item)}
                    className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item)}
                    className="inline-flex items-center gap-1 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-brand"
                  >
                    <Trash2 size={12} /> Delete
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
