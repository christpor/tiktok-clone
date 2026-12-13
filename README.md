# tiktok-clone

An educational, non-affiliated frontend study of a short-video web app — built with Next.js, TypeScript, Tailwind CSS, Framer Motion, Lenis and Zustand.

> **Disclaimer:** This project is a UI/architecture study. It is **not affiliated with, endorsed by, or connected to TikTok or ByteDance.** All media are openly licensed demo clips; all icons are original recreations. There is no backend, no real accounts, no live feed and no uploaded content.

**Live demo:** https://tiktok-clone-por.vercel.app

**Repository:** https://github.com/christpor/tiktok-clone

---

## What is included

- **For You / Following** vertical snap-scroll feeds with in-view autoplay, like, comment, save, share, follow.
- **Explore** with Trending / Hashtags / Creators tabs and a suggested-accounts rail.
- **Search** with live results across videos and accounts.
- **Profile** routes (`/@handle`) with stats and Videos / Liked tabs.
- **Video detail** (`/@handle/video/:id`) with comments and action bar.
- **Upload**, **Messages**, **LIVE**, **Settings** interactive shells.
- **Login / Signup** with Zod validation (client-only, mock).
- **Hashtag** (`/tag/:tag`), **Sound** (`/music/:id`), **About**, **Legal**, custom **404**.
- Fully responsive at **375 / 768 / 1440** with a mobile drawer, bottom tab bar and `data-lenis-prevent` scroll isolation.

## Routes

`/` · `/foryou` · `/following` · `/explore` · `/search` · `/upload` · `/messages` · `/live` · `/settings` · `/login` · `/signup` · `/about` · `/legal/:doc` · `/tag/:tag` · `/music/:id` · `/@:handle` · `/@:handle/video/:id`

## Architecture

```
src/
  app/                 routes (App Router, static export)
  components/common/   Sidebar, Header, MobileDrawer, MobileTabBar, RightRail, AppFrame, Providers
  components/ui/       Button, Avatar, VideoCard, CommentSheet, VideoGrid, ActionBar, icons
  features/            feed, explore, search, profile, video, upload, messages, live, settings, auth
  data/                typed seed data (users, videos, comments, hashtags, threads, legal, routes)
  types/               Zod schemas + inferred types
  styles/              Tailwind entry + design tokens
  lib/                 store (Zustand), format helpers
public/assets/         videos, posters, avatars, covers (bundled demo media)
scripts/               fetch-assets.mjs, verify-routes.mjs
```

## Development

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm typecheck      # tsc --noEmit
pnpm build          # static export to out/
pnpm start          # serve out/ on :4173
pnpm verify         # Playwright: route status, 375/1440 overflow, emoji scan, screenshots
```

## Verification

`pnpm verify` builds nothing itself; run it after `pnpm build`. It discovers every exported route, loads each at 375px and 1440px, asserts HTTP < 400, no uncaught page errors, no horizontal overflow, scans `src/` for emojis, and captures screenshots to `.scratchpad/screens/`.

## Media credits

- `clip-1` — flower sample video, MDN interactive examples (CC0).
- `clip-2` `clip-3` — Sintel / Big Buck Bunny trailers, Blender Foundation (CC BY 3.0).
- `clip-4` `clip-5` — Big Buck Bunny 10s clips, Blender Foundation (CC BY 3.0), via test-videos.co.uk.
- Avatars — i.pravatar.cc placeholder portraits (demo only).
- Covers — Lorem Picsum (Unsplash-sourced) demo images.

TikTok's name and any third-party trademarks belong to their respective owners and are referenced only descriptively.

## License

Code released under the MIT License. Bundled media retain their original licenses (see Media credits).
