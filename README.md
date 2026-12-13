# tiktok-clone

A frontend study of a short video site. Built with Next.js, TypeScript and Tailwind CSS. It is a UI clone made for learning, not a product.

This project is not affiliated with TikTok or ByteDance. There is no backend, no database and no real accounts. All videos are free demo clips. Likes, follows and comments are mock data that live in your browser.

- Live demo: https://tiktok-clone-por.vercel.app
- Source: https://github.com/christpor/tiktok-clone

## Install and run

<details>
<summary>Run locally with pnpm (recommended)</summary>

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

</details>

<details>
<summary>Build a static site</summary>

```bash
pnpm build     # writes static files to out/
pnpm start     # serves out/ on port 4173
```

The app is exported as static HTML, so it can be hosted anywhere.

</details>

<details>
<summary>Check it before you trust it</summary>

```bash
pnpm typecheck   # TypeScript, strict mode
pnpm verify      # loads every route at phone and desktop size
```

`pnpm verify` needs `pnpm build` to run first. It fails if any route returns an error, if the page scrolls sideways, if the feed hides content behind the bottom bar, or if an emoji sneaks into the source.

</details>

## Why it exists

1. **Problem:** a full height video feed is easy to break on phones. The card can sit under the top bar and the bottom tab bar, so the share button and caption get cut off. **Fix:** the feed height subtracts the header, the tab bar and the phone safe area, and the card fills exactly that space. See `./src/components/ui/Feed.tsx` and `./src/components/ui/VideoCard.tsx`.
2. **Problem:** a fake feed still needs to feel alive. **Fix:** each video autoplays only when it is mostly on screen, using an IntersectionObserver, and pauses when it leaves. See `./src/components/ui/VideoCard.tsx`.
3. **Problem:** likes, saves and follows need to update across the whole app with no backend. **Fix:** one small Zustand store holds the state, and every screen reads from it. See `./src/lib/store.ts`.
4. **Problem:** bad data should fail early, not crash the page. **Fix:** all seed data is checked with Zod schemas, and every dynamic route is generated at build time. See `./src/types/schemas.ts` and `./src/app`.

## Reference

- [src/app](./src/app) - all routes (App Router, static export)
- [src/components/common](./src/components/common) - sidebar, header, mobile drawer, tab bar, right rail
- [src/components/ui](./src/components/ui) - video card, feed, comment sheet, buttons, icons
- [src/features](./src/features) - explore, search, profile, video, upload, messages, live, settings, auth
- [src/data](./src/data) - typed seed data for users, videos, comments, hashtags and more
- [src/lib/store.ts](./src/lib/store.ts) - client state
- [scripts/verify-routes.mjs](./scripts/verify-routes.mjs) - route, overflow and occlusion check
- [scripts/fetch-assets.mjs](./scripts/fetch-assets.mjs) - downloads the demo media into public/assets

## Routes

`/` `/foryou` `/following` `/explore` `/search` `/upload` `/messages` `/live` `/settings` `/login` `/signup` `/about` `/legal/:doc` `/tag/:tag` `/music/:id` `/@:handle` `/@:handle/video/:id`

## Media

The demo videos and images in `./public/assets` come from free sources: MDN sample clips (CC0), Blender Foundation trailers (CC BY 3.0) and placeholder avatar and cover services. They are here only to make the UI look real.

## License

Released under the [MIT License](./LICENSE). Bundled media keep their own licenses, listed above.
