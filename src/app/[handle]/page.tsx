import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { users } from "@/data/users";
import { ProfileView } from "@/features/profile/ProfileView";

export function generateStaticParams() {
  return users.map((u) => ({ handle: `@${u.handle}` }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle: raw } = await params;
  const handle = decodeURIComponent(raw).replace(/^@/, "");
  const user = users.find((u) => u.handle === handle);
  return { title: user ? `${user.displayName} (@${user.handle})` : "Profile" };
}

export default async function ProfilePage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle: raw } = await params;
  const handle = decodeURIComponent(raw).replace(/^@/, "");
  const user = users.find((u) => u.handle === handle);
  if (!user) notFound();
  return <ProfileView user={user} />;
}
