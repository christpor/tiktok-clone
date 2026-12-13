"use client";

import { useState } from "react";
import { VideoGrid } from "@/components/ui/VideoGrid";
import { videos as allVideos } from "@/data/videos";
import type { Video } from "@/types/schemas";

const tabs = ["Videos", "Liked"] as const;

export function ProfileTabs({ videos }: { videos: Video[] }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Videos");
  const items = tab === "Videos" ? videos : allVideos.slice(0, 6);

  return (
    <div>
      <div className="mb-4 flex gap-6 border-b border-white/10" role="tablist" aria-label="Profile content">
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`-mb-px border-b-2 px-1 pb-2 text-sm font-semibold ${
              tab === t ? "border-white text-white" : "border-transparent text-muted hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      {items.length ? (
        <VideoGrid items={items} />
      ) : (
        <p className="rounded-lg border border-white/10 bg-surface/50 p-8 text-center text-sm text-muted">
          No videos yet.
        </p>
      )}
    </div>
  );
}
