import { getCustomerSession } from "@/lib/customerSession";
import {
  appendMessage,
  getOrCreateChat,
  listChatsForUser,
} from "@/lib/db/chatsRepo";

export default async function handler(req, res) {
  const session = await getCustomerSession(req);
  if (!session?.userId) return res.status(401).json({ error: "Unauthorized" });

  try {
    if (req.method === "GET") {
      const chats = await listChatsForUser(session.userId);
      const active = chats[0] || (await getOrCreateChat(session.userId));
      return res.status(200).json({ chat: active, chats });
    }

    if (req.method === "POST") {
      const { body, chatId } = req.body || {};
      let id = chatId;
      if (!id) {
        const chat = await getOrCreateChat(session.userId);
        id = chat.id;
      }
      const chat = await appendMessage(id, {
        from: "user",
        body,
        userId: session.userId,
      });
      return res.status(200).json({ chat });
    }

    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    return res.status(400).json({ error: err.message || "Chat failed" });
  }
}
