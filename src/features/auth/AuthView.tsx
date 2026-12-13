"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { iconRegistry } from "@/components/ui/icons";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/lib/store";

const loginSchema = z.object({
  identity: z.string().min(3, "Enter your email or username"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const signupSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters").regex(/^[a-zA-Z0-9._]+$/, "Letters, numbers, dot and underscore only"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export function AuthView({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const setAuthed = useStore((s) => s.setAuthed);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const schema = mode === "login" ? loginSchema : signupSchema;
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setDone(true);
    setAuthed(true);
    setTimeout(() => router.push("/foryou"), 700);
  };

  const field = "h-11 w-full rounded-md border border-white/15 bg-white/5 px-3 text-sm outline-none focus:border-white/40";

  return (
    <div className="mx-auto flex w-full max-w-md flex-col px-4 pb-24 pt-8 lg:pb-8">
      <div className="mb-6 flex flex-col items-center gap-2 text-center">
        <span className="text-brand"><iconRegistry.logo size={40} /></span>
        <h1 className="text-2xl font-extrabold tracking-tight">
          {mode === "login" ? "Log in to TikTok Clone" : "Sign up for TikTok Clone"}
        </h1>
        <p className="text-sm text-muted">Educational demo · no real account is created</p>
      </div>

      <form onSubmit={submit} className="flex flex-col gap-3" noValidate>
        {mode === "signup" && (
          <div>
            <label htmlFor="username" className="sr-only">Username</label>
            <input id="username" name="username" placeholder="Username" className={field} autoComplete="username" />
            {errors.username && <p className="mt-1 text-xs text-brand">{errors.username}</p>}
          </div>
        )}
        {mode === "signup" && (
          <div>
            <label htmlFor="email" className="sr-only">Email</label>
            <input id="email" name="email" type="email" placeholder="Email" className={field} autoComplete="email" />
            {errors.email && <p className="mt-1 text-xs text-brand">{errors.email}</p>}
          </div>
        )}
        {mode === "login" && (
          <div>
            <label htmlFor="identity" className="sr-only">Email or username</label>
            <input id="identity" name="identity" placeholder="Email or username" className={field} autoComplete="username" />
            {errors.identity && <p className="mt-1 text-xs text-brand">{errors.identity}</p>}
          </div>
        )}
        <div>
          <label htmlFor="password" className="sr-only">Password</label>
          <input id="password" name="password" type="password" placeholder="Password" className={field} autoComplete={mode === "login" ? "current-password" : "new-password"} />
          {errors.password && <p className="mt-1 text-xs text-brand">{errors.password}</p>}
        </div>

        <Button type="submit" variant="brand" size="lg" className="mt-1">
          {mode === "login" ? "Log in" : "Sign up"}
        </Button>
        {done && <p role="status" className="text-center text-sm text-emerald-400">Welcome! Redirecting…</p>}
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-white/10" /> or <span className="h-px flex-1 bg-white/10" />
      </div>

      <div className="flex flex-col gap-2">
        {["Continue with Google", "Continue with Apple", "Continue with Facebook"].map((label) => (
          <Button key={label} type="button" variant="outline" size="lg" onClick={() => setAuthed(true)}>
            {label}
          </Button>
        ))}
      </div>

      <p className="mt-6 text-center text-sm text-muted">
        {mode === "login" ? (
          <>Don&apos;t have an account? <Link href="/signup" className="font-semibold text-white hover:underline">Sign up</Link></>
        ) : (
          <>Already have an account? <Link href="/login" className="font-semibold text-white hover:underline">Log in</Link></>
        )}
      </p>
      <p className="mt-3 text-center text-[11px] text-muted">
        By continuing you agree to this demo&apos;s <Link href="/legal/terms" className="underline">Terms</Link> and{" "}
        <Link href="/legal/privacy" className="underline">Privacy Policy</Link>. Not affiliated with TikTok.
      </p>
    </div>
  );
}
