import { Category, DEFAULT_CATEGORIES } from "@/lib/models/Category";
import { jsonError, jsonOk, requireApiAdmin, withMongo } from "@/lib/api";
import { slugify } from "@/lib/slugify";

export async function GET() {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;
  const mongo = await withMongo();
  if (mongo.error) return mongo.error;

  let categories = await Category.find().sort({ sortOrder: 1, label: 1 }).lean();

  if (categories.length === 0) {
    await Category.insertMany(DEFAULT_CATEGORIES);
    categories = await Category.find().sort({ sortOrder: 1, label: 1 }).lean();
  }

  return jsonOk({ categories });
}

export async function POST(request) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;
  const mongo = await withMongo();
  if (mongo.error) return mongo.error;

  try {
    const body = await request.json();
    const label = String(body.label || "").trim();
    if (!label) return jsonError("Category label is required.");

    const categoryId = String(body.categoryId || slugify(label)).trim();
    if (!categoryId) return jsonError("Category id is required.");

    const exists = await Category.findOne({ categoryId }).lean();
    if (exists) return jsonError("Category id already exists.", 409);

    const category = await Category.create({
      categoryId,
      label,
      href: String(body.href || `/shop?category=${categoryId}`).trim(),
      image: String(body.image || "").trim(),
      description: String(body.description || "").trim(),
      sortOrder: Number(body.sortOrder) || 0,
      active: body.active !== false,
    });

    return jsonOk({ category }, { status: 201 });
  } catch (err) {
    return jsonError(err.message || "Failed to create category", 500);
  }
}
