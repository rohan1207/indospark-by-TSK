import { getProductById } from "@/data/shopCatalog";
import {
  formatSelectedOptions,
  normalizeOptionGroups,
  resolveSelectedOptions,
  selectionComplete,
  totalPiecesForSelection,
} from "@/lib/productOptions";

export function calcShipping(subtotal, delivery = "standard") {
  if (subtotal <= 0) return 0;
  if (delivery === "express") return 499;
  if (delivery === "pickup") return 0;
  return subtotal >= 5000 ? 0 : 199;
}

/**
 * Rebuild cart lines from trusted catalog prices (never trust client prices).
 */
export function buildOrderFromCart(items = [], delivery = "standard") {
  if (!Array.isArray(items) || items.length === 0) {
    return { error: "Cart is empty" };
  }

  const lines = [];
  for (const item of items) {
    const productId = String(item.productId || item.id || "").trim();
    const qty = Math.max(1, Math.min(999, Number(item.qty) || 1));
    const options =
      item?.options && typeof item.options === "object" && !Array.isArray(item.options)
        ? item.options
        : {};
    const product = getProductById(productId);
    if (!product) {
      return { error: `Unknown product: ${productId}` };
    }
    if (product.inStock === false) {
      return { error: `${product.shortName || product.name} is out of stock` };
    }
    const groups = normalizeOptionGroups(product.optionGroups);
    if (groups.length && !selectionComplete(product, options)) {
      return {
        error: `Choose all options for ${product.shortName || product.name}`,
      };
    }
    const selectedOptions = resolveSelectedOptions(product, options);
    lines.push({
      productId: product.id,
      name: product.name,
      sku: product.sku || "",
      qty,
      price: Number(product.price) || 0,
      options,
      selectedOptions,
      optionsLabel: formatSelectedOptions(selectedOptions),
      totalPieces: totalPiecesForSelection(selectedOptions, qty),
    });
  }

  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const shippingFee = calcShipping(subtotal, delivery);
  const total = subtotal + shippingFee;

  return { lines, subtotal, shippingFee, total };
}

export function validateCheckoutCustomer(customer = {}) {
  const errors = {};
  if (!String(customer.fullName || "").trim()) errors.fullName = "Name is required";
  if (
    !String(customer.email || "").trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)
  ) {
    errors.email = "Valid email required";
  }
  if (
    !String(customer.phone || "").trim() ||
    String(customer.phone).replace(/\D/g, "").length < 10
  ) {
    errors.phone = "Valid phone required";
  }
  if (!String(customer.address || "").trim()) errors.address = "Address is required";
  if (!String(customer.city || "").trim()) errors.city = "City is required";
  if (
    !String(customer.pincode || "").trim() ||
    String(customer.pincode).replace(/\D/g, "").length < 6
  ) {
    errors.pincode = "Valid pincode required";
  }
  return errors;
}
