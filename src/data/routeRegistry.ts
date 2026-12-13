import { users } from "@/data/users";
import { videos } from "@/data/videos";
import { hashtags } from "@/data/hashtags";
import { legalDocs } from "@/data/legal";

export const staticRoutes: string[] = [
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
];

export const dynamicRoutes: string[] = [
  ...users.map((u) => `/@${u.handle}`),
  ...videos.map((v) => {
    const author = users.find((u) => u.id === v.userId)!;
    return `/@${author.handle}/video/${v.id}`;
  }),
  ...hashtags.map((h) => `/tag/${h.name}`),
  ...legalDocs.map((d) => `/legal/${d.slug}`),
];

export const allRoutes: string[] = [...staticRoutes, ...dynamicRoutes];
