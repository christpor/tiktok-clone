"use client";

import { useState } from "react";
import { UploadCloud, Film, X } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";

export function UploadView() {
  const [file, setFile] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [posted, setPosted] = useState(false);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-24 pt-6 lg:px-8 lg:pb-8">
      <PageHeader title="Upload video" subtitle="Client-only demo — nothing is uploaded to a server." />

      <div className="rounded-xl border border-white/10 bg-surface/50 p-4">
        <div className="grid gap-4 md:grid-cols-[220px_1fr]">
          <label className="flex aspect-[9/16] cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-white/20 bg-black/30 p-4 text-center text-sm text-muted hover:border-white/40">
            <UploadCloud size={28} />
            <span>{file ? "Selected" : "Select or drop a video"}</span>
            <span className="text-[11px]">MP4 / WebM · demo only</span>
            <input
              type="file"
              accept="video/mp4,video/webm"
              className="hidden"
              onChange={(e) => setFile(e.target.files?.[0]?.name ?? null)}
            />
          </label>

          <div className="flex flex-col gap-3">
            <div>
              <label htmlFor="caption" className="mb-1 block text-sm font-semibold">Caption</label>
              <textarea
                id="caption"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                rows={4}
                maxLength={150}
                placeholder="Describe your video #fyp"
                className="w-full resize-none rounded-md border border-white/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-white/40"
              />
              <p className="mt-1 text-right text-[11px] text-muted">{caption.length}/150</p>
            </div>

            <div>
              <label htmlFor="cover" className="mb-1 block text-sm font-semibold">Cover</label>
              <div className="flex items-center gap-2 rounded-md border border-white/15 px-3 py-2 text-sm text-muted">
                <Film size={16} /> Auto-generated from your upload
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="h-4 w-4 accent-[rgb(var(--brand))]" defaultChecked />
                Allow comments
              </label>
            </div>

            <div className="mt-auto flex items-center justify-end gap-2 pt-2">
              <Button
                variant="soft"
                onClick={() => {
                  setFile(null);
                  setCaption("");
                  setPosted(false);
                }}
              >
                Discard
              </Button>
              <Button
                variant="brand"
                onClick={() => {
                  setPosted(true);
                  setTimeout(() => setPosted(false), 2200);
                }}
                disabled={!file || caption.trim().length === 0}
              >
                Post
              </Button>
            </div>
            {posted && (
              <p role="status" className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">
                Demo post simulated. No file left your browser.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2 rounded-lg border border-white/10 bg-surface/40 p-3 text-xs text-muted">
        <X size={14} className="mt-0.5 shrink-0" />
        <span>This clone intentionally has no upload backend. The control demonstrates the interface only.</span>
      </div>
    </div>
  );
}
