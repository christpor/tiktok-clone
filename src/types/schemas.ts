import { z } from "zod";

export const userSchema = z.object({
  id: z.string(),
  handle: z.string(),
  displayName: z.string(),
  avatar: z.string(),
  bio: z.string(),
  followers: z.number(),
  following: z.number(),
  likes: z.number(),
  verified: z.boolean(),
});

export const videoSchema = z.object({
  id: z.string(),
  userId: z.string(),
  src: z.string(),
  poster: z.string(),
  caption: z.string(),
  tags: z.array(z.string()),
  music: z.string(),
  likes: z.number(),
  comments: z.number(),
  shares: z.number(),
  duration: z.string(),
});

export const commentSchema = z.object({
  id: z.string(),
  videoId: z.string(),
  userId: z.string(),
  text: z.string(),
  likes: z.number(),
  createdAt: z.string(),
});

export const hashtagSchema = z.object({
  id: z.string(),
  name: z.string(),
  views: z.string(),
  cover: z.string(),
  posts: z.number(),
});

export const threadSchema = z.object({
  id: z.string(),
  userId: z.string(),
  lastMessage: z.string(),
  unread: z.number(),
  time: z.string(),
  online: z.boolean(),
});

export const notificationSchema = z.object({
  id: z.string(),
  type: z.enum(["like", "comment", "follow", "mention"]),
  userId: z.string(),
  text: z.string(),
  time: z.string(),
  unread: z.boolean(),
});

export const legalDocSchema = z.object({
  slug: z.string(),
  title: z.string(),
  updated: z.string(),
  sections: z.array(z.object({ heading: z.string(), body: z.string() })),
});

export type User = z.infer<typeof userSchema>;
export type Video = z.infer<typeof videoSchema>;
export type Comment = z.infer<typeof commentSchema>;
export type Hashtag = z.infer<typeof hashtagSchema>;
export type Thread = z.infer<typeof threadSchema>;
export type Notification = z.infer<typeof notificationSchema>;
export type LegalDoc = z.infer<typeof legalDocSchema>;
