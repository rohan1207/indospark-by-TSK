import { jsonError, jsonOk, requireApiAdmin } from "@/lib/api";
import { newId, nowIso, withDb } from "@/lib/sharedDb";

export async function POST(request, { params }) {
  const auth = await requireApiAdmin();
  if (auth.error) return auth.error;

  const { id } = await params;
  const body = await request.json();
  const text = String(body.body || "").trim();
  if (!text) return jsonError("Message required");

  const chat = await withDb((db) => {
    const idx = db.chats.findIndex((c) => c.id === id);
    if (idx < 0) return null;
    const message = {
      id: newId("msg"),
      from: "agent",
      body: text,
      createdAt: nowIso(),
    };
    db.chats[idx] = {
      ...db.chats[idx],
      messages: [...(db.chats[idx].messages || []), message],
      updatedAt: nowIso(),
      status: "open",
    };
    return db.chats[idx];
  });

  if (!chat) return jsonError("Chat not found", 404);
  return jsonOk({ chat });
}
