"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { commentsByVideo } from "@/data/comments";
import { usersById } from "@/data/users";
import { compact } from "@/lib/format";
import { HeartIcon } from "@/components/ui/icons";

export function CommentSheet({
  videoId,
  open,
  onClose,
  total,
}: {
  videoId: string;
  open: boolean;
  onClose: () => void;
  total: number;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  const list = commentsByVideo(videoId);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-start sm:justify-end">
      <button
        type="button"
        aria-label="Close comments"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Comments"
        data-lenis-prevent
        className="relative z-10 flex max-h-[75dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-surface sm:mr-6 sm:mt-16 sm:max-h-[70dvh] sm:w-[420px] sm:rounded-2xl"
      >
        <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div>
            <h2 className="text-sm font-bold">{compact(total)} comments</h2>
            <p className="text-xs text-muted">Educational demo data</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-surface2 px-3 py-1 text-sm"
            aria-label="Close"
          >
            Close
          </button>
        </header>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-3" data-lenis-prevent>
          <ul className="flex flex-col gap-4">
            {list.map((c) => {
              const u = usersById[c.userId];
              return (
                <li key={c.id} className="flex gap-3">
                  <Link href={`/@${u.handle}`} aria-label={`Open ${u.displayName} profile`}>
                    <Avatar src={u.avatar} alt={u.displayName} size="sm" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-muted">@{u.handle}</p>
                    <p className="text-sm text-white/90">{c.text}</p>
                    <p className="mt-1 text-[11px] text-muted">{c.createdAt} ago</p>
                  </div>
                  <div className="flex flex-col items-center text-muted">
                    <HeartIcon size={16} />
                    <span className="text-[10px]">{compact(c.likes)}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <form className="flex items-center gap-2 border-t border-white/10 px-4 py-3" onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Add comment..."
            aria-label="Add comment"
            className="h-9 flex-1 rounded-md border border-white/15 bg-transparent px-3 text-sm outline-none focus:border-white/40"
          />
          <button type="submit" className="text-sm font-semibold text-brand">
            Post
          </button>
        </form>
      </section>
    </div>
  );
}
