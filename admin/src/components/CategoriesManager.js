"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { SingleAssetUploader } from "@/components/MediaUploader";

const BLANK = {
  categoryId: "",
  label: "",
  href: "",
  image: "",
  description: "",
  sortOrder: 0,
  active: true,
};

export default function CategoriesManager() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(BLANK);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/categories");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to load categories");
      setCategories(json.categories || []);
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

  const onEdit = (category) => {
    setEditingId(category._id);
    setForm({
      categoryId: category.categoryId || "",
      label: category.label || "",
      href: category.href || "",
      image: category.image || "",
      description: category.description || "",
      sortOrder: category.sortOrder || 0,
      active: category.active !== false,
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const url = editingId ? `/api/categories/${editingId}` : "/api/categories";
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

  const onDelete = async (category) => {
    if (!confirm(`Delete category “${category.label}”?`)) return;
    const res = await fetch(`/api/categories/${category._id}`, { method: "DELETE" });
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
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Categories</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Manage shop categories. First visit seeds the default ICFS categories.
        </p>
      </div>

      {error ? (
        <p className="rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-sm text-brand">
          {error}
        </p>
      ) : null}

      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-line bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-semibold">
            {editingId ? "Edit category" : "Add category"}
          </h2>
          {editingId ? (
            <button type="button" onClick={reset} className="text-sm text-ink-muted">
              Cancel edit
            </button>
          ) : null}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="field-label">Label *</label>
            <input
              className="field-input"
              required
              value={form.label}
              onChange={(e) => setForm((p) => ({ ...p, label: e.target.value }))}
            />
          </div>
          <div>
            <label className="field-label">Category id</label>
            <input
              className="field-input"
              value={form.categoryId}
              onChange={(e) => setForm((p) => ({ ...p, categoryId: e.target.value }))}
              placeholder="Auto from label if blank"
            />
          </div>
          <div>
            <label className="field-label">Shop href</label>
            <input
              className="field-input"
              value={form.href}
              onChange={(e) => setForm((p) => ({ ...p, href: e.target.value }))}
              placeholder="/shop?category=mortars"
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
          <div className="md:col-span-2">
            <label className="field-label">Description</label>
            <textarea
              className="field-input min-h-20"
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            />
          </div>
          <div className="md:col-span-2">
            <label className="field-label">Category image</label>
            <SingleAssetUploader
              label="Upload category image"
              value={form.image}
              accept="image/*"
              folder="categories"
              onChange={(url) => setForm((p) => ({ ...p, image: url }))}
            />
            <input
              className="field-input mt-2"
              placeholder="Or paste image URL"
              value={form.image}
              onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))}
            />
          </div>
          <label className="inline-flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(e) => setForm((p) => ({ ...p, active: e.target.checked }))}
            />
            Active
          </label>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-deep"
        >
          <Plus size={15} />
          {editingId ? "Save category" : "Add category"}
        </button>
      </form>

      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-line bg-paper/80 text-xs uppercase tracking-wide text-ink-muted">
            <tr>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Id</th>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-ink-muted">
                  Loading…
                </td>
              </tr>
            ) : categories.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-ink-muted">
                  No categories yet.
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr key={category._id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 overflow-hidden rounded-lg border border-line bg-paper">
                        {category.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={category.image} alt="" className="h-full w-full object-cover" />
                        ) : null}
                      </div>
                      <span className="font-medium">{category.label}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink-muted">{category.categoryId}</td>
                  <td className="px-4 py-3">{category.sortOrder}</td>
                  <td className="px-4 py-3">
                    {category.active !== false ? "Active" : "Hidden"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(category)}
                        className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(category)}
                        className="inline-flex items-center gap-1 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-brand"
                      >
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
