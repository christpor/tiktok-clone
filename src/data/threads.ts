import { threadSchema, type Thread } from "@/types/schemas";

const raw: Thread[] = [
  { id: "t1", userId: "u12", lastMessage: "going live in 10, join?", unread: 2, time: "now", online: true },
  { id: "t2", userId: "u1", lastMessage: "sent you the choreo notes", unread: 0, time: "12m", online: true },
  { id: "t3", userId: "u2", lastMessage: "recipe is in the caption now", unread: 1, time: "1h", online: false },
  { id: "t4", userId: "u4", lastMessage: "flight was 40 dollars lol", unread: 0, time: "3h", online: false },
  { id: "t5", userId: "u6", lastMessage: "mobility routine tomorrow?", unread: 0, time: "5h", online: true },
  { id: "t6", userId: "u8", lastMessage: "the ink finally dried", unread: 0, time: "1d", online: false },
  { id: "t7", userId: "u10", lastMessage: "thrift haul part two soon", unread: 0, time: "1d", online: false },
  { id: "t8", userId: "u11", lastMessage: "clip that run for me", unread: 0, time: "2d", online: false },
];

export const threads: Thread[] = threadSchema.array().parse(raw);
