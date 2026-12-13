import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { VideoGrid } from "@/components/ui/VideoGrid";
import { videos, videosByTag } from "@/data/videos";
import { hashtagByName } from "@/data/hashtags";
import { compact } from "@/lib/format";

export function generateStaticParams() {
  const tags = new Set<string>();
  for (const h of Object.keys(hashtagByName)) tags.add(h);
  for (const v of videos) for (const t of v.tags) tags.add(t);
  return [...tags].map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }): Promise<Metadata> {
  const { tag } = await params;
  return { title: `#${decodeURIComponent(tag)}` };
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag: raw } = await params;
  const tag = decodeURIComponent(raw).replace(/^#/, "");
  const meta = hashtagByName[tag];
  const items = videosByTag(tag);
  const list = items.length ? items : videos;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-6 lg:px-8 lg:pb-8">
      <PageHeader
        title={`#${tag}`}
        subtitle={meta ? `${meta.views} views · ${compact(meta.posts)} posts in this demo` : "Browse videos with this hashtag"}
        actions={
          <Link href="/explore" className="rounded-md border border-white/20 px-3 py-1.5 text-sm font-semibold hover:bg-white/10">
            Explore more
          </Link>
        }
      />
      <VideoGrid items={list} />
    </div>
  );
}
