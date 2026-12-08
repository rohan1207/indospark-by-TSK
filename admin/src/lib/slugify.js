export function slugify(input) {
  return String(input || "")
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export function productIdFromSlug(slug) {
  return slugify(slug).slice(0, 64) || `product-${Date.now()}`;
}
