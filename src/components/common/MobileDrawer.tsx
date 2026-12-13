"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav, footerNav, authNav } from "@/data/nav";
import { iconRegistry } from "@/components/ui/icons";

export function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-black/60"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        data-lenis-prevent
        className="relative z-10 flex h-full w-[300px] max-w-[85vw] flex-col overflow-y-auto overscroll-contain border-r border-white/10 bg-surface px-3 py-4"
      >
        <div className="mb-4 flex items-center justify-between px-2">
          <span className="text-lg font-extrabold">Menu</span>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1 hover:bg-white/10">
            <iconRegistry.more size={20} className="rotate-90" />
          </button>
        </div>

        <nav className="flex flex-col gap-1" aria-label="Primary">
          {[...mainNav, ...footerNav, ...authNav].map((item) => {
            const Icon = iconRegistry[item.icon];
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-semibold ${
                  active ? "bg-white/10" : "hover:bg-white/10"
                }`}
              >
                <Icon size={22} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="my-4 border-t border-white/10" />
        <div className="flex flex-col gap-1">
          <Link href="/about" onClick={onClose} className="rounded-lg px-3 py-2 text-sm text-muted hover:bg-white/10">About</Link>
          <Link href="/legal/privacy" onClick={onClose} className="rounded-lg px-3 py-2 text-sm text-muted hover:bg-white/10">Privacy</Link>
          <Link href="/legal/terms" onClick={onClose} className="rounded-lg px-3 py-2 text-sm text-muted hover:bg-white/10">Terms</Link>
        </div>

        <p className="mt-auto px-3 pt-6 text-[11px] text-muted">
          Educational UI study. Not affiliated with TikTok.
        </p>
      </div>
    </div>
  );
}
