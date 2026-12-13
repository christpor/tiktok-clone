import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { FollowButton } from "@/components/ui/FollowButton";
import { VerifiedBadge } from "@/components/ui/icons";
import { ProfileTabs } from "@/features/profile/ProfileTabs";
import { videosByUser, videos as allVideos } from "@/data/videos";
import { compact } from "@/lib/format";
import { MessageIcon, ShareIcon } from "@/components/ui/icons";
import type { User } from "@/types/schemas";

export function ProfileView({ user }: { user: User }) {
  const own = videosByUser(user.id);
  const items = own.length ? own : allVideos.slice(0, 5);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-24 pt-6 lg:px-8 lg:pb-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <Avatar src={user.avatar} alt={user.displayName} size="lg" className="h-24 w-24 sm:h-28 sm:w-28" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="flex items-center gap-1.5 text-2xl font-extrabold tracking-tight">
              {user.displayName}
              {user.verified && <VerifiedBadge size={18} />}
            </h1>
            <FollowButton userId={user.id} />
            <Link
              href="/messages"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 text-sm font-semibold hover:bg-white/10"
            >
              <MessageIcon size={16} /> Message
            </Link>
            <button
              type="button"
              aria-label="Share profile"
              className="grid h-8 w-8 place-items-center rounded-md border border-white/20 hover:bg-white/10"
            >
              <ShareIcon size={16} />
            </button>
          </div>
          <p className="mt-1 text-sm text-muted">@{user.handle}</p>
          <p className="mt-2 max-w-xl text-sm text-white/85">{user.bio}</p>

          <dl className="mt-3 flex gap-6 text-sm">
            <div>
              <dt className="sr-only">Following</dt>
              <dd><span className="font-bold">{compact(user.following)}</span> <span className="text-muted">Following</span></dd>
            </div>
            <div>
              <dt className="sr-only">Followers</dt>
              <dd><span className="font-bold">{compact(user.followers)}</span> <span className="text-muted">Followers</span></dd>
            </div>
            <div>
              <dt className="sr-only">Likes</dt>
              <dd><span className="font-bold">{compact(user.likes)}</span> <span className="text-muted">Likes</span></dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="mt-6 border-t border-white/10 pt-4">
        <ProfileTabs videos={items} />
      </div>
    </div>
  );
}
