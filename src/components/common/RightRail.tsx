"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { useStore } from "@/lib/store";
import { users } from "@/data/users";
import { hashtags } from "@/data/hashtags";
import { compact } from "@/lib/format";
import { VerifiedBadge } from "@/components/ui/icons";

export function RightRail() {
  const follows = useStore((s) => s.follows);
  const toggleFollow = useStore((s) => s.toggleFollow);

  return (
    <aside className="hidden w-[300px] shrink-0 xl:block" aria-label="Suggestions">
      <div className="sticky top-20 flex flex-col gap-4">
        <section className="rounded-xl border border-white/10 bg-surface/60 p-4">
          <h2 className="mb-3 text-sm font-bold">Suggested accounts</h2>
          <ul className="flex flex-col gap-3">
            {users.slice(1, 6).map((u) => {
              const following = Boolean(follows[u.id]);
              return (
                <li key={u.id} className="flex items-center gap-2">
                  <Link href={`/@${u.handle}`} aria-label={`Open ${u.displayName}`}>
                    <Avatar src={u.avatar} alt={u.displayName} size="sm" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link href={`/@${u.handle}`} className="flex items-center gap-1 truncate text-sm font-semibold hover:underline">
                      {u.handle}
                      {u.verified && <VerifiedBadge size={13} />}
                    </Link>
                    <p className="truncate text-[11px] text-muted">{compact(u.followers)} followers</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleFollow(u.id)}
                    aria-pressed={following}
                    className={`rounded px-2 py-1 text-xs font-semibold ${
                      following ? "border border-white/20 text-white/80" : "text-brand hover:underline"
                    }`}
                  >
                    {following ? "Following" : "Follow"}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-xl border border-white/10 bg-surface/60 p-4">
          <h2 className="mb-3 text-sm font-bold">Discover</h2>
          <div className="flex flex-wrap gap-2">
            {hashtags.map((h) => (
              <Link
                key={h.id}
                href={`/tag/${h.name}`}
                className="rounded-full border border-white/15 px-2.5 py-1 text-xs font-medium text-white/80 hover:bg-white/10"
              >
                #{h.name}
              </Link>
            ))}
          </div>
        </section>

        <nav className="flex flex-wrap gap-x-3 gap-y-1 px-1 text-[11px] text-muted" aria-label="Legal">
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/legal/privacy" className="hover:underline">Privacy</Link>
          <Link href="/legal/terms" className="hover:underline">Terms</Link>
          <Link href="/legal/cookies" className="hover:underline">Cookies</Link>
          <Link href="/legal/dmca" className="hover:underline">DMCA</Link>
        </nav>
        <p className="px-1 text-[11px] text-muted">© 2026 TikTok Clone — educational UI study, not affiliated with TikTok.</p>
      </div>
    </aside>
  );
}
