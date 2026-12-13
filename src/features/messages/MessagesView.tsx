"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, Send } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { threads } from "@/data/threads";
import { usersById } from "@/data/users";
import { compact } from "@/lib/format";

const demoMessages: Record<string, { from: "me" | "them"; text: string }[]> = {
  t1: [
    { from: "them", text: "going live in 10, join?" },
    { from: "me", text: "on my way, sending the link to the group" },
    { from: "them", text: "perfect, first song is a cover" },
  ],
  t2: [
    { from: "them", text: "sent you the choreo notes" },
    { from: "me", text: "got them, the last eight count is tricky" },
  ],
  t3: [{ from: "them", text: "recipe is in the caption now" }],
};

export function MessagesView() {
  const router = useRouter();
  const [selected, setSelected] = useState(threads[0].id);
  const thread = threads.find((t) => t.id === selected) ?? threads[0];
  const peer = usersById[thread.userId];
  const messages = demoMessages[selected] ?? [{ from: "them", text: thread.lastMessage }];

  return (
    <div className="mx-auto w-full max-w-5xl px-0 pb-24 pt-0 lg:px-8 lg:pb-8 lg:pt-6">
      <div className="grid h-[calc(100dvh-3.5rem-3.5rem)] grid-cols-1 overflow-hidden border-white/10 lg:h-[calc(100dvh-6rem)] lg:grid-cols-[320px_1fr] lg:rounded-xl lg:border">
        <aside className={`min-h-0 overflow-y-auto border-r border-white/10 ${selected ? "hidden lg:block" : "block"}`} data-lenis-prevent>
          <header className="flex items-center justify-between px-4 py-3">
            <h1 className="text-lg font-extrabold">Inbox</h1>
            <Link href="/settings" className="text-xs text-muted hover:underline">Settings</Link>
          </header>
          <ul>
            {threads.map((t) => {
              const u = usersById[t.userId];
              return (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(t.id)}
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-white/5 ${
                      selected === t.id ? "bg-white/5" : ""
                    }`}
                  >
                    <Avatar src={u.avatar} alt={u.displayName} size="md" online={t.online} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{u.displayName}</p>
                      <p className="truncate text-xs text-muted">{t.lastMessage}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-[11px] text-muted">{t.time}</span>
                      {t.unread > 0 && (
                        <span className="rounded-full bg-brand px-1.5 text-[10px] font-bold leading-5">{t.unread}</span>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <section className="flex min-h-0 flex-col">
          <header className="flex items-center gap-2 border-b border-white/10 px-3 py-2.5">
            <button type="button" onClick={() => router.push("/messages")} className="lg:hidden" aria-label="Back to inbox">
              <ChevronLeft size={20} />
            </button>
            <Link href={`/@${peer.handle}`} className="flex items-center gap-2">
              <Avatar src={peer.avatar} alt={peer.displayName} size="sm" online={thread.online} />
              <div>
                <p className="text-sm font-semibold">{peer.displayName}</p>
                <p className="text-[11px] text-muted">{thread.online ? "Active now" : `@${peer.handle}`}</p>
              </div>
            </Link>
            <span className="ml-auto text-xs text-muted">{compact(peer.followers)} followers</span>
          </header>

          <div className="flex-1 space-y-2 overflow-y-auto px-4 py-4" data-lenis-prevent>
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                <p
                  className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm ${
                    m.from === "me" ? "bg-brand text-white" : "bg-surface2 text-white"
                  }`}
                >
                  {m.text}
                </p>
              </div>
            ))}
          </div>

          <form className="flex items-center gap-2 border-t border-white/10 px-3 py-3" onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              placeholder="Send a message…"
              aria-label="Send a message"
              className="h-9 flex-1 rounded-full border border-white/15 bg-transparent px-4 text-sm outline-none focus:border-white/40"
            />
            <button type="submit" className="grid h-9 w-9 place-items-center rounded-full bg-brand" aria-label="Send">
              <Send size={16} />
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
