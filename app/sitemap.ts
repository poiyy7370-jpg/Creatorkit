import type { MetadataRoute } from "next";
import { tools, site } from "@/lib/tools";
import { resources } from "@/lib/resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url.replace(/\/+$/, "");
  const pages = [
    "",
    "/tools",
    "/sitemap",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
    "/resources",
    "/editorial-policy",
    ...tools.map((tool) => `/tools/${tool.slug}`),
    ...resources.map((article) => `/resources/${article.slug}`),
  ];

  return pages.map((path) => {
    const tool = tools.find((item) => path === `/tools/${item.slug}`);
    const article = resources.find((item) => path === `/resources/${item.slug}`);
    const lastModified = article?.updated ?? tool?.added;

    return {
      url: path === "" ? `${baseUrl}/` : `${baseUrl}${path}`,
      ...(lastModified ? { lastModified: new Date(lastModified) } : {}),
      changeFrequency: "weekly",
      priority: path === "" ? 1 : path === "/resources" ? 0.9 : 0.7,
    };
  });
}
