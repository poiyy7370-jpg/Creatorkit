
import type { Metadata } from "next";
import ToolCard from "@/components/ToolCard";
import { tools, site } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Free Online Tools for Creators",
  description:
    "Explore CreatorKit's free online tools for YouTube, Instagram, TikTok and digital marketing. Create hashtags, generate titles, resize images, make QR codes and more.",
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
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">All Creator Tools</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <ToolCard key={t.slug} t={t} />
        ))}
      </div>
    </>
  );
}
