<!-- agent-gate: on -->
# TODO — tiktok-clone

- [x] T0: recon + scaffold | file: package.json | verify: `test -d src/app`
- [x] T1: config + tokens | file: tailwind.config.ts,src/styles/globals.css | verify: `pnpm exec tsc --noEmit`
- [x] T2: app shell + icons | file: src/components/common/AppFrame.tsx,src/components/ui/icons.tsx | verify: `pnpm build`
- [x] T3: Zod types + seed data | file: src/types/schemas.ts,src/data/videos.ts | verify: `pnpm exec tsc --noEmit`
- [x] T4: For You feed | file: src/components/ui/Feed.tsx,src/components/ui/VideoCard.tsx | verify: `pnpm build`
- [x] T5: Following/Explore/Search | file: src/features/explore,src/features/search | verify: `pnpm build`
- [x] T6: Profile + Video detail | file: src/features/profile,src/features/video | verify: `pnpm build`
- [x] T7: Upload/Messages/Live/Settings | file: src/features/{upload,messages,live,settings} | verify: `pnpm build`
- [x] T8: Auth login/signup | file: src/features/auth/AuthView.tsx | verify: `pnpm build`
- [x] T9: static + tag/music + 404 | file: src/app/tag,src/app/music,src/app/not-found.tsx | verify: `pnpm build`
- [x] T10: motion pass (Lenis/transitions) | file: src/components/common/Providers.tsx | verify: `pnpm build`
- [x] T11: responsive + a11y parity | file: src/components/common/MobileDrawer.tsx | verify: `node scripts/verify-routes.mjs`
- [x] T12: deploy Vercel + push public repo | file: README.md | verify: `gh repo view christpor/tiktok-clone --json visibility -q .visibility | grep -q PUBLIC` — live https://tiktok-clone-por.vercel.app (16 routes 200, /@handle 404 gate ok)
- [x] T13: fix mobile feed clipping behind tab bar + gate | file: src/components/ui/Feed.tsx,src/components/ui/VideoCard.tsx,scripts/verify-routes.mjs | verify: `pnpm verify` — live 390x844 card bottom 788 = tab top, rail/caption 772 (16px clear)

