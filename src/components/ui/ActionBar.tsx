"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { compact } from "@/lib/format";
import { HeartIcon, CommentIcon, ShareIcon, BookmarkIcon } from "@/components/ui/icons";

export function ActionBar({
  videoId,
  likes,
  comments,
  shares,
  onComment,
}: {
  videoId: string;
  likes: number;
  comments: number;
  shares: number;
  onComment?: () => void;
}) {
  const liked = useStore((s) => Boolean(s.likes[videoId]));
  const saved = useStore((s) => Boolean(s.saves[videoId]));
  const toggleLike = useStore((s) => s.toggleLike);
  const toggleSave = useStore((s) => s.toggleSave);
  const [copied, setCopied] = useState(false);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      /* ignore */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const item = "flex items-center gap-2 rounded-full bg-surface2 px-3 py-1.5 text-sm hover:bg-white/15";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={() => toggleLike(videoId)} aria-pressed={liked} className={item}>
        <HeartIcon size={18} className={liked ? "fill-brand text-brand" : ""} />
        <span>{compact(likes + (liked ? 1 : 0))}</span>
      </button>
      <button type="button" onClick={onComment} className={item} aria-label="Comments">
        <CommentIcon size={18} />
        <span>{compact(comments)}</span>
      </button>
      <button type="button" onClick={share} className={item} aria-label="Share">
        <ShareIcon size={18} />
        <span>{copied ? "Copied" : compact(shares)}</span>
      </button>
      <button type="button" onClick={() => toggleSave(videoId)} aria-pressed={saved} className={item} aria-label="Save">
        <BookmarkIcon size={18} className={saved ? "fill-white" : ""} />
        <span>{saved ? "Saved" : "Save"}</span>
      </button>
    </div>
  );
}
