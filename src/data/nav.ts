import type { IconName } from "@/components/ui/icons";

export type NavItem = {
  label: string;
  href: string;
  icon: IconName;
  badge?: number;
};

export const mainNav: NavItem[] = [
  { label: "For You", href: "/foryou", icon: "home" },
  { label: "Explore", href: "/explore", icon: "compass" },
  { label: "Following", href: "/following", icon: "following" },
  { label: "LIVE", href: "/live", icon: "live" },
  { label: "Messages", href: "/messages", icon: "message", badge: 3 },
  { label: "Profile", href: "/@luna.moves", icon: "profile" },
];

export const footerNav: NavItem[] = [
  { label: "Upload", href: "/upload", icon: "upload" },
  { label: "Settings", href: "/settings", icon: "grid" },
];

export const mobileNav: NavItem[] = [
  { label: "Home", href: "/foryou", icon: "home" },
  { label: "Discover", href: "/explore", icon: "compass" },
  { label: "Upload", href: "/upload", icon: "upload" },
  { label: "Inbox", href: "/messages", icon: "message" },
  { label: "Profile", href: "/@luna.moves", icon: "profile" },
];

export const authNav: NavItem[] = [
  { label: "Log in", href: "/login", icon: "lock" },
  { label: "Sign up", href: "/signup", icon: "following" },
];
