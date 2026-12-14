import type { MetadataRoute } from "next";
import { tools, site } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url.replace(/\/+$/, "");

  // Keep the root URL slashless, matching Next.js's emitted homepage canonical.
  // Other routes also use Next.js's default slashless path format.
  const pages = [
    "",
    "/tools",
    "/sitemap",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
    ...tools.map((tool) => `/tools/${tool.slug}`),
  ];

  return pages.map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));
}
