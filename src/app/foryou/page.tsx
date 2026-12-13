import type { Metadata } from "next";
import { Feed } from "@/components/ui/Feed";
import { videos } from "@/data/videos";

export const metadata: Metadata = { title: "For You" };

export default function ForYouPage() {
  return <Feed items={videos} />;
}
