"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav, footerNav } from "@/data/nav";
import { iconRegistry } from "@/components/ui/icons";
import { Avatar } from "@/components/ui/Avatar";
import { useStore } from "@/lib/store";
import { users } from "@/data/users";
import { LogIn } from "lucide-react";

function isActive(pathname: string, href: string): boolean {
  if (href === "/@luna.moves") return pathname.startsWith("/@");
  return pathname === href || pathname.startsWith(href + "/");
}

export function Sidebar() {
  const pathname = usePathname();
  const authed = useStore((s) => s.authed);

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[240px] flex-col border-r border-white/10 bg-black px-3 py-4 lg:flex">
      <Link href="/foryou" className="mb-4 flex items-center gap-2 px-2" aria-label="TikTok Clone home">
        <span className="text-brand">
          <iconRegistry.logo size={30} />
        </span>
        <span className="text-lg font-extrabold tracking-tight">TikTok Clone</span>
      </Link>

      <nav aria-label="Primary" className="flex flex-col gap-1">
        {mainNav.map((item) => {
          const Icon = iconRegistry[item.icon];
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-semibold transition hover:bg-white/10 ${
                active ? "bg-white/10 text-white" : "text-white/90"
              }`}
            >
              <Icon size={24} className={active ? "text-brand" : ""} />
              <span>{item.label}</span>
              {item.badge ? (
                <span className="ml-auto rounded-full bg-brand px-1.5 text-[11px] font-bold leading-5">{item.badge}</span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="my-4 border-t border-white/10" />

      <nav aria-label="Secondary" className="flex flex-col gap-1">
        {footerNav.map((item) => {
          const Icon = iconRegistry[item.icon];
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-semibold text-white/90 transition hover:bg-white/10"
            >
              <Icon size={24} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto">
        <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-muted">Suggested</p>
        <div className="flex flex-col gap-1">
          {users.slice(1, 4).map((u) => (
            <Link key={u.id} href={`/@${u.handle}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-white/10">
              <Avatar src={u.avatar} alt={u.displayName} size="sm" />
              <span className="min-w-0 flex-1 truncate text-sm font-medium">{u.handle}</span>
            </Link>
          ))}
        </div>

        {authed ? (
          <Link href="/@luna.moves" className="mt-4 flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2">
            <Avatar src={users[0].avatar} alt={users[0].displayName} size="sm" />
            <span className="text-sm font-semibold">Luna Rivera</span>
          </Link>
        ) : (
          <Link
            href="/login"
            className="mt-4 flex items-center justify-center gap-2 rounded-md border border-brand/60 px-3 py-2 text-sm font-semibold text-brand transition hover:bg-brand/10"
          >
            <LogIn size={16} /> Log in
          </Link>
        )}

        <div className="mt-4 flex flex-wrap gap-x-2 gap-y-1 px-2 text-[11px] text-muted">
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/legal/privacy" className="hover:underline">Privacy</Link>
          <Link href="/legal/terms" className="hover:underline">Terms</Link>
          <Link href="/settings" className="hover:underline">Settings</Link>
        </div>
        <p className="mt-2 px-2 text-[10px] text-muted">Educational clone · not affiliated with TikTok</p>
      </div>
    </aside>
  );
}
