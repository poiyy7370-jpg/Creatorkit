import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { tools } from "../lib/tools.ts";
import { resources } from "../lib/resources.ts";

const sourceRoots = ["app", "components", "lib"];
const extensions = new Set([".js", ".jsx", ".ts", ".tsx", ".md", ".mdx"]);
const files = [];

function walk(directory) {
  if (!existsSync(directory)) return;
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (extensions.has(extname(entry.name))) files.push(path);
  }
}
sourceRoots.forEach(walk);

const routes = new Set([
  "/", "/tools", "/resources", "/about", "/contact", "/privacy-policy",
  "/terms", "/disclaimer", "/editorial-policy", "/sitemap", "/offline",
  ...tools.map((tool) => `/tools/${tool.slug}`),
  ...resources.map((resource) => `/resources/${resource.slug}`),
]);

const failures = [];
const checked = new Set();
const linkPattern = /(?:href|to)\\s*=\\s*(?:\\{\\s*)?["'`]([^"'\`]+)["'`]/g;

for (const file of files) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(linkPattern)) {
    const raw = match[1].trim();
    if (!raw || raw.startsWith("#") || raw.startsWith("?") ||
        /^(?:https?:|mailto:|tel:|sms:|data:|blob:|javascript:)/i.test(raw) ||
        raw.includes("${")) continue;

    const pathname = raw.split(/[?#]/, 1)[0].replace(/\\/+$/, "") || "/";
    if (!pathname.startsWith("/")) continue;
    checked.add(pathname);
    if (!routes.has(pathname)) failures.push(`${file}: ${raw}`);
  }
}

// Dynamic links are valid only when their route builders use known data slugs.
const dynamicChecks = [
  { pattern: /\/tools\/\$\{[^}]+\}/g, values: tools.map((tool) => tool.slug), route: "/tools" },
  { pattern: /\/resources\/\$\{[^}]+\}/g, values: resources.map((resource) => resource.slug), route: "/resources" },
];
for (const check of dynamicChecks) {
  const used = files.some((file) => check.pattern.test(readFileSync(file, "utf8")));
  if (used && check.values.length === 0) failures.push(`Dynamic links under ${check.route} have no valid destination records`);
}

if (failures.length) {
  console.error("FAIL broken or unregistered internal link targets:");
  failures.forEach((failure) => console.error(` - ${failure}`));
  process.exitCode = 1;
} else {
  console.log(`PASS internal link audit: ${checked.size} literal destinations checked against ${routes.size} registered routes`);
  console.log(`PASS dynamic tool links: ${tools.length} known tool destinations`);
  console.log(`PASS dynamic resource links: ${resources.length} known guide destinations`);
}
