import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const roots = ["app", "components", "lib"];
const extensions = new Set([".js", ".jsx", ".ts", ".tsx", ".md", ".mdx"]);
const files = [];
function walk(dir) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (extensions.has(extname(entry.name))) files.push(path);
  }
}
roots.forEach(walk);

const toolSource = readFileSync("lib/tools.ts", "utf8");
const resourceSource = readFileSync("lib/resources.ts", "utf8");
const toolSlugs = [...toolSource.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const resourceSlugs = [...resourceSource.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const routes = new Set(["/", "/tools", "/resources", "/about", "/contact", "/privacy-policy", "/terms", "/disclaimer", "/editorial-policy", "/sitemap", "/offline"]);
toolSlugs.forEach((slug) => routes.add("/tools/" + slug));
resourceSlugs.forEach((slug) => routes.add("/resources/" + slug));

const failures = [];
const checked = new Set();
const linkPattern = /(?:href|to)\s*=\s*(?:\{\s*)?["'`]([^"'`]+)["'`]/g;
for (const file of files) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(linkPattern)) {
    const raw = match[1].trim();
    if (!raw || raw.startsWith("#") || raw.startsWith("?") || /^(?:https?:|mailto:|tel:|sms:|data:|blob:|javascript:)/i.test(raw) || raw.includes("${")) continue;
    const pathname = raw.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";
    if (!pathname.startsWith("/")) continue;
    checked.add(pathname);
    if (!routes.has(pathname)) failures.push(file + ": " + raw);
  }
}
if (failures.length) {
  console.error("FAIL broken or unregistered internal link targets:");
  failures.forEach((failure) => console.error(" - " + failure));
  process.exitCode = 1;
} else {
  console.log("PASS internal link audit: " + checked.size + " literal destinations checked against " + routes.size + " registered routes");
  console.log("PASS dynamic tool destinations: " + toolSlugs.length);
  console.log("PASS dynamic resource destinations: " + resourceSlugs.length);
}
