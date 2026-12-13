import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { iconRegistry } from "@/components/ui/icons";

export const metadata: Metadata = { title: "About" };

const features = [
  "For You and Following snap-scroll video feeds",
  "Explore tabs for trending videos, hashtags and creators",
  "Profile routes with video grids and stats",
  "Video detail pages with comments and action rail",
  "Upload, Messages, LIVE and Settings interfaces",
  "Login and signup flows with client-side validation",
  "Hashtag and sound taxonomy routes",
  "Responsive layout: 375px, 768px and 1440px parity",
];

const stack = ["Next.js App Router", "TypeScript strict", "Tailwind CSS", "Framer Motion", "Lenis smooth scroll", "Zustand", "Zod"];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-24 pt-6 lg:px-8 lg:pb-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="text-brand"><iconRegistry.logo size={36} /></span>
        <PageHeader title="About this project" className="pb-0" />
      </div>

      <p className="text-sm leading-relaxed text-white/85">
        TikTok Clone is an educational frontend study. It recreates the layout, navigation, motion and
        responsive behavior of a short-video web app using original code, openly licensed demo media and
        recreated icons. It is not affiliated with, endorsed by, or connected to TikTok or ByteDance.
      </p>

      <section className="mt-6 rounded-xl border border-white/10 bg-surface/50 p-4">
        <h2 className="text-sm font-bold">What is included</h2>
        <ul className="mt-2 grid gap-1.5 text-sm text-white/80 sm:grid-cols-2">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /> {f}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-4 rounded-xl border border-white/10 bg-surface/50 p-4">
        <h2 className="text-sm font-bold">What is intentionally not included</h2>
        <p className="mt-1 text-sm text-white/80">
          No live feed, no real accounts, no backend, no uploads, no messaging persistence and no TikTok
          content. All data is bundled demo data.
        </p>
      </section>

      <section className="mt-4 rounded-xl border border-white/10 bg-surface/50 p-4">
        <h2 className="text-sm font-bold">Built with</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {stack.map((s) => (
            <span key={s} className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-white/80">{s}</span>
          ))}
        </div>
      </section>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/foryou" className="rounded-md bg-brand px-4 py-2 text-sm font-semibold">Open the feed</Link>
        <Link href="/legal/privacy" className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold hover:bg-white/10">Privacy</Link>
        <Link href="/legal/dmca" className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold hover:bg-white/10">Content notice</Link>
      </div>
    </div>
  );
}
