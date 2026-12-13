"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { currentUser } from "@/data/users";
import { useStore } from "@/lib/store";

function Toggle({ label, hint, defaultOn }: { label: string; hint: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(Boolean(defaultOn));
  return (
    <label className="flex items-start justify-between gap-4 border-b border-white/10 py-3 last:border-0">
      <span>
        <span className="block text-sm font-semibold">{label}</span>
        <span className="block text-xs text-muted">{hint}</span>
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setOn((v) => !v)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${on ? "bg-brand" : "bg-white/20"}`}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${on ? "left-[22px]" : "left-0.5"}`} />
      </button>
    </label>
  );
}

export function SettingsView() {
  const [saved, setSaved] = useState(false);
  const setAuthed = useStore((s) => s.setAuthed);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-24 pt-6 lg:px-8 lg:pb-8">
      <PageHeader title="Settings" subtitle="Account and privacy preferences (demo)." />

      <section className="mb-6 rounded-xl border border-white/10 bg-surface/50 p-4">
        <h2 className="mb-3 text-sm font-bold">Profile</h2>
        <div className="flex items-center gap-4">
          <Avatar src={currentUser.avatar} alt={currentUser.displayName} size="lg" />
          <div>
            <p className="text-sm font-semibold">{currentUser.displayName}</p>
            <p className="text-xs text-muted">@{currentUser.handle}</p>
          </div>
          <Button variant="outline" size="sm" className="ml-auto">Change photo</Button>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-sm">
            <span className="mb-1 block font-semibold">Display name</span>
            <input defaultValue={currentUser.displayName} className="h-9 w-full rounded-md border border-white/15 bg-transparent px-3 outline-none focus:border-white/40" />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-semibold">Username</span>
            <input defaultValue={currentUser.handle} className="h-9 w-full rounded-md border border-white/15 bg-transparent px-3 outline-none focus:border-white/40" />
          </label>
          <label className="text-sm sm:col-span-2">
            <span className="mb-1 block font-semibold">Bio</span>
            <textarea defaultValue={currentUser.bio} rows={2} className="w-full resize-none rounded-md border border-white/15 bg-transparent px-3 py-2 outline-none focus:border-white/40" />
          </label>
        </div>
      </section>

      <section className="mb-6 rounded-xl border border-white/10 bg-surface/50 p-4">
        <h2 className="mb-1 text-sm font-bold">Privacy</h2>
        <Toggle label="Private account" hint="Only approved followers can see your videos." />
        <Toggle label="Comments" hint="Allow comments on your videos." defaultOn />
        <Toggle label="Message requests" hint="Filter messages from people you don't follow." defaultOn />
        <Toggle label="Push notifications" hint="Get notified about likes, comments and follows." defaultOn />
      </section>

      <section className="mb-6 rounded-xl border border-white/10 bg-surface/50 p-4">
        <h2 className="mb-1 text-sm font-bold">Appearance</h2>
        <p className="text-xs text-muted">This educational build ships a dark interface. Light theme is planned.</p>
      </section>

      <div className="flex items-center gap-3">
        <Button
          variant="brand"
          onClick={() => {
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
          }}
        >
          Save changes
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            setAuthed(false);
          }}
        >
          Log out
        </Button>
        {saved && <span role="status" className="text-sm text-emerald-400">Saved (demo only).</span>}
      </div>
    </div>
  );
}
