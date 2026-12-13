import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 24, className, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
    ...props,
  };
}

export function TikTokLogo({ size = 32, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden {...props}>
      <path
        d="M21.2 4h-3.6v15.1a3.4 3.4 0 1 1-3.4-3.4c.3 0 .5 0 .8.1V15a6.9 6.9 0 1 0 6.2 6.9V11.6a8 8 0 0 0 4.6 1.5V9.5a4.4 4.4 0 0 1-4.6-4.4V4Z"
        fill="currentColor"
      />
      <path
        d="M24.2 3.2h-3.6v15.1a3.4 3.4 0 1 1-3.4-3.4c.3 0 .5 0 .8.1V14.2a6.9 6.9 0 1 0 6.2 6.9V10.8a8 8 0 0 0 4.6 1.5V8.7a4.4 4.4 0 0 1-4.6-4.4V3.2Z"
        fill="currentColor"
        opacity="0.35"
        transform="translate(-2.4 0.8)"
      />
    </svg>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.5 10.5 12 3l8.5 7.5" />
      <path d="M5.5 9.5V20a1 1 0 0 0 1 1H10v-6h4v6h3.5a1 1 0 0 0 1-1V9.5" />
    </svg>
  );
}

export function CompassIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </svg>
  );
}

export function FollowingIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="9" cy="8" r="3.4" />
      <path d="M3.5 20c0-3.3 2.5-5.6 5.5-5.6s5.5 2.3 5.5 5.6" />
      <path d="M17.5 8v6M14.5 11h6" />
    </svg>
  );
}

export function LiveIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M8 12h1.5M12 9.5v5M15 12h1" />
    </svg>
  );
}

export function MessageIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 5.5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-4 3v-3H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z" />
      <path d="M7.5 10.5h9M7.5 13.5h6" />
    </svg>
  );
}

export function ProfileIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="8.5" r="3.8" />
      <path d="M4.5 20c.8-3.6 3.7-5.6 7.5-5.6s6.7 2 7.5 5.6" />
    </svg>
  );
}

export function UploadIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 16V4.5" />
      <path d="m7.5 9 4.5-4.5L16.5 9" />
      <path d="M5 15v3.5a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5V15" />
    </svg>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 20s-7.5-4.6-9-9.2C2 7.6 4 5 6.8 5c1.9 0 3.4 1 4.2 2.4C11.8 6 13.3 5 15.2 5 18 5 20 7.6 19 10.8c-1.5 4.6-7 9.2-7 9.2Z" />
    </svg>
  );
}

export function CommentIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M21 11.5a8 8 0 0 1-8 8H8l-4 2v-4.2A8 8 0 1 1 21 11.5Z" />
    </svg>
  );
}

export function ShareIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M13 5.5 20 12l-7 6.5v-3.8c-5 0-7.5 1.8-9 4 .3-6 3.5-9.5 9-9.9V5.5Z" />
    </svg>
  );
}

export function BookmarkIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.5 4h11a1 1 0 0 1 1 1v15l-6.5-4-6.5 4V5a1 1 0 0 1 1-1Z" />
    </svg>
  );
}

export function MusicIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M10 17V6l8-2v9" />
      <circle cx="7.5" cy="18" r="2.5" />
      <circle cx="17" cy="15" r="2.5" />
    </svg>
  );
}

export function MoreIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="5.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="12" cy="18.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function VerifiedBadge({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="12" r="10" fill="rgb(var(--aqua))" />
      <path d="m7.5 12.2 3 3 6-6.4" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GridIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" />
    </svg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10" />
    </svg>
  );
}

const registry = {
  home: HomeIcon,
  compass: CompassIcon,
  following: FollowingIcon,
  live: LiveIcon,
  message: MessageIcon,
  profile: ProfileIcon,
  upload: UploadIcon,
  heart: HeartIcon,
  comment: CommentIcon,
  share: ShareIcon,
  bookmark: BookmarkIcon,
  music: MusicIcon,
  more: MoreIcon,
  verified: VerifiedBadge,
  grid: GridIcon,
  lock: LockIcon,
  logo: TikTokLogo,
} as const;

export type IconName = keyof typeof registry;
export const iconRegistry = registry;
export const iconNames = Object.keys(registry) as IconName[];
