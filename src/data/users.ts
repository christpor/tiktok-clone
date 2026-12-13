import { userSchema, type User } from "@/types/schemas";

const raw: User[] = [
  { id: "u1", handle: "luna.moves", displayName: "Luna Rivera", avatar: "/assets/images/avatars/avatar-01.jpg", bio: "Dance reels & late-night choreo. Phnom Penh born.", followers: 1284000, following: 312, likes: 48200000, verified: true },
  { id: "u2", handle: "kai.eats", displayName: "Kai Nakamura", avatar: "/assets/images/avatars/avatar-02.jpg", bio: "60-second recipes. If it fits in a wok, I'll cook it.", followers: 842000, following: 88, likes: 19400000, verified: true },
  { id: "u3", handle: "dev.dan", displayName: "Daniel Okafor", avatar: "/assets/images/avatars/avatar-03.jpg", bio: "Building small tools in public. Coffee-dependent.", followers: 96400, following: 540, likes: 2100000, verified: false },
  { id: "u4", handle: "nori.travels", displayName: "Nori Tan", avatar: "/assets/images/avatars/avatar-04.jpg", bio: "Slow travel, cheap flights, street food maps.", followers: 2310000, following: 1200, likes: 91200000, verified: true },
  { id: "u5", handle: "pixel.pat", displayName: "Pat Moreno", avatar: "/assets/images/avatars/avatar-05.jpg", bio: "Motion design experiments every day.", followers: 45200, following: 210, likes: 880000, verified: false },
  { id: "u6", handle: "juno.fit", displayName: "Juno Park", avatar: "/assets/images/avatars/avatar-06.jpg", bio: "Kettlebell basics + mobility. No shortcuts.", followers: 617000, following: 145, likes: 16800000, verified: true },
  { id: "u7", handle: "echo.sound", displayName: "Echo Lin", avatar: "/assets/images/avatars/avatar-07.jpg", bio: "Ambient loops and field recordings.", followers: 189000, following: 76, likes: 4200000, verified: false },
  { id: "u8", handle: "mara.art", displayName: "Mara Sokol", avatar: "/assets/images/avatars/avatar-08.jpg", bio: "Ink, watercolor, and too many sketchbooks.", followers: 322000, following: 401, likes: 7600000, verified: true },
  { id: "u9", handle: "taro.cooks", displayName: "Taro Ishii", avatar: "/assets/images/avatars/avatar-09.jpg", bio: "Ramen, broths, and kitchen chaos.", followers: 405000, following: 130, likes: 11900000, verified: false },
  { id: "u10", handle: "ivy.style", displayName: "Ivy Chen", avatar: "/assets/images/avatars/avatar-10.jpg", bio: "Thrift flips and fit checks.", followers: 733000, following: 990, likes: 22400000, verified: true },
  { id: "u11", handle: "rex.plays", displayName: "Rex Delgado", avatar: "/assets/images/avatars/avatar-11.jpg", bio: "Games, speedruns, and bad jokes.", followers: 512000, following: 66, likes: 15300000, verified: false },
  { id: "u12", handle: "sora.live", displayName: "Sora Kim", avatar: "/assets/images/avatars/avatar-12.jpg", bio: "Live streams, covers, and coffee chats.", followers: 2980000, following: 2100, likes: 128000000, verified: true },
];

export const users: User[] = userSchema.array().parse(raw);
export const usersById = Object.fromEntries(users.map((u) => [u.id, u]));
export const userByHandle = Object.fromEntries(users.map((u) => [u.handle, u]));
export const currentUser = users[0];
