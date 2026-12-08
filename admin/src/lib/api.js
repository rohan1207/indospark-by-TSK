import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { COOKIE_NAME, decrypt } from "@/lib/session";
import { connectMongo, isMongoConfigured } from "@/lib/mongodb";

export function jsonOk(data, init = {}) {
  return NextResponse.json(data, { status: 200, ...init });
}

export function jsonError(message, status = 400, extra = {}) {
  return NextResponse.json({ error: message, ...extra }, { status });
}

export async function requireApiAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  const session = await decrypt(token);
  if (!session?.email || session.role !== "admin") {
    return { session: null, error: jsonError("Unauthorized", 401) };
  }
  return { session, error: null };
}

export async function withMongo() {
  if (!isMongoConfigured()) {
    return {
      error: jsonError(
        "MongoDB is not configured. Add MONGODB_URI to admin/.env",
        503
      ),
    };
  }
  try {
    await connectMongo();
    return { error: null };
  } catch (err) {
    return {
      error: jsonError(err.message || "Failed to connect to MongoDB", 503),
    };
  }
}

/** Normalize product payload — blank optional fields stay empty. */
export function normalizeProductInput(body = {}) {
  const toStringArray = (value) => {
    if (Array.isArray(value)) {
      return value.map((v) => String(v ?? "").trim()).filter(Boolean);
    }
    if (typeof value === "string") {
      return value
        .split("\n")
        .map((v) => v.trim())
        .filter(Boolean);
    }
    return [];
  };

  const toPairs = (value, keys) => {
    if (!Array.isArray(value)) return [];
    return value
      .map((row) => {
        const out = {};
        for (const key of keys) out[key] = String(row?.[key] ?? "").trim();
        return out;
      })
      .filter((row) => Object.values(row).some(Boolean));
  };

  const gallery = Array.isArray(body.gallery)
    ? body.gallery
        .map((item) => ({
          type: item?.type === "video" ? "video" : "image",
          src: String(item?.src ?? "").trim(),
          poster: String(item?.poster ?? "").trim(),
        }))
        .filter((item) => item.src)
    : [];

  const price =
    body.price === "" || body.price == null || Number.isNaN(Number(body.price))
      ? null
      : Number(body.price);
  const compareAtPrice =
    body.compareAtPrice === "" ||
    body.compareAtPrice == null ||
    Number.isNaN(Number(body.compareAtPrice))
      ? null
      : Number(body.compareAtPrice);

  const slugOptionId = (value = "") =>
    String(value)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48);

  const optionGroups = Array.isArray(body.optionGroups)
    ? body.optionGroups
        .map((group, gi) => {
          const label = String(group?.label || "").trim();
          if (!label) return null;
          const id = String(group?.id || "").trim() || slugOptionId(label) || `option-${gi + 1}`;
          const type = group?.type === "select" ? "select" : "pills";
          const values = Array.isArray(group?.values)
            ? group.values
                .map((value, vi) => {
                  const valueLabel = String(value?.label || "").trim();
                  if (!valueLabel) return null;
                  const valueId =
                    String(value?.id || "").trim() ||
                    slugOptionId(valueLabel) ||
                    `v-${vi + 1}`;
                  const piecesRaw = value?.pieces;
                  const pieces =
                    piecesRaw === "" ||
                    piecesRaw == null ||
                    Number.isNaN(Number(piecesRaw))
                      ? null
                      : Number(piecesRaw);
                  return { id: valueId, label: valueLabel, pieces };
                })
                .filter(Boolean)
            : [];
          if (!values.length) return null;
          return {
            id,
            label,
            type,
            required: group?.required !== false && group?.required !== "false",
            values,
          };
        })
        .filter(Boolean)
    : [];

  return {
    productId: String(body.productId || "").trim(),
    slug: String(body.slug || "").trim(),
    name: String(body.name || "").trim(),
    shortName: String(body.shortName || "").trim(),
    sku: String(body.sku || "").trim(),
    tag: String(body.tag || "").trim(),
    categoryId: String(body.categoryId || "").trim(),
    price,
    compareAtPrice,
    inStock: body.inStock !== false && body.inStock !== "false",
    image: String(body.image || "").trim(),
    gallery,
    shortDescription: String(body.shortDescription || "").trim(),
    description: toStringArray(body.description),
    variant: String(body.variant || "").trim(),
    material: String(body.material || "").trim(),
    applications: toStringArray(body.applications),
    features: toStringArray(body.features),
    advantages: toStringArray(body.advantages),
    specs: toPairs(body.specs, ["label", "value"]),
    documents: toPairs(body.documents, ["title", "type", "href"]),
    loadCharts: toPairs(body.loadCharts, ["title", "src"]),
    technicalDatasheets: toPairs(body.technicalDatasheets, [
      "title",
      "type",
      "href",
    ]),
    optionGroups,
    applicationImage: String(body.applicationImage || "").trim(),
    installationImage: String(body.installationImage || "").trim(),
    installationSteps: toStringArray(body.installationSteps),
    published: body.published !== false && body.published !== "false",
    sortOrder: Number(body.sortOrder) || 0,
  };
}
