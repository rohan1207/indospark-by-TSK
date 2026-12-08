import { jsonOk, requireApiAdmin } from "@/lib/api";
import { readCollection } from "@/lib/sharedDb";

export async function GET() {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;

  const chats = readCollection("chats")
    .slice()
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));

  return jsonOk({ chats });
}
