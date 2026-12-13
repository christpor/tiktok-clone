import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { legalDocs, legalBySlug } from "@/data/legal";

export function generateStaticParams() {
  return legalDocs.map((d) => ({ doc: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }): Promise<Metadata> {
  const { doc } = await params;
  const d = legalBySlug[doc];
  return { title: d ? d.title : "Legal" };
}

export default async function LegalPage({ params }: { params: Promise<{ doc: string }> }) {
  const { doc } = await params;
  const d = legalBySlug[doc];
  if (!d) notFound();

  return (
    <div className="mx-auto grid w-full max-w-4xl gap-8 px-4 pb-24 pt-6 lg:grid-cols-[180px_1fr] lg:px-8 lg:pb-8">
      <nav aria-label="Legal documents" className="h-fit min-w-0 lg:sticky lg:top-20">
        <ul className="flex max-w-full gap-2 overflow-x-auto pb-1 lg:flex-col">
          {legalDocs.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/legal/${item.slug}`}
                className={`block whitespace-nowrap rounded-md px-3 py-2 text-sm ${
                  item.slug === d.slug ? "bg-white/10 font-semibold" : "text-muted hover:bg-white/5"
                }`}
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <article className="min-w-0">
        <h1 className="text-2xl font-extrabold tracking-tight">{d.title}</h1>
        <p className="mt-1 text-xs text-muted">Last updated {d.updated} · educational demo</p>
        <div className="mt-6 flex flex-col gap-5">
          {d.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-base font-bold">{s.heading}</h2>
              <p className="mt-1 text-sm leading-relaxed text-white/80">{s.body}</p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
