import { notificationSchema, type Notification } from "@/types/schemas";

const raw: Notification[] = [
  { id: "n1", type: "like", userId: "u12", text: "liked your video", time: "2m", unread: true },
  { id: "n2", type: "comment", userId: "u4", text: "commented: the footwork is unreal", time: "18m", unread: true },
  { id: "n3", type: "follow", userId: "u6", text: "started following you", time: "1h", unread: true },
  { id: "n4", type: "mention", userId: "u2", text: "mentioned you in a comment", time: "4h", unread: false },
  { id: "n5", type: "like", userId: "u10", text: "and 214 others liked your video", time: "6h", unread: false },
  { id: "n6", type: "comment", userId: "u9", text: "replied to your comment", time: "9h", unread: false },
  { id: "n7", type: "follow", userId: "u3", text: "started following you", time: "1d", unread: false },
  { id: "n8", type: "mention", userId: "u8", text: "mentioned you in a video", time: "2d", unread: false },
];

export const notifications: Notification[] = notificationSchema.array().parse(raw);
