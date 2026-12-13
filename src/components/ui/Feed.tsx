import { VideoCard } from "@/components/ui/VideoCard";
import { usersById } from "@/data/users";
import type { Video } from "@/types/schemas";

export function Feed({ items }: { items: Video[] }) {
  return (
    <div
      className="no-scrollbar h-[calc(100dvh_-_7rem_-_env(safe-area-inset-bottom))] w-full snap-y snap-mandatory overflow-y-auto lg:h-[calc(100dvh_-_3.5rem)]"
      data-lenis-prevent
    >
      {items.map((video) => (
        <VideoCard key={video.id} video={video} user={usersById[video.userId]} />
      ))}
    </div>
  );
}
