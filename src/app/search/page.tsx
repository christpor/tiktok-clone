import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchView } from "@/features/search/SearchView";

export const metadata: Metadata = { title: "Search" };

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-muted">Loading search…</div>}>
      <SearchView />
    </Suspense>
  );
}
