import { readFileSync } from "node:fs";

const source = readFileSync("lib/resources.ts", "utf8");
const articles = [...source.matchAll(/slug:\s*"([^"]+)"[\s\S]*?sections:\s*\[([\s\S]*?)\n    \],\s*references:/g)];
const failures = [];
if (articles.length < 20) failures.push(`Expected at least 20 creator guides; found ${articles.length}.`);

function words(text) {
  return (text.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || []).length;
}
function readStrings(block) {
  return [...block.matchAll(/"((?:\\.|[^"\\])*)"/g)].map((match) => {
    try { return JSON.parse('"'+match[1]+'"'); } catch { return match[1]; }
  });
}
function syllables(word) {
  const clean = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!clean) return 1;
  if (clean.length <= 3) return 1;
  const groups = clean.match(/[aeiouy]+/g) || [];
  let count = groups.length;
  if (clean.endsWith("e") && !clean.endsWith("le") && count > 1) count--;
  return Math.max(1, count);
}
function flesch(text) {
  const sentenceList = text.split(/[.!?]+/).map((x) => x.trim()).filter(Boolean);
  const tokenList = text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || [];
  if (!sentenceList.length || !tokenList.length) return 0;
  const syllableCount = tokenList.reduce((sum, word) => sum + syllables(word), 0);
  return 206.835 - 1.015 * (tokenList.length / sentenceList.length) - 84.6 * (syllableCount / tokenList.length);
}
const paragraphOwners = new Map();
const articleRows = [];
for (const [, slug, body] of articles) {
  const paragraphBlocks = [...body.matchAll(/paragraphs:\s*\[([\s\S]*?)\]/g)].map((m) => m[1]);
  const bulletBlocks = [...body.matchAll(/bullets:\s*\[([\s\S]*?)\]/g)].map((m) => m[1]);
  const paragraphs = paragraphBlocks.flatMap(readStrings);
  const prose = [...paragraphs, ...bulletBlocks.flatMap(readStrings)].join(" ");
  const count = words(prose);
  const score = flesch(prose);
  let repeatedWords = 0;
  for (const paragraph of paragraphs) {
    const normalized = paragraph.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
    if (words(paragraph) < 15) continue;
    const owners = paragraphOwners.get(normalized) || new Set();
    owners.add(slug);
    paragraphOwners.set(normalized, owners);
  }
  articleRows.push({ slug, count, score, paragraphs });
  if (count < 600) failures.push(`${slug}: ${count} prose words (minimum 600).`);
  if (score < 60) failures.push(`${slug}: estimated Flesch score ${score.toFixed(1)} (minimum 60).`);
}
for (const row of articleRows) {
  let repeatedWords = 0;
  for (const paragraph of row.paragraphs) {
    const normalized = paragraph.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
    const owners = paragraphOwners.get(normalized);
    if (owners && owners.size > 1 && words(paragraph) >= 15) repeatedWords += words(paragraph);
  }
  const uniqueShare = row.count ? 100 * (1 - repeatedWords / row.count) : 0;
  console.log(`${row.count >= 600 && row.score >= 60 ? "PASS" : "FAIL"} ${row.slug}: ${row.count} words; Flesch ${row.score.toFixed(1)}; internal unique prose ${uniqueShare.toFixed(1)}%`);
  if (uniqueShare < 80) failures.push(`${row.slug}: internal unique prose ${uniqueShare.toFixed(1)}% (minimum 80%).`);
}
if (failures.length) {
  failures.forEach((failure) => console.error("FAIL " + failure));
  process.exitCode = 1;
} else {
  console.log(`PASS all ${articles.length} creator guides meet the 600-word, Flesch 60 and 80% internal-uniqueness checks.`);
}
console.log("NOTE Internal uniqueness is a site-wide duplicate-text check, not an external plagiarism score. Run a plagiarism checker to verify originality against other websites.");
