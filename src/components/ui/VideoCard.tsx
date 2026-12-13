"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { useStore } from "@/lib/store";
import { compact } from "@/lib/format";
import {
  HeartIcon,
  CommentIcon,
  ShareIcon,
  BookmarkIcon,
  MusicIcon,
  MoreIcon,
  VerifiedBadge,
} from "@/components/ui/icons";
import { CommentSheet } from "@/components/ui/CommentSheet";
import type { Video, User } from "@/types/schemas";

function RailButton({
  label,
  count,
  active,
  onClick,
  children,
}: {
  label: string;
  count?: string;
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className="group flex flex-col items-center gap-1 text-white"
    >
      <span
        className={`grid h-11 w-11 place-items-center rounded-full bg-black/40 backdrop-blur transition group-hover:bg-black/60 ${
          active ? "text-brand" : "text-white"
        }`}
      >
        {children}
      </span>
      {count && <span className="text-xs font-semibold tabular-nums">{count}</span>}
    </button>
  );
}

export function VideoCard({ video, user }: { video: Video; user: User }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [shared, setShared] = useState(false);

  const liked = useStore((s) => Boolean(s.likes[video.id]));
  const saved = useStore((s) => Boolean(s.saves[video.id]));
  const followed = useStore((s) => Boolean(s.follows[user.id]));
  const toggleLike = useStore((s) => s.toggleLike);
  const toggleSave = useStore((s) => s.toggleSave);
  const toggleFollow = useStore((s) => s.toggleFollow);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            el.play().catch(() => undefined);
          } else {
            el.pause();
          }
        }
      },
      { threshold: [0, 0.6, 1] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const share = async () => {
    const url = typeof window !== "undefined" ? `${window.location.origin}/@${user.handle}/video/${video.id}` : "";
    try {
      await navigator.clipboard.writeText(url);
      setShared(true);
      setTimeout(() => setShared(false), 1600);
    } catch {
      setShared(true);
      setTimeout(() => setShared(false), 1600);
    }
  };

  return (
    <article className="snap-start flex h-[100dvh] w-full items-center justify-center sm:px-4">
      <div className="relative h-full w-full overflow-hidden bg-surface sm:h-[88vh] sm:max-h-[880px] sm:w-[440px] sm:rounded-xl sm:border sm:border-white/10">
        <video
          ref={ref}
          src={video.src}
          poster={video.poster}
          muted={muted}
          loop
          playsInline
          preload="none"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          className="absolute right-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-xs font-semibold backdrop-blur"
          aria-label={muted ? "Unmute video" : "Mute video"}
        >
          {muted ? "Sound off" : "Sound on"}
        </button>

        <div className="absolute bottom-4 left-4 right-20 text-white">
          <Link href={`/@${user.handle}`} className="flex items-center gap-2">
            <span className="text-[15px] font-bold hover:underline">@{user.handle}</span>
            {user.verified && <VerifiedBadge size={15} />}
          </Link>
          <p className="mt-1 line-clamp-2 text-sm text-white/90">{video.caption}</p>
          <div className="mt-2 flex items-center gap-2 text-xs text-white/80">
            <MusicIcon size={14} />
            <span className="truncate">{video.music}</span>
          </div>
        </div>

        <div className="absolute bottom-4 right-3 flex flex-col items-center gap-3">
          <div className="relative mb-1">
            <Link href={`/@${user.handle}`} aria-label={`Open ${user.displayName} profile`}>
              <Avatar src={user.avatar} alt={user.displayName} size="md" ring />
            </Link>
            <button
              type="button"
              onClick={() => toggleFollow(user.id)}
              aria-label={followed ? "Unfollow" : "Follow"}
              aria-pressed={followed}
              className="-mt-2.5 ml-2 grid h-5 w-5 place-items-center rounded-full bg-brand text-white"
            >
              <span className="text-sm leading-none">
                {followed ? <Check size={13} strokeWidth={3} /> : <Plus size={13} strokeWidth={3} />}
              </span>
            </button>
          </div>

          <RailButton
            label={liked ? "Unlike" : "Like"}
            count={compact(video.likes + (liked ? 1 : 0))}
            active={liked}
            onClick={() => toggleLike(video.id)}
          >
            <HeartIcon size={26} className={liked ? "fill-brand" : ""} />
          </RailButton>

          <RailButton
            label="Comments"
            count={compact(video.comments)}
            onClick={() => setCommentsOpen(true)}
          >
            <CommentIcon size={26} />
          </RailButton>

          <RailButton label={saved ? "Remove from favorites" : "Add to favorites"} active={saved} onClick={() => toggleSave(video.id)}>
            <BookmarkIcon size={26} className={saved ? "fill-white" : ""} />
          </RailButton>

          <RailButton label="Share" count={shared ? "Copied" : compact(video.shares)} onClick={share}>
            <ShareIcon size={26} />
          </RailButton>

          <div className="mt-1 grid h-11 w-11 place-items-center rounded-full bg-surface2">
            <span
              className="grid h-8 w-8 place-items-center rounded-full bg-black"
              style={{ animation: "spin 8s linear infinite" }}
            >
              <MusicIcon size={16} />
            </span>
          </div>
        </div>

        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded bg-black/40 px-2 py-0.5 text-[11px] font-semibold backdrop-blur">
            {video.duration}
          </span>
        </div>

        <button
          type="button"
          aria-label="More options"
          className="absolute right-3 top-12 grid h-8 w-8 place-items-center rounded-full bg-black/40 backdrop-blur"
        >
          <MoreIcon size={18} />
        </button>
      </div>

      <CommentSheet videoId={video.id} open={commentsOpen} onClose={() => setCommentsOpen(false)} total={video.comments} />
    </article>
  );
}
