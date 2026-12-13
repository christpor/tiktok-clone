import type { Metadata } from "next";
import { Feed } from "@/components/ui/Feed";
import { videos } from "@/data/videos";

export const metadata: Metadata = { title: "Following" };

export default function FollowingPage() {
  const following = videos.filter((v) => ["u1", "u4", "u12"].includes(v.userId));
  return <Feed items={following.length ? following : videos.slice(0, 6)} />;
}
