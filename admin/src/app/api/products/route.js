import { Product } from "@/lib/models/Product";
import {
  jsonError,
  jsonOk,
  normalizeProductInput,
  requireApiAdmin,
  withMongo,
} from "@/lib/api";
import { productIdFromSlug, slugify } from "@/lib/slugify";

export async function GET(request) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;
  const mongo = await withMongo();
  if (mongo.error) return mongo.error;

  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim();
  const categoryId = (searchParams.get("categoryId") || "").trim();

  const filter = {};
  if (categoryId) filter.categoryId = categoryId;
  if (q) {
    filter.$or = [
      { name: new RegExp(q, "i") },
      { shortName: new RegExp(q, "i") },
      { sku: new RegExp(q, "i") },
      { slug: new RegExp(q, "i") },
      { tag: new RegExp(q, "i") },
    ];
  }

  const products = await Product.find(filter).sort({ updatedAt: -1 }).lean();
  return jsonOk({ products });
}

export async function POST(request) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;
  const mongo = await withMongo();
  if (mongo.error) return mongo.error;

  try {
    const body = await request.json();
    const data = normalizeProductInput(body);

    if (!data.name) return jsonError("Product name is required.");

    if (!data.slug) data.slug = slugify(data.name);
    if (!data.productId) data.productId = productIdFromSlug(data.slug);

    const exists = await Product.findOne({
      $or: [{ slug: data.slug }, { productId: data.productId }],
    }).lean();
    if (exists) {
      return jsonError("A product with this slug or id already exists.", 409);
    }

    const product = await Product.create(data);
    return jsonOk({ product }, { status: 201 });
  } catch (err) {
    return jsonError(err.message || "Failed to create product", 500);
  }
}
