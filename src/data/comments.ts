import { commentSchema, type Comment } from "@/types/schemas";

const raw: Comment[] = [
  { id: "c1", videoId: "v1", userId: "u4", text: "the footwork at 0:06 is unreal", likes: 4200, createdAt: "2h" },
  { id: "c2", videoId: "v1", userId: "u12", text: "teach us the last eight count please", likes: 1880, createdAt: "2h" },
  { id: "c3", videoId: "v1", userId: "u6", text: "warm-up routine when?", likes: 640, createdAt: "1h" },
  { id: "c4", videoId: "v2", userId: "u9", text: "the broth hack actually works", likes: 2100, createdAt: "3h" },
  { id: "c5", videoId: "v2", userId: "u10", text: "making this tonight", likes: 920, createdAt: "2h" },
  { id: "c6", videoId: "v3", userId: "u4", text: "saving this for the weekend", likes: 3300, createdAt: "5h" },
  { id: "c7", videoId: "v4", userId: "u1", text: "did this before class, legs are jelly", likes: 1100, createdAt: "1h" },
  { id: "c8", videoId: "v5", userId: "u8", text: "the before/after is wild", likes: 1500, createdAt: "4h" },
  { id: "c9", videoId: "v7", userId: "u2", text: "voice gave me chills", likes: 8900, createdAt: "30m" },
  { id: "c10", videoId: "v9", userId: "u3", text: "writing this down immediately", likes: 700, createdAt: "6h" },
];

export const comments: Comment[] = commentSchema.array().parse(raw);
export const commentsByVideo = (videoId: string): Comment[] =>
  comments.filter((c) => c.videoId === videoId);
