import type { MetadataRoute } from "next";
import { tools, site } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url.replace(/\\/+$/, "");

  // The root URL is serialized with a trailing slash; all other routes use
  // Next.js's default slashless path format, matching their canonical tags.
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
    url: path === "/" ? `${baseUrl}/` : `${baseUrl}${path}`,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
