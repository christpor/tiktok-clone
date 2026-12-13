"use client";

import { useStore } from "@/lib/store";

export function FollowButton({ userId, className = "" }: { userId: string; className?: string }) {
  const following = useStore((s) => Boolean(s.follows[userId]));
  const toggleFollow = useStore((s) => s.toggleFollow);

  return (
    <button
      type="button"
      onClick={() => toggleFollow(userId)}
      aria-pressed={following}
      className={`rounded-md px-4 py-1.5 text-sm font-semibold transition ${
        following
          ? "border border-white/20 text-white hover:bg-white/10"
          : "bg-brand text-white hover:brightness-110"
      } ${className}`}
    >
      {following ? "Following" : "Follow"}
    </button>
  );
}
