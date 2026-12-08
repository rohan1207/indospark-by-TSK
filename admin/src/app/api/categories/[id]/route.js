import { Category } from "@/lib/models/Category";
import { Product } from "@/lib/models/Product";
import { jsonError, jsonOk, requireApiAdmin, withMongo } from "@/lib/api";

async function findCategory(id) {
  return (
    (await Category.findById(id).catch(() => null)) ||
    (await Category.findOne({ categoryId: id }))
  );
}

export async function PUT(request, { params }) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;
  const mongo = await withMongo();
  if (mongo.error) return mongo.error;

  try {
    const { id } = await params;
    const category = await findCategory(id);
    if (!category) return jsonError("Category not found", 404);

    const body = await request.json();
    if (body.label != null) category.label = String(body.label).trim();
    if (body.href != null) category.href = String(body.href).trim();
    if (body.image != null) category.image = String(body.image).trim();
    if (body.description != null) {
      category.description = String(body.description).trim();
    }
    if (body.sortOrder != null) category.sortOrder = Number(body.sortOrder) || 0;
    if (body.active != null) category.active = Boolean(body.active);

    if (body.categoryId && body.categoryId !== category.categoryId) {
      const nextId = String(body.categoryId).trim();
      const conflict = await Category.findOne({
        categoryId: nextId,
        _id: { $ne: category._id },
      }).lean();
      if (conflict) return jsonError("Category id already exists.", 409);

      await Product.updateMany(
        { categoryId: category.categoryId },
        { $set: { categoryId: nextId } }
      );
      category.categoryId = nextId;
    }

    await category.save();
    return jsonOk({ category });
  } catch (err) {
    return jsonError(err.message || "Failed to update category", 500);
  }
}

export async function DELETE(_request, { params }) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;
  const mongo = await withMongo();
  if (mongo.error) return mongo.error;

  const { id } = await params;
  const category = await findCategory(id);
  if (!category) return jsonError("Category not found", 404);

  const inUse = await Product.countDocuments({ categoryId: category.categoryId });
  if (inUse > 0) {
    return jsonError(
      `Cannot delete: ${inUse} product(s) still use this category.`,
      409
    );
  }

  await category.deleteOne();
  return jsonOk({ ok: true });
}
