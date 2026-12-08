import { newId, nowIso, readCollection, withDb } from "@/lib/fileDb";

export async function getOrCreateChat(userId) {
  return withDb((db) => {
    let chat = db.chats.find((c) => c.userId === userId && c.status !== "closed");
    if (chat) return chat;
    chat = {
      id: newId("chat"),
      userId,
      status: "open",
      subject: "Account support",
      messages: [
        {
          id: newId("msg"),
          from: "agent",
          body: "Welcome to IndoSpark support. Share your order number or site requirement — our team typically replies within business hours.",
          createdAt: nowIso(),
        },
      ],
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };
    db.chats.unshift(chat);
    return chat;
  });
}

export async function listChatsForUser(userId) {
  return readCollection("chats")
    .filter((c) => c.userId === userId)
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
}

export async function getChatById(chatId) {
  return readCollection("chats").find((c) => c.id === chatId) || null;
}

export async function listAllChats(limit = 100) {
  return readCollection("chats")
    .slice()
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))
    .slice(0, limit);
}

export async function appendMessage(chatId, { from, body, userId }) {
  const text = String(body || "").trim();
  if (!text) throw new Error("Message cannot be empty");

  return withDb((db) => {
    const idx = db.chats.findIndex((c) => c.id === chatId);
    if (idx < 0) throw new Error("Chat not found");
    const chat = db.chats[idx];
    if (userId && chat.userId !== userId && from === "user") {
      throw new Error("Unauthorized");
    }
    const message = {
      id: newId("msg"),
      from,
      body: text,
      createdAt: nowIso(),
    };
    const messages = [...(chat.messages || []), message];
    // Lightweight auto-ack for user messages so history feels alive
    if (from === "user") {
      messages.push({
        id: newId("msg"),
        from: "system",
        body: "Message received. An IndoSpark specialist will follow up shortly.",
        createdAt: nowIso(),
      });
    }
    db.chats[idx] = {
      ...chat,
      status: "open",
      messages,
      updatedAt: nowIso(),
    };
    return db.chats[idx];
  });
}
