import { readFileSync } from "node:fs";

const source = readFileSync("lib/resources.ts", "utf8");
const articles = [...source.matchAll(/slug:\s*"([^"]+)"[\\s\\S]*?sections:\s*\\[([\\s\\S]*?)\\n    \\],\\s*references:/g)];
const failures = [];
if (articles.length < 20) failures.push(`Expected at least 20 creator guides; found ${articles.length}.`);

function words(text) {
  return (text.match(/[\\p{L}\\p{N}]+(?:['’-][\\p{L}\\p{N}]+)*/gu) || []).length;
}
function readStrings(block) {
  return [...block.matchAll(/"((?:\\\\.|[^"\\\\])*)"/g)].map((match) => {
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
for (const [, slug, body] of articles) {
  const proseBlocks = [
    ...[...body.matchAll(/paragraphs:\\s*\\[([\\s\\S]*?)\\]/g)].map((m) => m[1]),
    ...[...body.matchAll(/bullets:\\s*\\[([\\s\\S]*?)\\]/g)].map((m) => m[1]),
  ];
  const prose = proseBlocks.flatMap(readStrings).join(" ");
  const count = words(prose);
  const score = flesch(prose);
  if (count < 600) failures.push(`${slug}: ${count} prose words (minimum 600).`);
  console.log(`${count >= 600 ? "PASS" : "FAIL"} ${slug}: ${count} prose words; estimated Flesch ${score.toFixed(1)}${score < 60 ? " (needs plain-language editing)" : ""}`);
}
if (failures.length) {
  failures.forEach((failure) => console.error("FAIL " + failure));
  process.exitCode = 1;
} else {
  console.log(`PASS ${articles.length} creator guides contain at least 600 words of paragraph and list content.`);
}
console.log("NOTE Originality percentage cannot be verified by a word-count script; review sources and run a plagiarism check before making that claim.");
