"use client";

import { useState } from "react";
import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { FollowButton } from "@/components/ui/FollowButton";
import { ActionBar } from "@/components/ui/ActionBar";
import { CommentSheet } from "@/components/ui/CommentSheet";
import { VideoGrid } from "@/components/ui/VideoGrid";
import { VerifiedBadge, MusicIcon } from "@/components/ui/icons";
import { commentsByVideo } from "@/data/comments";
import { usersById } from "@/data/users";
import { compact } from "@/lib/format";
import type { Video, User } from "@/types/schemas";

export function VideoDetail({ video, user, related }: { video: Video; user: User; related: Video[] }) {
  const [commentsOpen, setCommentsOpen] = useState(false);
  const list = commentsByVideo(video.id);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-6 lg:px-8 lg:pb-8">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className="flex justify-center">
          <div className="relative aspect-[9/16] max-h-[78vh] w-full max-w-[420px] overflow-hidden rounded-xl border border-white/10 bg-surface">
            <video
              src={video.src}
              poster={video.poster}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            />
            <span className="absolute left-3 top-3 rounded bg-black/50 px-2 py-0.5 text-[11px] font-semibold backdrop-blur">
              {video.duration}
            </span>
          </div>
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="flex items-center gap-3">
            <Link href={`/@${user.handle}`} aria-label={`Open ${user.displayName}`}>
              <Avatar src={user.avatar} alt={user.displayName} size="md" />
            </Link>
            <div className="min-w-0 flex-1">
              <Link href={`/@${user.handle}`} className="flex items-center gap-1 text-sm font-bold hover:underline">
                {user.displayName}
                {user.verified && <VerifiedBadge size={14} />}
              </Link>
              <p className="text-xs text-muted">@{user.handle}</p>
            </div>
            <FollowButton userId={user.id} />
          </div>

          <p className="mt-3 text-sm text-white/90">{video.caption}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {video.tags.map((t) => (
              <Link key={t} href={`/tag/${t}`} className="text-sm font-semibold text-white hover:underline">
                #{t}
              </Link>
            ))}
          </div>
          <Link href={`/music/${video.id}`} className="mt-2 inline-flex items-center gap-2 text-xs text-white/80 hover:underline">
            <MusicIcon size={14} /> {video.music}
          </Link>

          <div className="mt-4">
            <ActionBar
              videoId={video.id}
              likes={video.likes}
              comments={video.comments}
              shares={video.shares}
              onComment={() => setCommentsOpen(true)}
            />
          </div>

          <section className="mt-5 flex-1">
            <h2 className="mb-2 text-sm font-bold">Comments ({compact(video.comments)})</h2>
            {list.length ? (
              <ul className="flex max-h-[320px] flex-col gap-3 overflow-y-auto pr-1" data-lenis-prevent>
                {list.map((c) => {
                  const cu = usersById[c.userId];
                  return (
                    <li key={c.id} className="flex gap-2">
                      <Avatar src={cu.avatar} alt={cu.displayName} size="xs" />
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-muted">@{cu.handle}</p>
                        <p className="text-sm text-white/90">{c.text}</p>
                        <p className="text-[11px] text-muted">{compact(c.likes)} likes · {c.createdAt} ago</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="rounded-lg border border-white/10 bg-surface/50 p-4 text-sm text-muted">
                No comments on this demo video yet.
              </p>
            )}
            <button
              type="button"
              onClick={() => setCommentsOpen(true)}
              className="mt-3 w-full rounded-md border border-white/15 py-2 text-sm font-semibold hover:bg-white/10"
            >
              Add a comment
            </button>
          </section>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-bold">More like this</h2>
        <VideoGrid items={related} />
      </section>

      <CommentSheet videoId={video.id} open={commentsOpen} onClose={() => setCommentsOpen(false)} total={video.comments} />
    </div>
  );
}
