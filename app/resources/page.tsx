import type { Metadata } from "next";
import Link from "next/link";
import { resources } from "@/lib/resources";
import { site } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Creator Resources | Practical Guides for Content Creators",
  description: "Read practical guides on social captions, YouTube thumbnails, short-form video editing and image optimization from CreatorKit.",
  alternates: { canonical: `${site.url.replace(/\/+$/, "")}/resources` },
  openGraph: {
    siteName: site.name,
    title: "Creator Resources | CreatorKit",
    description: "Practical, clearly explained guides for everyday creator workflows.",
    url: `${site.url.replace(/\/+$/, "")}/resources`,
    type: "website",
  },
};

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-400">
        <Link href="/" className="hover:text-amber-400">Home</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page" className="text-slate-200">Resources</span>
      </nav>
      <header className="mb-10">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-400">CreatorKit Learning Hub</p>
        <h1 className="text-4xl font-extrabold text-white">Practical Creator Resources</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          Clear, practical guides for planning content, preparing visuals and improving everyday creator workflows.
          Each guide is written for general educational use and includes references for further reading.
        </p>
      </header>
      <div className="grid gap-5">
        {resources.map((article) => (
          <article key={article.slug} className="rounded-2xl border border-amber-400/20 bg-slate-900 p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-400">Creator guide · Updated {article.updated}</p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              <Link href={`/resources/${article.slug}`} className="hover:text-amber-300">{article.title}</Link>
            </h2>
            <p className="mt-3 leading-7 text-slate-300">{article.description}</p>
            <Link href={`/resources/${article.slug}`} className="mt-4 inline-block font-semibold text-amber-400 hover:text-amber-300">Read the guide →</Link>
          </article>
        ))}
      </div>
      <p className="mt-10 text-sm leading-6 text-slate-500">
        Editorial publisher: CreatorKit, a product by MZ Digital Marketing. See our
        <Link href="/editorial-policy" className="ml-1 text-amber-400 underline">editorial policy</Link>
        {" "}for information about our content approach.
      </p>
    </div>
  );
}
