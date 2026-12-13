"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Menu, Search, Plus, X, LogIn } from "lucide-react";
import { iconRegistry } from "@/components/ui/icons";
import { MobileDrawer } from "@/components/common/MobileDrawer";
import { useStore } from "@/lib/store";
import { LinkButton } from "@/components/ui/Button";

export function Header() {
  const router = useRouter();
  const [drawer, setDrawer] = useState(false);
  const [q, setQ] = useState("");
  const authed = useStore((s) => s.authed);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const term = q.trim();
    router.push(term ? `/search/?q=${encodeURIComponent(term)}` : "/search/");
  };

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-white/10 bg-black/85 px-3 backdrop-blur lg:px-6">
        <button
          type="button"
          onClick={() => setDrawer(true)}
          className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <Link href="/foryou" className="flex items-center gap-2 lg:hidden" aria-label="TikTok Clone home">
          <span className="text-brand">
            <iconRegistry.logo size={26} />
          </span>
          <span className="text-base font-extrabold tracking-tight">TikTok Clone</span>
        </Link>

        <form onSubmit={submit} className="mx-auto hidden w-full max-w-xl items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 md:flex">
          <Search size={18} className="text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search accounts and videos"
            aria-label="Search accounts and videos"
            className="h-7 w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
          {q && (
            <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="text-muted hover:text-white">
              <X size={16} />
            </button>
          )}
        </form>

        <div className="ml-auto flex items-center gap-2">
          <LinkButton href="/upload" variant="outline" size="sm" className="hidden sm:inline-flex">
            <Plus size={16} /> Upload
          </LinkButton>
          {authed ? (
            <LinkButton href="/@luna.moves" variant="soft" size="sm">Profile</LinkButton>
          ) : (
            <LinkButton href="/login" variant="brand" size="sm">
              <LogIn size={15} /> Log in
            </LinkButton>
          )}
          <button
            type="button"
            onClick={() => router.push("/search/")}
            className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10 md:hidden"
            aria-label="Search"
          >
            <Search size={20} />
          </button>
        </div>
      </header>

      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} />
    </>
  );
}
