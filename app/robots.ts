
import type { MetadataRoute } from "next";
import { site } from "@/lib/tools";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = site.url.replace(/\/+$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
