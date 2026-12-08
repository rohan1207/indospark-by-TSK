"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, Upload } from "lucide-react";

async function uploadFiles(files, folder) {
  const form = new FormData();
  form.set("folder", folder);
  for (const file of files) form.append("files", file);

  const res = await fetch("/api/upload", { method: "POST", body: form });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Upload failed");
  return json.uploaded || [];
}

export function HeroImageUploader({ value, onChange, folder = "products/hero" }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const onPick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const uploaded = await uploadFiles([file], folder);
      onChange(uploaded[0]?.url || "");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 text-sm font-medium hover:border-brand/30"
        >
          {busy ? <Loader2 size={16} className="animate-spin" /> : <ImagePlus size={16} />}
          {value ? "Replace hero image" : "Upload hero image"}
        </button>
        {value ? (
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex items-center gap-1 text-sm text-brand"
          >
            <Trash2 size={14} /> Clear
          </button>
        ) : null}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onPick}
        />
      </div>
      {value ? (
        <div className="mt-3 overflow-hidden rounded-xl border border-line bg-stone/40">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="Hero" className="h-48 w-full object-contain" />
          <p className="truncate border-t border-line px-3 py-2 text-xs text-ink-muted">{value}</p>
        </div>
      ) : (
        <p className="field-help">Optional. One hero image per product.</p>
      )}
      {error ? <p className="mt-2 text-sm text-brand">{error}</p> : null}
    </div>
  );
}

export function GalleryUploader({ value = [], onChange, folder = "products/gallery" }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const onPick = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    setBusy(true);
    setError("");
    try {
      const uploaded = await uploadFiles(files, folder);
      const next = [
        ...value,
        ...uploaded.map((item) => ({
          type: item.mediaType === "video" ? "video" : "image",
          src: item.url,
          poster: "",
        })),
      ];
      onChange(next);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const removeAt = (index) => {
    onChange(value.filter((_, i) => i !== index));
  };

  const updateAt = (index, patch) => {
    onChange(value.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 text-sm font-medium hover:border-brand/30"
        >
          {busy ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
          Upload gallery media
        </button>
        <p className="text-xs text-ink-muted">
          Multi-select images and videos from your machine
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*,video/*"
          multiple
          className="hidden"
          onChange={onPick}
        />
      </div>

      {value.length ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {value.map((item, index) => (
            <div key={`${item.src}-${index}`} className="rounded-xl border border-line bg-white p-3">
              <div className="mb-2 aspect-video overflow-hidden rounded-lg bg-stone/50">
                {item.type === "video" ? (
                  <video src={item.src} className="h-full w-full object-cover" controls muted />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.src} alt="" className="h-full w-full object-cover" />
                )}
              </div>
              <div className="space-y-2">
                <select
                  className="field-input py-2 text-sm"
                  value={item.type || "image"}
                  onChange={(e) => updateAt(index, { type: e.target.value })}
                >
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                </select>
                {item.type === "video" ? (
                  <input
                    className="field-input py-2 text-sm"
                    placeholder="Poster image URL (optional)"
                    value={item.poster || ""}
                    onChange={(e) => updateAt(index, { poster: e.target.value })}
                  />
                ) : null}
                <p className="truncate text-[11px] text-ink-muted">{item.src}</p>
                <button
                  type="button"
                  onClick={() => removeAt(index)}
                  className="inline-flex items-center gap-1 text-sm text-brand"
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="field-help">Optional. Leave empty if this product has no gallery.</p>
      )}
      {error ? <p className="mt-2 text-sm text-brand">{error}</p> : null}
    </div>
  );
}

export function SingleAssetUploader({
  label,
  value,
  onChange,
  accept = "image/*,application/pdf",
  folder = "products/assets",
}) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const onPick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const uploaded = await uploadFiles([file], folder);
      onChange(uploaded[0]?.url || "");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 text-sm font-medium"
        >
          {busy ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
          {label}
        </button>
        {value ? (
          <button type="button" className="text-sm text-brand" onClick={() => onChange("")}>
            Clear
          </button>
        ) : null}
        <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={onPick} />
      </div>
      {value ? <p className="mt-2 truncate text-xs text-ink-muted">{value}</p> : null}
      {error ? <p className="mt-2 text-sm text-brand">{error}</p> : null}
    </div>
  );
}
