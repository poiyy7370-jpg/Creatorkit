import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { resources } from "@/lib/resources";
import { site } from "@/lib/tools";
import { getRelatedResources, getRelatedTools } from "@/lib/related-resources";

export const dynamicParams = false;

export function generateStaticParams() {
  return resources.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = resources.find((item) => item.slug === slug);
  if (!article) return {};
  const url = `${site.url.replace(/\/+$/, "")}/resources/${article.slug}`;
  return {
    title: `${article.title} | CreatorKit`,
    description: article.description,
    alternates: { canonical: url },
    openGraph: { siteName: site.name, title: article.title, description: article.description, url, type: "article" },
    twitter: { card: "summary_large_image", title: article.title, description: article.description },
  };
}

export default async function ResourceArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = resources.find((item) => item.slug === slug);
  if (!article) notFound();

  const baseUrl = site.url.replace(/\/+$/, "");
  const url = `${baseUrl}/resources/${article.slug}`;
  const relatedResources = getRelatedResources(article);
  const relatedTools = getRelatedTools(article);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    dateModified: article.updated,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "CreatorKit Editorial Team", url: `${baseUrl}/editorial-policy` },
    publisher: { "@type": "Organization", name: "MZ Digital Marketing", url: baseUrl },
  };

  return (
    <article className="mx-auto max-w-3xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-400">
        <Link href="/" className="hover:text-amber-400">Home</Link><span aria-hidden="true"> / </span>
        <Link href="/resources" className="hover:text-amber-400">Resources</Link><span aria-hidden="true"> / </span>
        <span aria-current="page" className="text-slate-200">{article.title}</span>
      </nav>
      <header className="mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-amber-400">Creator guide</p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl">{article.title}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-300">{article.description}</p>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
          <span>By CreatorKit Editorial Team</span><span>Published {article.published}</span><span>Updated {article.updated}</span>
        </div>
      </header>
      <div className="space-y-9">
        {article.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-3 text-2xl font-bold text-white">{section.heading}</h2>
            {section.paragraphs.map((paragraph, index) => <p key={index} className="mb-4 leading-8 text-slate-300">{paragraph}</p>)}
            {section.bullets && <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-300">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
          </section>
        ))}
      </div>
      {relatedTools.length > 0 && (
        <section aria-labelledby="related-tools" className="mt-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-6">
          <h2 id="related-tools" className="text-xl font-bold text-white">Useful CreatorKit Tools</h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">Apply the ideas in this guide with these related free tools.</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {relatedTools.map((tool) => (
              <li key={tool.slug}>
                <Link href={`/tools/${tool.slug}`} className="font-semibold text-amber-400 hover:text-amber-300 hover:underline">{tool.name}</Link>
                <p className="mt-1 text-sm leading-6 text-slate-400">{tool.description}</p>
              </li>
            ))}
          </ul>
          <Link href="/tools" className="mt-5 inline-flex text-sm font-semibold text-amber-400 hover:text-amber-300">Browse all tools →</Link>
        </section>
      )}

      {relatedResources.length > 0 && (
        <section aria-labelledby="related-guides" className="mt-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-6">
          <h2 id="related-guides" className="text-xl font-bold text-white">Related Creator Guides</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {relatedResources.map((related) => (
              <li key={related.slug}>
                <Link href={`/resources/${related.slug}`} className="font-semibold text-amber-400 hover:text-amber-300 hover:underline">{related.title}</Link>
                <p className="mt-1 text-sm leading-6 text-slate-400">{related.description}</p>
              </li>
            ))}
          </ul>
          <Link href="/resources" className="mt-5 inline-flex text-sm font-semibold text-amber-400 hover:text-amber-300">Browse all creator guides →</Link>
        </section>
      )}
      <section className="mt-10 rounded-2xl border border-amber-400/20 bg-slate-900 p-6">
        <h2 className="text-xl font-bold text-white">References and further reading</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-6 text-slate-300">
          {article.references.map((reference) => (
            <li key={reference.url}><a href={reference.url} target="_blank" rel="noopener noreferrer" className="text-amber-400 underline hover:text-amber-300">{reference.label}</a></li>
          ))}
        </ul>
      </section>
      <p className="mt-8 text-sm leading-6 text-slate-500">
        Written by the CreatorKit Editorial Team, published by MZ Digital Marketing.
        Learn how we prepare and maintain our guides in the <Link href="/editorial-policy" className="text-amber-400 underline">editorial policy</Link>.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/resources" className="btn">More creator guides</Link>
        <Link href="/tools" className="btn-ghost">Explore free tools</Link>
      </div>
    </article>
  );
}
