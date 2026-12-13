import type { Metadata } from "next";
import { AuthView } from "@/features/auth/AuthView";

export const metadata: Metadata = { title: "Sign up" };
export default function SignupPage() {
  return <AuthView mode="signup" />;
}
