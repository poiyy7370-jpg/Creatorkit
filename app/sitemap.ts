import type { MetadataRoute } from "next";
import { tools, site } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url.replace(/\/+$/, "");

  // Match the homepage URL to the trailing-slash canonical selected by Google.
  const pages = [
    "/",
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
    priority: path === "/" ? 1 : 0.8,
  }));
}
