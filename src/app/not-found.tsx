import Link from "next/link";
import { iconRegistry } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70dvh] w-full max-w-md flex-col items-center justify-center px-4 text-center">
      <span className="text-brand"><iconRegistry.logo size={44} /></span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">Couldn&apos;t find that page</h1>
      <p className="mt-2 text-sm text-muted">
        The link may be broken or the page may not exist in this demo.
      </p>
      <div className="mt-5 flex gap-2">
        <Link href="/foryou" className="rounded-md bg-brand px-4 py-2 text-sm font-semibold">Back to For You</Link>
        <Link href="/explore" className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold hover:bg-white/10">Explore</Link>
      </div>
    </div>
  );
}
