import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { users } from "@/data/users";
import { videos, videosById } from "@/data/videos";
import { VideoDetail } from "@/features/video/VideoDetail";

export function generateStaticParams() {
  return videos.map((v) => {
    const author = users.find((u) => u.id === v.userId)!;
    return { handle: `@${author.handle}`, id: v.id };
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const video = videosById[id];
  return { title: video ? video.caption.slice(0, 48) : "Video" };
}

export default async function VideoPage({
  params,
}: {
  params: Promise<{ handle: string; id: string }>;
}) {
  const { handle: raw, id } = await params;
  const handle = decodeURIComponent(raw).replace(/^@/, "");
  const user = users.find((u) => u.handle === handle);
  const video = videosById[id];
  if (!user || !video || video.userId !== user.id) notFound();

  const related = videos.filter((v) => v.id !== video.id).slice(0, 6);
  return <VideoDetail video={video} user={user} related={related} />;
}
