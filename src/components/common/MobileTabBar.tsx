"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mobileNav } from "@/data/nav";
import { iconRegistry } from "@/components/ui/icons";

export function MobileTabBar() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Mobile primary"
      className="safe-bottom fixed inset-x-0 bottom-0 z-30 flex h-14 items-center justify-around border-t border-white/10 bg-black/90 backdrop-blur lg:hidden"
    >
      {mobileNav.map((item) => {
        const Icon = iconRegistry[item.icon];
        const active = pathname === item.href || (item.href === "/@luna.moves" && pathname.startsWith("/@"));
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.label}
            className={`flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 px-2 text-[10px] ${
              active ? "text-white" : "text-white/60"
            }`}
          >
            <Icon size={22} className={active ? "text-brand" : ""} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
