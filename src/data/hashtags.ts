import { hashtagSchema, type Hashtag } from "@/types/schemas";

const raw: Hashtag[] = [
  { id: "h1", name: "fyp", views: "1.2T", cover: "/assets/images/covers/cover-01.jpg", posts: 9800000 },
  { id: "h2", name: "dance", views: "842.1B", cover: "/assets/images/covers/cover-02.jpg", posts: 4210000 },
  { id: "h3", name: "foodtok", views: "119.4B", cover: "/assets/images/covers/cover-03.jpg", posts: 1890000 },
  { id: "h4", name: "travel", views: "301.7B", cover: "/assets/images/covers/cover-04.jpg", posts: 2650000 },
  { id: "h5", name: "comedy", views: "600.2B", cover: "/assets/images/covers/cover-05.jpg", posts: 3380000 },
  { id: "h6", name: "fashion", views: "210.8B", cover: "/assets/images/covers/cover-06.jpg", posts: 1570000 },
  { id: "h7", name: "fitness", views: "98.3B", cover: "/assets/images/covers/cover-07.jpg", posts: 1240000 },
  { id: "h8", name: "music", views: "512.6B", cover: "/assets/images/covers/cover-08.jpg", posts: 4120000 },
];

export const hashtags: Hashtag[] = hashtagSchema.array().parse(raw);
export const hashtagByName = Object.fromEntries(hashtags.map((h) => [h.name, h]));
