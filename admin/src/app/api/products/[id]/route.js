import { Product } from "@/lib/models/Product";
import {
  jsonError,
  jsonOk,
  normalizeProductInput,
  requireApiAdmin,
  withMongo,
} from "@/lib/api";
import { slugify } from "@/lib/slugify";

async function findProduct(id) {
  return (
    (await Product.findById(id).catch(() => null)) ||
    (await Product.findOne({ productId: id })) ||
    (await Product.findOne({ slug: id }))
  );
}

export async function GET(_request, { params }) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;
  const mongo = await withMongo();
  if (mongo.error) return mongo.error;

  const { id } = await params;
  const product = await findProduct(id);
  if (!product) return jsonError("Product not found", 404);
  return jsonOk({ product });
}

export async function PUT(request, { params }) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;
  const mongo = await withMongo();
  if (mongo.error) return mongo.error;

  try {
    const { id } = await params;
    const product = await findProduct(id);
    if (!product) return jsonError("Product not found", 404);

    const body = await request.json();
    const data = normalizeProductInput({
      ...product.toObject(),
      ...body,
      productId: body.productId || product.productId,
    });

    if (!data.name) return jsonError("Product name is required.");
    if (!data.slug) data.slug = slugify(data.name);

    const conflict = await Product.findOne({
      _id: { $ne: product._id },
      $or: [{ slug: data.slug }, { productId: data.productId }],
    }).lean();
    if (conflict) {
      return jsonError("Another product already uses this slug or id.", 409);
    }

    Object.assign(product, data);
    await product.save();
    return jsonOk({ product });
  } catch (err) {
    return jsonError(err.message || "Failed to update product", 500);
  }
}

export async function DELETE(_request, { params }) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;
  const mongo = await withMongo();
  if (mongo.error) return mongo.error;

  const { id } = await params;
  const product = await findProduct(id);
  if (!product) return jsonError("Product not found", 404);
  await product.deleteOne();
  return jsonOk({ ok: true });
}
