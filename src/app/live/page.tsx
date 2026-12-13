import type { Metadata } from "next";
import { LiveView } from "@/features/live/LiveView";

export const metadata: Metadata = { title: "LIVE" };
export default function LivePage() {
  return <LiveView />;
}
