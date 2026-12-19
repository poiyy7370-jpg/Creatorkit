import type { ResourceArticle } from "@/lib/resources";
import { resources } from "@/lib/resources";
import { tools, type Tool } from "@/lib/tools";

type ContentSource = {
  slug: string;
  title: string;
  description: string;
};

const stopWords = new Set([
  "about", "after", "also", "and", "are", "before", "best", "can", "creator",
  "creators", "for", "from", "guide", "help", "how", "into", "more", "online",
  "our", "practical", "simple", "that", "the", "their", "this", "through",
  "tool", "tools", "use", "useful", "with", "your",
]);

function keywords(value: string): Set<string> {
  return new Set(
    value
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, " ")
      .split(/[\s-]+/)
      .filter((word) => word.length > 2 && !stopWords.has(word)),
  );
}

/** Selects genuinely related guides using shared topic words, with a stable fallback. */
export function getRelatedResources(source: ContentSource, limit = 3): ResourceArticle[] {
  const sourceKeywords = keywords(`${source.title} ${source.description}`);
  const ranked = resources
    .filter((article) => article.slug !== source.slug)
    .map((article) => {
      const articleKeywords = keywords(`${article.title} ${article.description}`);
      const score = [...sourceKeywords].reduce(
        (total, word) => total + (articleKeywords.has(word) ? 1 : 0),
        0,
      );
      return { article, score };
    })
    .sort((a, b) => b.score - a.score || a.article.title.localeCompare(b.article.title));

  const matched = ranked.filter((item) => item.score > 0).slice(0, limit);
  if (matched.length >= limit) return matched.map((item) => item.article);

  const selected = new Set(matched.map((item) => item.article.slug));
  const fallback = ranked
    .filter((item) => !selected.has(item.article.slug))
    .slice(0, limit - matched.length);

  return [...matched, ...fallback].map((item) => item.article);
}


/** Finds tools that match the subject of a creator guide. */
export function getRelatedTools(source: ContentSource, limit = 3): Tool[] {
  const sourceKeywords = keywords(`${source.title} ${source.description}`);
  return tools
    .map((tool) => {
      const toolKeywords = keywords(`${tool.name} ${tool.category} ${tool.description}`);
      const score = [...sourceKeywords].reduce(
        (total, word) => total + (toolKeywords.has(word) ? 1 : 0),
        0,
      );
      return { tool, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name))
    .slice(0, limit)
    .map((item) => item.tool);
}
