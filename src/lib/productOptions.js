/** Flexible per-product order options (size, length, pack, etc.). */

export function slugOptionId(value = "") {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
}

export function normalizeOptionGroups(groups = []) {
  if (!Array.isArray(groups)) return [];
  return groups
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
                String(value?.id || "").trim() || slugOptionId(valueLabel) || `v-${vi + 1}`;
              const piecesRaw = value?.pieces;
              const pieces =
                piecesRaw === "" || piecesRaw == null || Number.isNaN(Number(piecesRaw))
                  ? null
                  : Number(piecesRaw);
              return {
                id: valueId,
                label: valueLabel,
                ...(pieces != null ? { pieces } : {}),
              };
            })
            .filter(Boolean)
        : [];
      if (!values.length) return null;
      return {
        id,
        label,
        type,
        required: group?.required !== false,
        values,
      };
    })
    .filter(Boolean);
}

export function optionsKey(options = {}) {
  const entries = Object.entries(options || {})
    .filter(([, v]) => v != null && String(v).trim() !== "")
    .map(([k, v]) => [String(k), String(v)])
    .sort(([a], [b]) => a.localeCompare(b));
  if (!entries.length) return "";
  return entries.map(([k, v]) => `${k}:${v}`).join("|");
}

export function cartLineKey(productId, options = {}) {
  const key = optionsKey(options);
  return key ? `${productId}::${key}` : String(productId);
}

export function resolveSelectedOptions(product, options = {}) {
  const groups = normalizeOptionGroups(product?.optionGroups);
  if (!groups.length) return [];
  return groups
    .map((group) => {
      const selectedId = options?.[group.id];
      const value = group.values.find((v) => v.id === selectedId) || null;
      if (!value) return null;
      return {
        groupId: group.id,
        groupLabel: group.label,
        valueId: value.id,
        valueLabel: value.label,
        pieces: value.pieces ?? null,
      };
    })
    .filter(Boolean);
}

export function formatSelectedOptions(selected = []) {
  if (!selected.length) return "";
  return selected.map((s) => `${s.groupLabel}: ${s.valueLabel}`).join(" · ");
}

export function totalPiecesForSelection(selected = [], qty = 1) {
  const pack = selected.find((s) => s.pieces != null);
  if (!pack) return null;
  return Number(pack.pieces) * Math.max(1, Number(qty) || 1);
}

export function defaultOptionSelection(product) {
  const groups = normalizeOptionGroups(product?.optionGroups);
  const next = {};
  for (const group of groups) {
    if (group.values[0]) next[group.id] = group.values[0].id;
  }
  return next;
}

export function selectionComplete(product, options = {}) {
  const groups = normalizeOptionGroups(product?.optionGroups);
  return groups.every((group) => {
    if (!group.required) return true;
    const id = options?.[group.id];
    return Boolean(id && group.values.some((v) => v.id === id));
  });
}
