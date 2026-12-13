import { VideoCard } from "@/components/ui/VideoCard";
import { usersById } from "@/data/users";
import type { Video } from "@/types/schemas";

export function Feed({ items }: { items: Video[] }) {
  return (
    <div
      className="no-scrollbar h-[100dvh] w-full snap-y snap-mandatory overflow-y-auto"
      data-lenis-prevent
    >
      {items.map((video) => (
        <VideoCard key={video.id} video={video} user={usersById[video.userId]} />
      ))}
    </div>
  );
}
