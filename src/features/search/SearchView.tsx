"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { VideoGrid } from "@/components/ui/VideoGrid";
import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/icons";
import { videos } from "@/data/videos";
import { users } from "@/data/users";
import { compact } from "@/lib/format";

export function SearchView() {
  const params = useSearchParams();
  const initial = params.get("q") ?? "";
  const [term, setTerm] = useState(initial);
  const [tab, setTab] = useState<"top" | "videos" | "users">("top");

  const query = term.trim().toLowerCase();

  const matchedUsers = useMemo(
    () =>
      query
        ? users.filter(
            (u) =>
              u.handle.toLowerCase().includes(query) ||
              u.displayName.toLowerCase().includes(query) ||
              u.bio.toLowerCase().includes(query),
          )
        : [],
    [query],
  );

  const matchedVideos = useMemo(
    () =>
      query
        ? videos.filter(
            (v) =>
              v.caption.toLowerCase().includes(query) ||
              v.tags.some((t) => t.includes(query)) ||
              v.music.toLowerCase().includes(query),
          )
        : [],
    [query],
  );

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-24 pt-6 lg:px-8 lg:pb-8">
      <h1 className="text-2xl font-extrabold tracking-tight">Search</h1>

      <form
        className="mt-4 flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2"
        onSubmit={(e) => e.preventDefault()}
      >
        <Search size={18} className="text-muted" />
        <input
          autoFocus
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Search accounts, videos, sounds"
          aria-label="Search"
          className="h-8 w-full bg-transparent text-sm outline-none placeholder:text-muted"
        />
      </form>

      {!query && (
        <div className="mt-8">
          <h2 className="mb-3 text-sm font-bold text-muted">Try a search</h2>
          <div className="flex flex-wrap gap-2">
            {["dance", "foodtok", "travel", "fitness", "luna", "sora"].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setTerm(s)}
                className="rounded-full border border-white/15 px-3 py-1.5 text-sm hover:bg-white/10"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {query && (
        <>
          <div className="mt-4 flex gap-2" role="tablist" aria-label="Search result types">
            {(["top", "videos", "users"] as const).map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize ${
                  tab === t ? "bg-white text-black" : "bg-white/10 hover:bg-white/20"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {(tab === "top" || tab === "users") && matchedUsers.length > 0 && (
            <section className="mt-6">
              <h2 className="mb-2 text-sm font-bold text-muted">Accounts</h2>
              <ul className="flex flex-col gap-2">
                {matchedUsers.slice(0, 6).map((u) => (
                  <li key={u.id}>
                    <Link href={`/@${u.handle}`} className="flex items-center gap-3 rounded-lg p-2 hover:bg-white/5">
                      <Avatar src={u.avatar} alt={u.displayName} size="md" />
                      <div className="min-w-0">
                        <p className="flex items-center gap-1 text-sm font-semibold">
                          {u.displayName} {u.verified && <VerifiedBadge size={13} />}
                        </p>
                        <p className="truncate text-xs text-muted">@{u.handle} · {compact(u.followers)} followers</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {(tab === "top" || tab === "videos") && (
            <section className="mt-6">
              <h2 className="mb-2 text-sm font-bold text-muted">Videos</h2>
              {matchedVideos.length ? (
                <VideoGrid items={matchedVideos} />
              ) : (
                <p className="rounded-lg border border-white/10 bg-surface/50 p-6 text-sm text-muted">
                  No videos match “{term}”. Try another keyword.
                </p>
              )}
            </section>
          )}

          {matchedUsers.length === 0 && matchedVideos.length === 0 && (
            <p className="mt-6 rounded-lg border border-white/10 bg-surface/50 p-6 text-sm text-muted">
              No results for “{term}”.
            </p>
          )}
        </>
      )}
    </div>
  );
}
