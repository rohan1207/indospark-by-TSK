import { NewsItem } from "@/lib/models/NewsItem";
import { jsonError, jsonOk, requireApiAdmin, withMongo } from "@/lib/api";

export async function PUT(request, { params }) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;
  const mongo = await withMongo();
  if (mongo.error) return mongo.error;

  try {
    const { id } = await params;
    const item = await NewsItem.findById(id);
    if (!item) return jsonError("News item not found", 404);

    const body = await request.json();
    const fields = [
      "title",
      "tag",
      "excerpt",
      "href",
      "image",
      "alt",
      "external",
      "isVideo",
      "published",
      "sortOrder",
    ];
    for (const key of fields) {
      if (body[key] !== undefined) item[key] = body[key];
    }
    if (body.publishedAt) item.publishedAt = new Date(body.publishedAt);

    await item.save();
    return jsonOk({ item });
  } catch (err) {
    return jsonError(err.message || "Failed to update news item", 500);
  }
}

export async function DELETE(_request, { params }) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;
  const mongo = await withMongo();
  if (mongo.error) return mongo.error;

  const { id } = await params;
  const item = await NewsItem.findById(id);
  if (!item) return jsonError("News item not found", 404);
  await item.deleteOne();
  return jsonOk({ ok: true });
}
