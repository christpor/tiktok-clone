import Link from "next/link";
import { usersById } from "@/data/users";
import { compact } from "@/lib/format";
import { HeartIcon } from "@/components/ui/icons";
import type { Video } from "@/types/schemas";

export function VideoGrid({ items }: { items: Video[] }) {
  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {items.map((v) => {
        const user = usersById[v.userId];
        return (
          <li key={v.id}>
            <Link
              href={`/@${user.handle}/video/${v.id}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-lg border border-white/10 bg-surface"
              aria-label={`${v.caption} by ${user.displayName}`}
            >
              <img
                src={v.poster}
                alt={v.caption}
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute inset-x-2 bottom-2">
                <p className="line-clamp-2 text-xs font-medium text-white/90">{v.caption}</p>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-white/80">
                  <HeartIcon size={13} />
                  <span>{compact(v.likes)}</span>
                </div>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
