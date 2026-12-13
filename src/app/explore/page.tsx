import type { Metadata } from "next";
import { ExploreView } from "@/features/explore/ExploreView";
import { RightRail } from "@/components/common/RightRail";

export const metadata: Metadata = { title: "Explore" };

export default function ExplorePage() {
  return (
    <div className="flex gap-6 px-4 pb-24 pt-6 lg:px-8 lg:pb-8">
      <ExploreView />
      <RightRail />
    </div>
  );
}
