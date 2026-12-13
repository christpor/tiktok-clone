import { videoSchema, type Video } from "@/types/schemas";

const raw: Video[] = [
  { id: "v1", userId: "u1", src: "/assets/videos/clip-1.mp4", poster: "/assets/images/posters/poster-1.jpg", caption: "one take, no cuts, all vibes #dance #fyp", tags: ["dance", "fyp"], music: "original sound - Luna Rivera", likes: 128400, comments: 3120, shares: 8800, duration: "0:12" },
  { id: "v2", userId: "u2", src: "/assets/videos/clip-2.mp4", poster: "/assets/images/posters/poster-2.jpg", caption: "15-minute ramen that tastes like 3 hours #foodtok", tags: ["foodtok", "fyp"], music: "kitchen beat - kai.eats", likes: 84200, comments: 1890, shares: 5400, duration: "0:38" },
  { id: "v3", userId: "u4", src: "/assets/videos/clip-3.mp4", poster: "/assets/images/posters/poster-3.jpg", caption: "the cheapest way to see the coast this month #travel", tags: ["travel", "fyp"], music: "sunset drive - echo.sound", likes: 231000, comments: 4820, shares: 15200, duration: "0:44" },
  { id: "v4", userId: "u6", src: "/assets/videos/clip-4.mp4", poster: "/assets/images/posters/poster-4.jpg", caption: "5-minute kettlebell reset #fitness #fyp", tags: ["fitness", "fyp"], music: "pulse - juno.fit", likes: 61700, comments: 940, shares: 3100, duration: "0:19" },
  { id: "v5", userId: "u10", src: "/assets/videos/clip-5.mp4", poster: "/assets/images/posters/poster-5.jpg", caption: "thrift flip in under a minute #fashion", tags: ["fashion", "fyp"], music: "sew it - ivy.style", likes: 73300, comments: 2210, shares: 6700, duration: "0:31" },
  { id: "v6", userId: "u8", src: "/assets/videos/clip-1.mp4", poster: "/assets/images/posters/poster-1.jpg", caption: "ink wash timelapse, sound on #art", tags: ["art", "fyp"], music: "paper rain - mara.art", likes: 32200, comments: 760, shares: 1900, duration: "0:27" },
  { id: "v7", userId: "u12", src: "/assets/videos/clip-2.mp4", poster: "/assets/images/posters/poster-2.jpg", caption: "soundcheck before tonight's live #music", tags: ["music", "fyp"], music: "original sound - sora.live", likes: 298000, comments: 9100, shares: 22400, duration: "0:15" },
  { id: "v8", userId: "u3", src: "/assets/videos/clip-3.mp4", poster: "/assets/images/posters/poster-3.jpg", caption: "shipping a tiny app in one afternoon #dev", tags: ["dev", "fyp"], music: "lofi build - echo.sound", likes: 9640, comments: 410, shares: 620, duration: "0:22" },
  { id: "v9", userId: "u9", src: "/assets/videos/clip-4.mp4", poster: "/assets/images/posters/poster-4.jpg", caption: "broth secrets nobody tells you #foodtok", tags: ["foodtok", "fyp"], music: "steam - taro.cooks", likes: 40500, comments: 1320, shares: 2900, duration: "0:41" },
  { id: "v10", userId: "u5", src: "/assets/videos/clip-5.mp4", poster: "/assets/images/posters/poster-5.jpg", caption: "3 easing curves that fix everything #motion", tags: ["motion", "fyp"], music: "grid - pixel.pat", likes: 4520, comments: 180, shares: 340, duration: "0:18" },
  { id: "v11", userId: "u11", src: "/assets/videos/clip-1.mp4", poster: "/assets/images/posters/poster-1.jpg", caption: "new personal best, no commentary #gaming", tags: ["gaming", "fyp"], music: "arcade - rex.plays", likes: 51200, comments: 1500, shares: 4100, duration: "0:29" },
  { id: "v12", userId: "u1", src: "/assets/videos/clip-2.mp4", poster: "/assets/images/posters/poster-2.jpg", caption: "we learned this in 20 minutes #dance", tags: ["dance", "fyp"], music: "original sound - Luna Rivera", likes: 187000, comments: 5400, shares: 13100, duration: "0:24" },
];

export const videos: Video[] = videoSchema.array().parse(raw);
export const videosById = Object.fromEntries(videos.map((v) => [v.id, v]));
export const videosByUser = (userId: string): Video[] => videos.filter((v) => v.userId === userId);
export const videosByTag = (tag: string): Video[] => videos.filter((v) => v.tags.includes(tag));
