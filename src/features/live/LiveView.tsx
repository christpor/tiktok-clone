import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/icons";
import { users } from "@/data/users";
import { compact } from "@/lib/format";

const liveCovers = [
  "/assets/images/covers/cover-02.jpg",
  "/assets/images/covers/cover-05.jpg",
  "/assets/images/covers/cover-08.jpg",
  "/assets/images/covers/cover-03.jpg",
];

export function LiveView() {
  const hosts = users.slice(0, 8);
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-6 lg:px-8 lg:pb-8">
      <PageHeader title="LIVE" subtitle="Live rooms from creators you might like (demo)." />

      <Link href={`/@${hosts[0].handle}`} className="group relative mb-6 block overflow-hidden rounded-2xl border border-white/10">
        <div className="grid gap-0 md:grid-cols-2">
          <div className="relative aspect-video md:aspect-auto md:h-[320px]">
            <img src={liveCovers[0]} alt="Featured live stream" className="h-full w-full object-cover" />
            <span className="absolute left-3 top-3 flex items-center gap-1 rounded bg-red-600 px-2 py-0.5 text-[11px] font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-white" /> LIVE
            </span>
          </div>
          <div className="flex flex-col justify-center gap-2 bg-surface/70 p-6">
            <h2 className="text-xl font-extrabold">{hosts[0].displayName} is live</h2>
            <p className="text-sm text-white/80">{hosts[0].bio}</p>
            <p className="text-xs text-muted">{compact(48200)} watching</p>
            <span className="mt-2 inline-flex w-fit rounded-md bg-brand px-4 py-2 text-sm font-semibold">
              Join live
            </span>
          </div>
        </div>
      </Link>

      <h2 className="mb-3 text-lg font-bold">Popular live rooms</h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {hosts.slice(1).map((u, i) => (
          <li key={u.id}>
            <Link href={`/@${u.handle}`} className="group block overflow-hidden rounded-xl border border-white/10">
              <div className="relative aspect-[4/5]">
                <img
                  src={liveCovers[(i + 1) % liveCovers.length]}
                  alt={`${u.displayName} live`}
                  loading="lazy"
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                <span className="absolute left-2 top-2 rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold">LIVE</span>
                <div className="absolute inset-x-2 bottom-2 flex items-center gap-2">
                  <Avatar src={u.avatar} alt={u.displayName} size="xs" />
                  <div className="min-w-0">
                    <p className="flex items-center gap-1 truncate text-xs font-semibold">
                      {u.handle} {u.verified && <VerifiedBadge size={11} />}
                    </p>
                    <p className="text-[10px] text-white/70">{compact(1200 + i * 930)} watching</p>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
