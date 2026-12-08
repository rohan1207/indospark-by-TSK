"use client";

import { useEffect, useState } from "react";

export default function SupportManager() {
  const [chats, setChats] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [reply, setReply] = useState("");
  const [error, setError] = useState("");

  const load = async () => {
    const res = await fetch("/api/support");
    const json = await res.json();
    if (!res.ok) {
      setError(json.error || "Failed to load chats");
      return;
    }
    setChats(json.chats || []);
    if (!activeId && json.chats?.[0]) setActiveId(json.chats[0].id);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const active = chats.find((c) => c.id === activeId) || null;

  const send = async (e) => {
    e.preventDefault();
    if (!active || !reply.trim()) return;
    const res = await fetch(`/api/support/${active.id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: reply }),
    });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error || "Send failed");
      return;
    }
    setReply("");
    setChats((prev) => prev.map((c) => (c.id === json.chat.id ? json.chat : c)));
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Support chats</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Customer account chat history. Reply as IndoSpark support.
        </p>
      </div>

      {error ? (
        <p className="rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-sm text-brand">
          {error}
        </p>
      ) : null}

      <div className="grid min-h-[480px] overflow-hidden rounded-2xl border border-line bg-white lg:grid-cols-[280px_1fr]">
        <aside className="border-b border-line lg:border-b-0 lg:border-r">
          <ul className="max-h-[480px] overflow-y-auto">
            {chats.length === 0 ? (
              <li className="p-4 text-sm text-ink-muted">No chats yet.</li>
            ) : (
              chats.map((chat) => (
                <li key={chat.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(chat.id)}
                    className={`w-full border-b border-line px-4 py-3 text-left text-sm transition ${
                      activeId === chat.id ? "bg-paper" : "hover:bg-paper/70"
                    }`}
                  >
                    <p className="font-semibold text-ink">{chat.subject || "Support"}</p>
                    <p className="mt-1 truncate text-xs text-ink-muted">
                      {chat.messages?.[chat.messages.length - 1]?.body || "—"}
                    </p>
                  </button>
                </li>
              ))
            )}
          </ul>
        </aside>

        <div className="flex flex-col">
          {active ? (
            <>
              <div className="flex-1 space-y-3 overflow-y-auto bg-paper/40 p-4">
                {(active.messages || []).map((msg) => (
                  <div
                    key={msg.id}
                    className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${
                      msg.from === "agent"
                        ? "ml-auto bg-brand text-white"
                        : msg.from === "user"
                          ? "bg-white ring-1 ring-line"
                          : "bg-stone text-ink-muted"
                    }`}
                  >
                    {msg.body}
                  </div>
                ))}
              </div>
              <form onSubmit={send} className="flex gap-2 border-t border-line p-3">
                <input
                  className="field-input"
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Reply to customer…"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white"
                >
                  Send
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-sm text-ink-muted">
              Select a conversation
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
