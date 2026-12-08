import { detectMediaType, isR2Configured, uploadToR2 } from "@/lib/cloudflare";
import { jsonError, jsonOk, requireApiAdmin } from "@/lib/api";

const MAX_BYTES = 80 * 1024 * 1024; // 80MB for gallery videos
const ALLOWED = /^(image\/(jpeg|jpg|png|webp|gif|avif)|video\/(mp4|webm|ogg|quicktime)|application\/pdf)$/i;

export async function POST(request) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;

  if (!isR2Configured()) {
    return jsonError(
      "Cloudflare R2 is not configured. Add CF_* vars to admin/.env",
      503
    );
  }

  try {
    const form = await request.formData();
    const folder = String(form.get("folder") || "products");
    const files = form.getAll("files").filter((f) => f && typeof f === "object" && "arrayBuffer" in f);

    if (files.length === 0) {
      const single = form.get("file");
      if (single && typeof single === "object" && "arrayBuffer" in single) {
        files.push(single);
      }
    }

    if (files.length === 0) {
      return jsonError("No files provided. Use field name `files` or `file`.");
    }

    const uploaded = [];

    for (const file of files) {
      if (file.size > MAX_BYTES) {
        return jsonError(`File too large: ${file.name} (max 80MB)`);
      }
      if (file.type && !ALLOWED.test(file.type)) {
        return jsonError(`Unsupported file type: ${file.type || file.name}`);
      }

      const result = await uploadToR2(file, { folder });
      uploaded.push({
        ...result,
        name: file.name,
        mediaType: detectMediaType(file),
      });
    }

    return jsonOk({
      uploaded,
      url: uploaded[0]?.url || null,
      urls: uploaded.map((u) => u.url),
    });
  } catch (err) {
    return jsonError(err.message || "Upload failed", 500);
  }
}
