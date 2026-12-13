import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const root = process.cwd();
const VIDEOS = path.join(root, "public/assets/videos");
const IMAGES = path.join(root, "public/assets/images");
const AVATARS = path.join(IMAGES, "avatars");
const COVERS = path.join(IMAGES, "covers");
const POSTERS = path.join(IMAGES, "posters");

for (const d of [VIDEOS, IMAGES, AVATARS, COVERS, POSTERS]) await mkdir(d, { recursive: true });

const UA = "Mozilla/5.0 (compatible; educational-demo-fetcher)";

async function download(url, dest, label) {
  try {
    const r = await fetch(url, { headers: { "user-agent": UA }, redirect: "follow" });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length < 1024) throw new Error(`too small (${buf.length}b)`);
    await writeFile(dest, buf);
    console.log(`ok   ${label} (${(buf.length / 1024).toFixed(0)}kb)`);
    return true;
  } catch (e) {
    console.log(`MISS ${label}: ${e.message}`);
    return false;
  }
}

function ff(args) {
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args], { stdio: "inherit" });
}

const clips = [
  ["clip-1.mp4", "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"],
  ["clip-2.mp4", "https://media.w3.org/2010/05/sintel/trailer.mp4"],
  ["clip-3.mp4", "https://media.w3.org/2010/05/bunny/trailer.mp4"],
  ["clip-4.mp4", "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4"],
  ["clip-5.mp4", "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4"],
];

for (const [local, url] of clips) {
  const dest = path.join(VIDEOS, local);
  const ok = await download(url, dest, local);
  if (!ok) {
    const reuse = path.join(VIDEOS, "clip-4.mp4");
    if (existsSync(reuse) && local !== "clip-4.mp4") {
      execFileSync("cp", [reuse, dest]);
      console.log(`copy ${local} (reuse clip-4)`);
    } else {
      ff(["-f", "lavfi", "-i", "testsrc2=size=720x1280:rate=30:duration=6", "-pix_fmt", "yuv420p", dest]);
      console.log(`gen  ${local} (testsrc fallback)`);
    }
  }
}

for (let i = 1; i <= 5; i++) {
  const src = path.join(VIDEOS, `clip-${i}.mp4`);
  if (!existsSync(src)) continue;
  const out = path.join(POSTERS, `poster-${i}.jpg`);
  try {
    ff(["-ss", "1", "-i", src, "-frames:v", "1", "-vf", "scale=540:-1", out]);
    console.log(`post poster-${i}.jpg`);
  } catch {
    ff(["-f", "lavfi", "-i", "gradients=s=540x960:c0=0x25f4ee:c1=0xfe2c55", "-frames:v", "1", out]);
  }
}

for (let i = 1; i <= 12; i++) {
  const dest = path.join(AVATARS, `avatar-${String(i).padStart(2, "0")}.jpg`);
  const ok = await download(`https://i.pravatar.cc/160?img=${i}`, dest, `avatar-${i}`);
  if (!ok) {
    ff(["-f", "lavfi", "-i", "gradients=s=160x160:c0=0x25f4ee:c1=0xfe2c55", "-frames:v", "1", dest]);
  }
}

const seeds = ["reels", "dance", "food", "travel", "comedy", "fashion", "fitness", "music"];
for (let i = 0; i < seeds.length; i++) {
  const dest = path.join(COVERS, `cover-${String(i + 1).padStart(2, "0")}.jpg`);
  const ok = await download(
    `https://picsum.photos/seed/tiktok-${seeds[i]}/600/800`,
    dest,
    `cover-${seeds[i]}`,
  );
  if (!ok) {
    ff(["-f", "lavfi", "-i", "gradients=s=600x800:c0=0x25f4ee:c1=0xfe2c55:x0=0:y0=0:x1=600:y1=800", "-frames:v", "1", dest]);
  }
}

console.log("assets done");
