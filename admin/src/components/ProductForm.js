"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Plus, Trash2 } from "lucide-react";
import {
  GalleryUploader,
  HeroImageUploader,
  SingleAssetUploader,
} from "@/components/MediaUploader";

const EMPTY = {
  productId: "",
  slug: "",
  name: "",
  shortName: "",
  sku: "",
  tag: "",
  categoryId: "",
  price: "",
  compareAtPrice: "",
  inStock: true,
  image: "",
  gallery: [],
  shortDescription: "",
  description: "",
  variant: "",
  material: "",
  applications: "",
  features: "",
  advantages: "",
  specs: [{ label: "", value: "" }],
  documents: [{ title: "", type: "PDF", href: "" }],
  loadCharts: [{ title: "", src: "" }],
  technicalDatasheets: [{ title: "", type: "PDF", href: "" }],
  optionGroups: [],
  applicationImage: "",
  installationImage: "",
  installationSteps: "",
  published: true,
  sortOrder: 0,
};

function linesToText(arr) {
  return Array.isArray(arr) ? arr.join("\n") : "";
}

function productToForm(product) {
  if (!product) return EMPTY;
  return {
    ...EMPTY,
    ...product,
    price: product.price ?? "",
    compareAtPrice: product.compareAtPrice ?? "",
    description: linesToText(product.description),
    applications: linesToText(product.applications),
    features: linesToText(product.features),
    advantages: linesToText(product.advantages),
    installationSteps: linesToText(product.installationSteps),
    specs: product.specs?.length ? product.specs : EMPTY.specs,
    documents: product.documents?.length ? product.documents : EMPTY.documents,
    loadCharts: product.loadCharts?.length ? product.loadCharts : EMPTY.loadCharts,
    technicalDatasheets: product.technicalDatasheets?.length
      ? product.technicalDatasheets
      : EMPTY.technicalDatasheets,
    optionGroups: Array.isArray(product.optionGroups) ? product.optionGroups : [],
    gallery: product.gallery || [],
  };
}

function blankOptionValue() {
  return { id: "", label: "", pieces: "" };
}

function blankOptionGroup() {
  return {
    id: "",
    label: "",
    type: "pills",
    required: true,
    values: [blankOptionValue(), blankOptionValue()],
  };
}

function OptionGroupsEditor({ groups, onChange }) {
  const updateGroup = (index, patch) => {
    onChange(groups.map((g, i) => (i === index ? { ...g, ...patch } : g)));
  };
  const removeGroup = (index) => onChange(groups.filter((_, i) => i !== index));
  const addGroup = () => onChange([...groups, blankOptionGroup()]);

  const updateValue = (gi, vi, patch) => {
    onChange(
      groups.map((g, i) => {
        if (i !== gi) return g;
        const values = (g.values || []).map((v, j) => (j === vi ? { ...v, ...patch } : v));
        return { ...g, values };
      })
    );
  };
  const removeValue = (gi, vi) => {
    onChange(
      groups.map((g, i) => {
        if (i !== gi) return g;
        return { ...g, values: (g.values || []).filter((_, j) => j !== vi) };
      })
    );
  };
  const addValue = (gi) => {
    onChange(
      groups.map((g, i) =>
        i === gi ? { ...g, values: [...(g.values || []), blankOptionValue()] } : g
      )
    );
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-ink-muted">
        Leave empty for products with no choices (e.g. most chemical mortars). Add groups only
        where buyers must pick size, length, pack, finish, etc.
      </p>
      {groups.map((group, gi) => (
        <div key={gi} className="space-y-3 rounded-2xl border border-line bg-paper/50 p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <p className="text-sm font-semibold text-ink">Option group {gi + 1}</p>
            <button
              type="button"
              onClick={() => removeGroup(gi)}
              className="inline-flex items-center gap-1 text-xs font-medium text-brand"
            >
              <Trash2 size={14} /> Remove group
            </button>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="field-label">Field label</label>
              <input
                className="field-input"
                value={group.label || ""}
                onChange={(e) => updateGroup(gi, { label: e.target.value })}
                placeholder="Anchor size"
              />
            </div>
            <div>
              <label className="field-label">Field id (optional)</label>
              <input
                className="field-input"
                value={group.id || ""}
                onChange={(e) => updateGroup(gi, { id: e.target.value })}
                placeholder="Auto from label"
              />
            </div>
            <div>
              <label className="field-label">UI type</label>
              <select
                className="field-input"
                value={group.type || "pills"}
                onChange={(e) => updateGroup(gi, { type: e.target.value })}
              >
                <option value="pills">Pills / buttons</option>
                <option value="select">Dropdown</option>
              </select>
            </div>
            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={group.required !== false}
                  onChange={(e) => updateGroup(gi, { required: e.target.checked })}
                />
                Required before add to cart
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Values
            </p>
            {(group.values || []).map((value, vi) => (
              <div
                key={vi}
                className="grid gap-2 rounded-xl border border-line bg-white p-3 md:grid-cols-[1fr_1fr_7rem_auto]"
              >
                <div>
                  <label className="field-label">Label</label>
                  <input
                    className="field-input"
                    value={value.label || ""}
                    onChange={(e) => updateValue(gi, vi, { label: e.target.value })}
                    placeholder="M12 / 100 mm / 20 pc"
                  />
                </div>
                <div>
                  <label className="field-label">Value id</label>
                  <input
                    className="field-input"
                    value={value.id || ""}
                    onChange={(e) => updateValue(gi, vi, { id: e.target.value })}
                    placeholder="Auto from label"
                  />
                </div>
                <div>
                  <label className="field-label">Pieces</label>
                  <input
                    className="field-input"
                    type="number"
                    min="0"
                    value={value.pieces ?? ""}
                    onChange={(e) => updateValue(gi, vi, { pieces: e.target.value })}
                    placeholder="Pack qty"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => removeValue(gi, vi)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line text-brand"
                    aria-label="Remove value"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addValue(gi)}
              className="inline-flex items-center gap-2 text-sm font-medium text-steel hover:text-brand"
            >
              <Plus size={15} /> Add value
            </button>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={addGroup}
        className="inline-flex items-center gap-2 rounded-xl border border-dashed border-line px-4 py-3 text-sm font-medium text-steel hover:border-brand hover:text-brand"
      >
        <Plus size={15} /> Add option field
      </button>
    </div>
  );
}

function Section({ title, hint, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-white">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
      >
        <div>
          <h2 className="text-base font-semibold text-ink">{title}</h2>
          {hint ? <p className="mt-0.5 text-xs text-ink-muted">{hint}</p> : null}
        </div>
        <ChevronDown
          size={18}
          className={`text-ink-muted transition ${open ? "rotate-0" : "-rotate-90"}`}
        />
      </button>
      {open ? <div className="space-y-4 border-t border-line px-5 py-5">{children}</div> : null}
    </section>
  );
}

function RowEditor({ rows, onChange, fields, addLabel }) {
  const update = (index, key, value) => {
    onChange(rows.map((row, i) => (i === index ? { ...row, [key]: value } : row)));
  };
  const remove = (index) => onChange(rows.filter((_, i) => i !== index));
  const add = () => {
    const blank = Object.fromEntries(fields.map((f) => [f.key, f.defaultValue || ""]));
    onChange([...rows, blank]);
  };

  return (
    <div className="space-y-3">
      {rows.map((row, index) => (
        <div
          key={index}
          className="grid gap-2 rounded-xl border border-line bg-paper/60 p-3 md:grid-cols-[1fr_1fr_auto]"
        >
          {fields.map((field) => (
            <div key={field.key} className={field.span || ""}>
              <label className="field-label">{field.label}</label>
              <input
                className="field-input"
                value={row[field.key] || ""}
                placeholder={field.placeholder || ""}
                onChange={(e) => update(index, field.key, e.target.value)}
              />
            </div>
          ))}
          <div className="flex items-end">
            <button
              type="button"
              onClick={() => remove(index)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line text-brand"
              aria-label="Remove row"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="inline-flex items-center gap-2 text-sm font-medium text-steel hover:text-brand"
      >
        <Plus size={15} /> {addLabel}
      </button>
    </div>
  );
}

export default function ProductForm({ mode = "create", initialProduct = null }) {
  const router = useRouter();
  const [form, setForm] = useState(() => productToForm(initialProduct));
  const [categories, setCategories] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/categories");
        const json = await res.json();
        if (res.ok) setCategories(json.categories || []);
      } catch {
        /* ignore — categories optional until Mongo is linked */
      }
    })();
  }, []);

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const payload = useMemo(
    () => ({
      ...form,
      price: form.price === "" ? null : Number(form.price),
      compareAtPrice: form.compareAtPrice === "" ? null : Number(form.compareAtPrice),
      sortOrder: Number(form.sortOrder) || 0,
    }),
    [form]
  );

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const url =
        mode === "edit"
          ? `/api/products/${initialProduct._id || initialProduct.productId}`
          : "/api/products";
      const res = await fetch(url, {
        method: mode === "edit" ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Save failed");
      setMessage(mode === "edit" ? "Product updated." : "Product created.");
      if (mode === "create") {
        router.push(`/products/${json.product._id}`);
        router.refresh();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            {mode === "edit" ? "Edit product" : "Add product"}
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Every field is optional except name. Leave blank anything you do not need.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-deep disabled:opacity-60"
        >
          {saving ? "Saving…" : mode === "edit" ? "Save changes" : "Create product"}
        </button>
      </div>

      {error ? (
        <p className="rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-sm text-brand">
          {error}
        </p>
      ) : null}
      {message ? (
        <p className="rounded-xl border border-ok/20 bg-ok/5 px-4 py-3 text-sm text-ok">
          {message}
        </p>
      ) : null}

      <Section title="Basics" hint="Name, pricing, category, stock" defaultOpen>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="field-label">Name *</label>
            <input
              className="field-input"
              required
              value={form.name}
              onChange={(e) => setField("name", e.target.value)}
              placeholder="Full product title"
            />
          </div>
          <div>
            <label className="field-label">Short name</label>
            <input
              className="field-input"
              value={form.shortName}
              onChange={(e) => setField("shortName", e.target.value)}
            />
          </div>
          <div>
            <label className="field-label">SKU</label>
            <input
              className="field-input"
              value={form.sku}
              onChange={(e) => setField("sku", e.target.value)}
            />
          </div>
          <div>
            <label className="field-label">Slug</label>
            <input
              className="field-input"
              value={form.slug}
              onChange={(e) => setField("slug", e.target.value)}
              placeholder="Auto from name if blank"
            />
          </div>
          <div>
            <label className="field-label">Product id</label>
            <input
              className="field-input"
              value={form.productId}
              onChange={(e) => setField("productId", e.target.value)}
              placeholder="Auto from slug if blank"
            />
          </div>
          <div>
            <label className="field-label">Tag</label>
            <input
              className="field-input"
              value={form.tag}
              onChange={(e) => setField("tag", e.target.value)}
              placeholder="e.g. Polyester / Vinylester"
            />
          </div>
          <div>
            <label className="field-label">Category</label>
            <select
              className="field-input"
              value={form.categoryId}
              onChange={(e) => setField("categoryId", e.target.value)}
            >
              <option value="">— None —</option>
              {categories.map((c) => (
                <option key={c.categoryId} value={c.categoryId}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label">Price (INR)</label>
            <input
              className="field-input"
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={(e) => setField("price", e.target.value)}
            />
          </div>
          <div>
            <label className="field-label">Compare-at price</label>
            <input
              className="field-input"
              type="number"
              min="0"
              step="0.01"
              value={form.compareAtPrice}
              onChange={(e) => setField("compareAtPrice", e.target.value)}
            />
          </div>
          <div>
            <label className="field-label">Variant</label>
            <input
              className="field-input"
              value={form.variant}
              onChange={(e) => setField("variant", e.target.value)}
            />
          </div>
          <div>
            <label className="field-label">Material</label>
            <input
              className="field-input"
              value={form.material}
              onChange={(e) => setField("material", e.target.value)}
            />
          </div>
          <div className="flex items-center gap-6 pt-6">
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.inStock}
                onChange={(e) => setField("inStock", e.target.checked)}
              />
              In stock
            </label>
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setField("published", e.target.checked)}
              />
              Published
            </label>
          </div>
        </div>
      </Section>

      <Section title="Hero & gallery media" hint="Hero = 1 image. Gallery = images + videos, multi-select." defaultOpen>
        <div>
          <label className="field-label">Hero image</label>
          <HeroImageUploader value={form.image} onChange={(url) => setField("image", url)} />
        </div>
        <div>
          <label className="field-label">Gallery</label>
          <GalleryUploader value={form.gallery} onChange={(items) => setField("gallery", items)} />
        </div>
      </Section>

      <Section title="Copy" hint="Short description, long description paragraphs">
        <div>
          <label className="field-label">Short description</label>
          <textarea
            className="field-input min-h-24"
            value={form.shortDescription}
            onChange={(e) => setField("shortDescription", e.target.value)}
          />
        </div>
        <div>
          <label className="field-label">Description paragraphs</label>
          <textarea
            className="field-input min-h-36"
            value={form.description}
            onChange={(e) => setField("description", e.target.value)}
            placeholder="One paragraph per line"
          />
          <p className="field-help">One paragraph per line.</p>
        </div>
      </Section>

      <Section title="Applications, features & advantages" hint="One item per line; leave blank to skip">
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            ["applications", "Applications"],
            ["features", "Features"],
            ["advantages", "Advantages"],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="field-label">{label}</label>
              <textarea
                className="field-input min-h-40"
                value={form[key]}
                onChange={(e) => setField(key, e.target.value)}
                placeholder="One per line"
              />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Specs" hint="Label / value pairs">
        <RowEditor
          rows={form.specs}
          onChange={(rows) => setField("specs", rows)}
          addLabel="Add spec"
          fields={[
            { key: "label", label: "Label", placeholder: "Product code" },
            { key: "value", label: "Value", placeholder: "CM360P" },
          ]}
        />
      </Section>

      <Section
        title="Order options"
        hint="Optional size / length / pack / finish fields. Skip entirely when not needed."
        defaultOpen
      >
        <OptionGroupsEditor
          groups={form.optionGroups}
          onChange={(rows) => setField("optionGroups", rows)}
        />
      </Section>

      <Section title="Documents" hint="PDF / DOCX links (upload or paste URL)">
        <RowEditor
          rows={form.documents}
          onChange={(rows) => setField("documents", rows)}
          addLabel="Add document"
          fields={[
            { key: "title", label: "Title" },
            { key: "type", label: "Type", defaultValue: "PDF" },
            { key: "href", label: "URL / href", span: "md:col-span-2" },
          ]}
        />
        <SingleAssetUploader
          label="Upload a document file"
          value=""
          accept="application/pdf,.pdf,.doc,.docx"
          folder="products/documents"
          onChange={(url) => {
            if (!url) return;
            setField("documents", [
              ...form.documents.filter((d) => d.title || d.href),
              { title: "Uploaded document", type: "PDF", href: url },
            ]);
          }}
        />
      </Section>

      <Section title="Load charts & technical datasheets">
        <div>
          <label className="field-label mb-2">Load charts</label>
          <RowEditor
            rows={form.loadCharts}
            onChange={(rows) => setField("loadCharts", rows)}
            addLabel="Add load chart"
            fields={[
              { key: "title", label: "Title" },
              { key: "src", label: "Image URL" },
            ]}
          />
          <div className="mt-3">
            <SingleAssetUploader
              label="Upload load chart image"
              value=""
              accept="image/*"
              folder="products/load-charts"
              onChange={(url) => {
                if (!url) return;
                setField("loadCharts", [
                  ...form.loadCharts.filter((d) => d.title || d.src),
                  { title: "Load chart", src: url },
                ]);
              }}
            />
          </div>
        </div>
        <div>
          <label className="field-label mb-2">Technical datasheets</label>
          <RowEditor
            rows={form.technicalDatasheets}
            onChange={(rows) => setField("technicalDatasheets", rows)}
            addLabel="Add datasheet"
            fields={[
              { key: "title", label: "Title" },
              { key: "type", label: "Type", defaultValue: "PDF" },
              { key: "href", label: "URL / href" },
            ]}
          />
        </div>
      </Section>

      <Section title="Applications & installation imagery">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="field-label">Application image</label>
            <SingleAssetUploader
              label="Upload application image"
              value={form.applicationImage}
              accept="image/*"
              folder="products/application"
              onChange={(url) => setField("applicationImage", url)}
            />
            <input
              className="field-input mt-2"
              placeholder="Or paste URL"
              value={form.applicationImage}
              onChange={(e) => setField("applicationImage", e.target.value)}
            />
          </div>
          <div>
            <label className="field-label">Installation image</label>
            <SingleAssetUploader
              label="Upload installation image"
              value={form.installationImage}
              accept="image/*"
              folder="products/installation"
              onChange={(url) => setField("installationImage", url)}
            />
            <input
              className="field-input mt-2"
              placeholder="Or paste URL"
              value={form.installationImage}
              onChange={(e) => setField("installationImage", e.target.value)}
            />
          </div>
        </div>
        <div>
          <label className="field-label">Installation steps</label>
          <textarea
            className="field-input min-h-40"
            value={form.installationSteps}
            onChange={(e) => setField("installationSteps", e.target.value)}
            placeholder="One step per line"
          />
        </div>
      </Section>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-deep disabled:opacity-60"
        >
          {saving ? "Saving…" : mode === "edit" ? "Save changes" : "Create product"}
        </button>
      </div>
    </form>
  );
}
