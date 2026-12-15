import { readFileSync, existsSync } from "node:fs";

const read = (path) => {
  if (!existsSync(path)) {
    console.error(`FAIL missing required file: ${path}`);
    process.exitCode = 1;
    return "";
  }
  return readFileSync(path, "utf8");
};

const toolsSource = read("lib/tools.ts");
const routeSource = read("app/tools/[slug]/page.tsx");
const sitemapSource = read("app/sitemap.ts");
const robotsSource = read("app/robots.ts");
const resourcesSource = read("lib/resources.ts");
const resourceRouteSource = read("app/resources/[slug]/page.tsx");

const slugs = [...toolsSource.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
const uniqueSlugs = new Set(slugs);
if (slugs.length === 0) {
  console.error("FAIL no tool slugs found");
  process.exitCode = 1;
} else if (uniqueSlugs.size !== slugs.length) {
  console.error("FAIL duplicate tool slugs found");
  process.exitCode = 1;
} else {
  console.log(`PASS ${slugs.length} unique tool slugs found`);
}

const mapMatch = routeSource.match(/const map:[\s\S]*?=\s*\{([\s\S]*?)\n\};/);
const mappedSlugs = new Set(
  mapMatch ? [...mapMatch[1].matchAll(/["']([^"']+)["']\s*:/g)].map((match) => match[1]) : []
);
for (const slug of slugs) {
  if (!mappedSlugs.has(slug)) {
    console.error(`FAIL tool has no component route mapping: ${slug}`);
    process.exitCode = 1;
  }
}
if (slugs.length && slugs.every((slug) => mappedSlugs.has(slug))) {
  console.log("PASS every tool has a component route mapping");
}

const requiredFields = ["seoTitle", "metaDescription", "content", "howToUse", "faqs"];
for (const field of requiredFields) {
  const count = (toolsSource.match(new RegExp(`\\b${field}:`, "g")) || []).length;
  if (count < slugs.length) {
    console.error(`FAIL expected ${slugs.length} ${field} entries; found ${count}`);
    process.exitCode = 1;
  } else {
    console.log(`PASS ${field}: ${count} entries for ${slugs.length} tools`);
  }
}

for (const path of [
  "app/about/page.tsx",
  "app/contact/page.tsx",
  "app/privacy-policy/page.tsx",
  "app/terms/page.tsx",
  "app/disclaimer/page.tsx",
  "app/not-found.tsx",
  "app/resources/page.tsx",
  "app/resources/[slug]/page.tsx",
  "app/editorial-policy/page.tsx",
]) {
  read(path);
}
for (const path of ["app/sitemap.ts", "app/robots.ts"]) read(path);

if (!sitemapSource.includes("tools.map")) {
  console.error("FAIL XML sitemap is not dynamically including tool routes");
  process.exitCode = 1;
} else {
  console.log("PASS XML sitemap includes the current tool inventory");
}
const resourceSlugs = [...resourcesSource.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
const uniqueResourceSlugs = new Set(resourceSlugs);
if (resourceSlugs.length === 0 || uniqueResourceSlugs.size !== resourceSlugs.length) {
  console.error("FAIL creator resource slugs are missing or duplicated");
  process.exitCode = 1;
} else if (!resourceRouteSource.includes("resources.map")) {
  console.error("FAIL resource articles are not statically routed");
  process.exitCode = 1;
} else {
  console.log(`PASS ${resourceSlugs.length} unique creator resources have a static route`);
}
if (!sitemapSource.includes("resources.map")) {
  console.error("FAIL XML sitemap is not dynamically including creator resources");
  process.exitCode = 1;
} else {
  console.log("PASS XML sitemap includes creator resource routes");
}

if (!robotsSource.includes("/sitemap.xml")) {
  console.error("FAIL robots metadata does not reference the XML sitemap");
  process.exitCode = 1;
} else {
  console.log("PASS robots metadata references the XML sitemap");
}

const envExample = read(".env.example");
for (const variable of [
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_GA_ID",
  "NEXT_PUBLIC_ADSENSE_ENABLED",
  "NEXT_PUBLIC_ADS_ENABLED",
]) {
  if (!envExample.includes(variable)) {
    console.error(`FAIL .env.example is missing ${variable}`);
    process.exitCode = 1;
  }
}
if (process.exitCode) {
  console.error("Site audit failed. Fix the reported issue(s) before merging.");
} else {
  console.log("Site audit passed.");
}
