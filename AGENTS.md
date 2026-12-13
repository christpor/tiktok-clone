# tiktok-clone — Agent Router

Ponytail Mode ON: Deletion > Modification > Addition. Do not write abstractions or boilerplate unless explicitly requested. Stop at the lowest rung.

## Load order

1. Read `context/AGENT.md` (project brain: state, tasks, key files, commands).
2. Run the git check: `git status --short && git log -n 3 --oneline`.
3. Show a short plan in one block, then wait for GO before changing files.

## Rules

- One package, Tier 1 context. Do not add architecture docs or new frameworks.
- Never push to `master` or run `vercel --prod` without explicit GO.
- Proof before done: `pnpm typecheck && pnpm build && pnpm verify` (report real output).
- Reuse `src/lib` and `src/data` before writing new helpers.
- No emojis in code or docs. No secrets. No `any` or `@ts-ignore`.

## Self-heal

If a Compacting/Compressing system message appears, re-read `context/AGENT.md` before acting.

## Pointers

- Live: https://tiktok-clone-por.vercel.app
- Repo: https://github.com/christpor/tiktok-clone
- Deep reference: `scripts/verify-routes.mjs`, `README.md`
