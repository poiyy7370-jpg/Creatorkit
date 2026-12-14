import type { Metadata } from "next";
import ToolExplorer from "@/components/ToolExplorer";
import ToolSearch from "@/components/ToolSearch";
import JsonLd from "@/components/JsonLd";
import { tools, site } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Free Online Tools for Creators",
  description:
    "Find free browser-based tools for YouTube, Instagram and content creation. Search the directory, compare tool features and choose the right workflow.",
  alternates: {
    canonical: "/tools",
  },
  openGraph: {
    siteName: site.name,
    title: "Free Online Tools for Creators | CreatorKit",
    description:
      "Search practical free tools for content creation, social media and digital marketing.",
    url: \`\${site.url.replace(/\/+$/, "")}/tools\`,
    type: "website",
  },
};

export default function All() {
  const baseUrl = site.url.replace(/\/+$/, "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "CreatorKit free tools",
    itemListElement: tools.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      url: \`\${baseUrl}/tools/\${t.slug}\`,
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white">All Creator Tools</h1>
        <p className="mt-2 max-w-2xl leading-7 text-slate-400">
          Explore {tools.length} free tools for YouTube, Instagram, TikTok and everyday
          content work. Search by tool name or topic, or browse by category to find
          a workflow that fits your task.
        </p>
      </header>

      <section aria-labelledby="directory-search-heading" className="mb-10 rounded-2xl border border-amber-400/20 bg-slate-900/70 p-5 sm:p-7">
        <h2 id="directory-search-heading" className="mb-3 text-xl font-bold text-white">
          Find the right tool
        </h2>
        <p className="mb-4 text-sm leading-6 text-slate-400">
          Search available tools by name, category or purpose. Choose a result to
          open its instructions, features and practical guide.
        </p>
        <ToolSearch />
      </section>

      <section aria-labelledby="tool-directory-heading" className="mt-8">
        <h2 id="tool-directory-heading" className="mb-3 text-2xl font-bold text-white">
          Browse Tools by Category
        </h2>
        <p className="mb-5 max-w-2xl leading-7 text-slate-400">
          Each tool page explains what the tool does, how to use it and any
          important limitations. Review the output before using or publishing it.
        </p>
        <ToolExplorer />
      </section>
    </>
  );
}
