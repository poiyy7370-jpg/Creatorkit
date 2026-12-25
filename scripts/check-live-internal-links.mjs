const siteUrl = (process.env.SITE_URL || "https://creatorkit-three.vercel.app").replace(/\/$/, "");
const origin = new URL(siteUrl).origin;
const sitemapUrl = new URL("/sitemap.xml", siteUrl);
const timeoutMs = 15000;
const failures = [];
const checkedPages = new Set();
const checkedLinks = new Set();

async function get(url) {
  const response = await fetch(url, {
    redirect: "follow",
    signal: AbortSignal.timeout(timeoutMs),
    headers: { "user-agent": "CreatorKit-Internal-Link-Audit/1.0" },
  });
  return response;
}

function decodeXml(value) {
  return value.replaceAll("&amp;", "&").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", '"').replaceAll("&apos;", "'");
}

function isHtmlPage(url) {
  return !/\.(?:png|jpe?g|gif|webp|svg|ico|css|js|map|woff2?|ttf|pdf|zip|mp4)(?:$|\?)/i.test(url.pathname);
}

function recordFailure(url, status, source) {
  failures.push({ url, status, source });
}

const sitemapResponse = await get(sitemapUrl);
if (!sitemapResponse.ok) {
  throw new Error(`Could not fetch sitemap ${sitemapUrl}: HTTP ${sitemapResponse.status}`);
}
const sitemapXml = await sitemapResponse.text();
const sitemapPages = [...sitemapXml.matchAll(/<loc>\s*([\s\S]*?)\s*<\/loc>/gi)]
  .map((match) => decodeXml(match[1].trim()))
  .filter(Boolean);

if (!sitemapPages.length) throw new Error("Sitemap contains no loc entries.");

const queue = [...new Set(sitemapPages)];
while (queue.length) {
  const pageUrl = queue.shift();
  let parsed;
  try { parsed = new URL(pageUrl); } catch { recordFailure(pageUrl, "invalid-url", "sitemap"); continue; }
  if (parsed.origin !== origin || checkedPages.has(parsed.href)) continue;
  checkedPages.add(parsed.href);

  let response;
  try { response = await get(parsed.href); }
  catch (error) { recordFailure(parsed.href, error.name || "fetch-error", "sitemap page"); continue; }
  if (!response.ok) {
    recordFailure(parsed.href, response.status, "sitemap page");
    continue;
  }
  const type = response.headers.get("content-type") || "";
  if (!type.includes("text/html")) continue;

  const html = await response.text();
  for (const match of html.matchAll(/\bhref\s*=\s*["']([^"']+)["']/gi)) {
    const raw = match[1].trim();
    if (!raw || raw.startsWith("#") || /^(?:mailto:|tel:|sms:|javascript:|data:|blob:)/i.test(raw)) continue;
    let target;
    try { target = new URL(raw, parsed); } catch { continue; }
    if (target.origin !== origin) continue;
    target.hash = "";
    const normalized = target.href;
    if (checkedLinks.has(normalized)) continue;
    checkedLinks.add(normalized);
    if (isHtmlPage(target)) queue.push(normalized);
    else {
      try {
        const assetResponse = await get(normalized);
        if (!assetResponse.ok) recordFailure(normalized, assetResponse.status, parsed.pathname);
      } catch (error) {
        recordFailure(normalized, error.name || "fetch-error", parsed.pathname);
      }
    }
  }
}

console.log(`Checked ${checkedPages.size} internal HTML pages and ${checkedLinks.size} unique internal links on ${origin}.`);
if (failures.length) {
  console.error(`Found ${failures.length} broken internal destinations:`);
  for (const failure of failures) console.error(`- HTTP/${failure.status} ${failure.url} (found in ${failure.source})`);
  process.exitCode = 1;
} else {
  console.log("PASS: no broken internal links found.");
}
