"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { VideoGrid } from "@/components/ui/VideoGrid";
import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/icons";
import { videos } from "@/data/videos";
import { users } from "@/data/users";
import { hashtags } from "@/data/hashtags";
import { compact } from "@/lib/format";
import { useStore } from "@/lib/store";

const tabs = ["Trending", "Hashtags", "Creators"] as const;

export function ExploreView() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Trending");
  const follows = useStore((s) => s.follows);
  const toggleFollow = useStore((s) => s.toggleFollow);

  return (
    <div className="min-w-0 flex-1">
      <PageHeader title="Explore" subtitle="Trending videos, hashtags and creators on this demo." />

      <div className="mb-5 flex gap-2" role="tablist" aria-label="Explore sections">
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              tab === t ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Trending" && <VideoGrid items={videos} />}

      {tab === "Hashtags" && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {hashtags.map((h) => (
            <li key={h.id}>
              <Link href={`/tag/${h.name}`} className="group relative block aspect-square overflow-hidden rounded-xl border border-white/10">
                <img src={h.cover} alt={`#${h.name}`} loading="lazy" className="h-full w-full object-cover transition group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
                <div className="absolute inset-x-3 bottom-3">
                  <p className="text-base font-extrabold">#{h.name}</p>
                  <p className="text-xs text-white/80">{h.views} views · {compact(h.posts)} posts</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {tab === "Creators" && (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {users.map((u) => {
            const following = Boolean(follows[u.id]);
            return (
              <li key={u.id} className="flex items-center gap-3 rounded-xl border border-white/10 bg-surface/50 p-3">
                <Link href={`/@${u.handle}`} aria-label={`Open ${u.displayName}`}>
                  <Avatar src={u.avatar} alt={u.displayName} size="lg" />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link href={`/@${u.handle}`} className="flex items-center gap-1 text-sm font-bold hover:underline">
                    {u.displayName}
                    {u.verified && <VerifiedBadge size={14} />}
                  </Link>
                  <p className="truncate text-xs text-muted">@{u.handle} · {compact(u.followers)} followers</p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-white/70">{u.bio}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFollow(u.id)}
                  aria-pressed={following}
                  className={`rounded px-3 py-1.5 text-xs font-semibold ${
                    following ? "border border-white/20 text-white/80" : "bg-brand text-white hover:brightness-110"
                  }`}
                >
                  {following ? "Following" : "Follow"}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
