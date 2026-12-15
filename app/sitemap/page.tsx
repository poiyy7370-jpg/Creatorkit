import type { Metadata } from "next";
import Link from "next/link";
import { tools } from "@/lib/tools";
import { resources } from "@/lib/resources";

export const metadata: Metadata = {
  title: "HTML Sitemap",
  description: "Browse all CreatorKit pages, free online tools, creator resources and important website information.",
  alternates: { canonical: "/sitemap" },
};

const pages = [
  { label: "Home", href: "/" },
  { label: "All Tools", href: "/tools" },
  { label: "Creator Resources", href: "/resources" },
  { label: "Editorial Policy", href: "/editorial-policy" },
  { label: "About CreatorKit", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export default function SitemapPage() {
  return (
    <article className="mx-auto max-w-4xl">
      <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-400">
        <Link href="/" className="hover:text-amber-400">Home</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page" className="text-slate-200">Sitemap</span>
      </nav>
      <header className="mb-10">
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">CreatorKit Sitemap</h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-400">Use this page to find CreatorKit tools, learning resources, information pages and support details.</p>
      </header>
      <section className="mb-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-6">
        <h2 className="mb-4 text-xl font-bold text-white">Website Information</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {pages.map((page) => <li key={page.href}><Link href={page.href} className="font-medium text-amber-400 hover:text-amber-300 hover:underline">{page.label}</Link></li>)}
        </ul>
      </section>
      <section className="mb-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-6">
        <h2 className="mb-4 text-xl font-bold text-white">Creator Resources ({resources.length})</h2>
        <ul className="grid gap-4">
          {resources.map((article) => <li key={article.slug}>
            <Link href={`/resources/${article.slug}`} className="font-medium text-amber-400 hover:text-amber-300 hover:underline">{article.title}</Link>
            <p className="mt-1 text-sm text-slate-400">{article.description}</p>
          </li>)}
        </ul>
      </section>
      <section className="rounded-2xl border border-amber-400/20 bg-slate-900 p-6">
        <h2 className="mb-4 text-xl font-bold text-white">All Free Tools ({tools.length})</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {tools.map((tool) => <li key={tool.slug}>
            <Link href={`/tools/${tool.slug}`} className="font-medium text-amber-400 hover:text-amber-300 hover:underline">{tool.name}</Link>
            <p className="mt-1 text-sm text-slate-400">{tool.description}</p>
          </li>)}
        </ul>
      </section>
    </article>
  );
}
