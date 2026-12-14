import type { Metadata } from "next";
import ToolExplorer from "@/components/ToolExplorer";
import JsonLd from "@/components/JsonLd";
import { tools, site } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Free Online Tools for Creators",
  description:
    "Browse free tools for YouTube, Instagram and content creation. Generate hashtags and titles, resize images, and create QR codes online.",
  alternates: {
    canonical: "/tools",
  },
  openGraph: {
    siteName: site.name,
    title: "Free Online Tools for Creators | CreatorKit",
    description:
      "Discover practical free tools for content creation, social media and digital marketing.",
    url: `${site.url.replace(/\/+$/, "")}/tools`,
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
      url: `${baseUrl}/tools/${t.slug}`,
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <h1 className="text-3xl font-bold text-white">All Creator Tools</h1>
      <p className="mb-8 mt-2 max-w-2xl text-slate-400">
        {tools.length} free tools for YouTube, Instagram, TikTok and everyday
        content work. Pick a category to narrow the list.
      </p>

      <section aria-labelledby="tool-directory-heading" className="mt-8">
        <h2 id="tool-directory-heading" className="mb-5 text-2xl font-bold text-white">
          Browse Tools by Category
        </h2>
        <ToolExplorer />
      </section>
    </>
  );
}
