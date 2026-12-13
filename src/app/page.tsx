import { Feed } from "@/components/ui/Feed";
import { videos } from "@/data/videos";

export default function HomePage() {
  return <Feed items={videos} />;
}
