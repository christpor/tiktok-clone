import http from "node:http";
import path from "node:path";
import { readFile, readdir, stat, mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "out");
const SHOTS = path.join(ROOT, ".scratchpad", "screens");
const PORT = 4173;

const REQUIRED = [
  "/",
  "/foryou",
  "/following",
  "/explore",
  "/search",
  "/upload",
  "/messages",
  "/live",
  "/settings",
  "/login",
  "/signup",
  "/about",
  "/legal/privacy",
  "/legal/terms",
  "/tag/fyp",
  "/@luna.moves",
  "/@luna.moves/video/v1",
  "/music/v1",
];

const SCREEN_ROUTES = [
  "/foryou",
  "/following",
  "/explore",
  "/search",
  "/upload",
  "/messages",
  "/live",
  "/settings",
  "/login",
  "/signup",
  "/about",
  "/legal/privacy",
  "/tag/fyp",
  "/@luna.moves",
  "/@luna.moves/video/v1",
  "/music/v1",
  "/",
  "/nope-404",
];

const WIDTHS = [375, 768, 1440];
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

async function walk(dir, base = "") {
  const out = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    if (e.name.startsWith("_")) continue;
    const rel = path.posix.join(base, e.name);
    if (e.isDirectory()) {
      out.push(...(await walk(path.join(dir, e.name), rel)));
    } else if (e.name === "index.html") {
      out.push(base ? "/" + base : "/");
    }
  }
  return out;
}

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      try {
        let p = decodeURIComponent((req.url || "/").split("?")[0]);
        if (p.endsWith("/")) p += "index.html";
        let file = path.join(OUT, p);
        if (!file.startsWith(OUT)) {
          res.writeHead(403).end("forbidden");
          return;
        }
        let st = await stat(file).catch(() => null);
        if (st?.isDirectory()) {
          file = path.join(file, "index.html");
          st = await stat(file).catch(() => null);
        }
        if (!st) {
          const alt = file + ".html";
          const ast = await stat(alt).catch(() => null);
          if (ast) {
            file = alt;
            st = ast;
          }
        }
        if (!st) {
          const nf = path.join(OUT, "404.html");
          const body = await readFile(nf).catch(() => Buffer.from("Not found"));
          res.writeHead(404, { "content-type": MIME[".html"] }).end(body);
          return;
        }
        const body = await readFile(file);
        res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream" }).end(body);
      } catch {
        res.writeHead(500).end("error");
      }
    });
    server.listen(PORT, "127.0.0.1", () => resolve(server));
  });
}

async function emojiScan() {
  const exts = [".ts", ".tsx", ".css", ".mjs"];
  const bad = [];
  const re = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;
  async function scan(dir) {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const e of entries) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (["node_modules", ".next", "out", ".scratchpad"].includes(e.name)) continue;
        await scan(p);
      } else if (exts.some((x) => e.name.endsWith(x))) {
        const txt = await readFile(p, "utf8");
        const m = txt.match(re);
        if (m) bad.push(`${path.relative(ROOT, p)}: ${m[0]}`);
      }
    }
  }
  await scan(path.join(ROOT, "src"));
  return bad;
}

async function main() {
  await mkdir(SHOTS, { recursive: true });
  const routes = await walk(OUT, "");
  const set = new Set(routes);
  const failures = [];

  for (const r of REQUIRED) if (!set.has(r)) failures.push(`missing required static route: ${r}`);
  if (routes.length < 60) failures.push(`expected >=60 routes, found ${routes.length}`);

  const emoji = await emojiScan();
  for (const e of emoji) failures.push(`emoji found: ${e}`);

  const server = await startServer();
  const browser = await chromium.launch();
  const base = `http://127.0.0.1:${PORT}`;

  let checked = 0;
  for (const route of routes) {
    for (const width of [375, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      page.on("pageerror", (err) => errors.push(err.message));
      const resp = await page.goto(base + route, { waitUntil: "domcontentloaded", timeout: 15000 }).catch((e) => e);
      const status = resp && resp.status ? resp.status() : 0;
      if (status >= 400) failures.push(`${route} @${width} -> HTTP ${status}`);
      if (errors.length) failures.push(`${route} @${width} pageerror: ${errors[0].slice(0, 80)}`);
      const overflow = await page
        .evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        .catch(() => 0);
      if (overflow > 2) failures.push(`${route} @${width} horizontal overflow ${overflow}px`);
      await page.close();
      checked++;
    }
  }

  for (const route of SCREEN_ROUTES) {
    for (const width of WIDTHS) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.goto(base + route, { waitUntil: "domcontentloaded", timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(350);
      const slug = route === "/" ? "home" : route.replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "");
      const status = route.includes("404") ? "404" : "ok";
      await page.screenshot({ path: path.join(SHOTS, `${width}_${slug || "home"}_${status}.png`), fullPage: false });
      await page.close();
    }
  }

  // Vertical occlusion gate: feed cards must not hide content behind the fixed tab bar.
  const feeds = routes.filter((r) => r === "/" || r === "/foryou" || r === "/following");
  for (const route of feeds) {
    for (const width of [375, 768]) {
      const page = await browser.newPage({ viewport: { width, height: 844 } });
      await page.goto(base + route, { waitUntil: "domcontentloaded", timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(200);
      const m = await page.evaluate(() => {
        const art = document.querySelector(".snap-y article");
        const divs = art ? [...art.querySelectorAll("div")] : [];
        const caption = divs.find((d) => d.className.includes("bottom-4") && d.className.includes("left-4"));
        const rail = divs.find((d) => d.className.includes("bottom-4") && d.className.includes("right-3"));
        const tab = [...document.querySelectorAll("nav")].find((n) => n.getAttribute("aria-label") === "Mobile primary");
        const bottom = (el) => (el ? Math.round(el.getBoundingClientRect().bottom) : null);
        const top = (el) => (el ? Math.round(el.getBoundingClientRect().top) : null);
        return {
          vh: window.innerHeight,
          hasFeed: Boolean(art),
          articleBottom: bottom(art),
          captionBottom: bottom(caption),
          railBottom: bottom(rail),
          tabTop: top(tab),
        };
      });
      if (m.hasFeed) {
        const limit = m.tabTop != null ? m.tabTop : m.vh;
        if (m.articleBottom != null && m.articleBottom > m.vh + 2)
          failures.push(`${route} @${width} card bottom ${m.articleBottom} exceeds viewport ${m.vh}`);
        if (m.railBottom != null && m.railBottom > limit + 2)
          failures.push(`${route} @${width} action rail bottom ${m.railBottom} hidden behind bar (limit ${limit})`);
        if (m.captionBottom != null && m.captionBottom > limit + 2)
          failures.push(`${route} @${width} caption bottom ${m.captionBottom} hidden behind bar (limit ${limit})`);
      }
      await page.close();
    }
  }

  await browser.close();
  server.close();

  console.log(`routes discovered: ${routes.length}`);
  console.log(`route loads checked: ${checked}`);
  console.log(`screenshots: ${SCREEN_ROUTES.length * WIDTHS.length}`);
  console.log(`emoji in src: ${emoji.length}`);

  if (failures.length) {
    console.log("\nFAILURES:");
    for (const f of failures.slice(0, 40)) console.log(" - " + f);
    console.log(`\nTOTAL FAILURES: ${failures.length}`);
    process.exit(1);
  }
  console.log("\nVERIFY PASSED");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
