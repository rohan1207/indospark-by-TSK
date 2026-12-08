import { NewsItem } from "@/lib/models/NewsItem";
import { jsonError, jsonOk, requireApiAdmin, withMongo } from "@/lib/api";

export async function GET() {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;
  const mongo = await withMongo();
  if (mongo.error) return mongo.error;

  const items = await NewsItem.find().sort({ sortOrder: 1, publishedAt: -1 }).lean();
  return jsonOk({ items });
}

export async function POST(request) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;
  const mongo = await withMongo();
  if (mongo.error) return mongo.error;

  try {
    const body = await request.json();
    const title = String(body.title || "").trim();
    if (!title) return jsonError("Title is required.");

    const item = await NewsItem.create({
      title,
      tag: String(body.tag || "News").trim(),
      excerpt: String(body.excerpt || "").trim(),
      href: String(body.href || "").trim(),
      image: String(body.image || "").trim(),
      alt: String(body.alt || "").trim(),
      external: Boolean(body.external),
      isVideo: Boolean(body.isVideo),
      published: body.published !== false,
      publishedAt: body.publishedAt ? new Date(body.publishedAt) : new Date(),
      sortOrder: Number(body.sortOrder) || 0,
    });

    return jsonOk({ item }, { status: 201 });
  } catch (err) {
    return jsonError(err.message || "Failed to create news item", 500);
  }
}
