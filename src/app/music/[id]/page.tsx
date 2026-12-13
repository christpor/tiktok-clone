import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { VideoGrid } from "@/components/ui/VideoGrid";
import { Avatar } from "@/components/ui/Avatar";
import { MusicIcon, VerifiedBadge } from "@/components/ui/icons";
import { videos, videosById } from "@/data/videos";
import { usersById } from "@/data/users";

export function generateStaticParams() {
  return videos.map((v) => ({ id: v.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const video = videosById[id];
  return { title: video ? `Sound · ${video.music}` : "Sound" };
}

export default async function MusicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const video = videosById[id];
  if (!video) notFound();
  const author = usersById[video.userId];
  const sameSound = videos.filter((v) => v.music === video.music);
  const items = sameSound.length ? sameSound : [video];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-6 lg:px-8 lg:pb-8">
      <div className="mb-6 flex items-center gap-4 rounded-xl border border-white/10 bg-surface/50 p-4">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-black" style={{ animation: "spin 10s linear infinite" }}>
          <MusicIcon size={26} />
        </span>
        <div className="min-w-0">
          <PageHeader title={video.music} className="pb-0" />
          <Link href={`/@${author.handle}`} className="mt-1 flex items-center gap-2 text-sm text-muted hover:underline">
            <Avatar src={author.avatar} alt={author.displayName} size="xs" />
            {author.displayName}
            {author.verified && <VerifiedBadge size={12} />}
          </Link>
        </div>
      </div>

      <h2 className="mb-3 text-lg font-bold">Videos using this sound</h2>
      <VideoGrid items={items} />
    </div>
  );
}
