// Shared generators for /llms.txt and /llms-full.txt (see https://llmstxt.org).
//
// buildLlmsTxt()      -> concise markdown index of the whole site.
// buildLlmsFullTxt()  -> same structure but with full answer bodies inlined.
//
// Both build absolute URLs from siteConfig.siteUrl and pull content from the
// existing Sanity-backed fetch layer.

import { siteConfig } from "./siteConfig";
import {
  getArticleBySlug,
  getQuickAnswers,
  getSiteContent,
  getTopicBySlug,
  getTopicSlugs,
  type ArticleListItem,
  type AnswerBlock,
} from "../sanity/fetch";

// ---------- URL + text helpers ----------

/** Absolute URL from a site-root path. */
function abs(path: string): string {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  return path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;
}

/** Strip a trailing " | Brand" / " - Brand" / " · Brand" suffix off meta titles. */
export function cleanTitle(title: string): string {
  return title.replace(/\s+[|·\-–—]\s+[^|·\-–—]*$/, "").trim() || title.trim();
}

// ---------- Portable Text -> markdown ----------
// Generic serializer for Sanity Portable Text. Handles headings, lists,
// blockquotes and paragraphs with bold/italic marks; images and embeds are
// skipped. `headingOffset` demotes body headings so they nest under the
// article title (pass 2 to push h1->h3, h2->h4, ...).

type PTSpan = { _type?: string; text?: string; marks?: string[] };
type PTBlock = {
  _type?: string;
  style?: string;
  listItem?: string;
  level?: number;
  children?: PTSpan[];
};

function serializeSpans(children: PTSpan[] | undefined): string {
  if (!Array.isArray(children)) return "";
  return children
    .map((span) => {
      let text = span?.text ?? "";
      if (!text) return "";
      const marks = span.marks ?? [];
      if (marks.includes("strong")) text = `**${text}**`;
      if (marks.includes("em")) text = `*${text}*`;
      return text;
    })
    .join("");
}

export function portableTextToMarkdown(blocks: unknown, headingOffset = 0): string {
  if (!Array.isArray(blocks)) return "";
  const out: string[] = [];

  for (const block of blocks as PTBlock[]) {
    if (!block || block._type !== "block") continue; // skip images/embeds/etc.
    const text = serializeSpans(block.children).trim();
    if (!text) continue;

    const style = block.style ?? "normal";

    if (/^h[1-6]$/.test(style)) {
      const level = Math.min(6, parseInt(style.slice(1), 10) + headingOffset);
      out.push(`${"#".repeat(level)} ${text}`);
    } else if (style === "blockquote") {
      out.push(`> ${text}`);
    } else if (block.listItem === "bullet") {
      out.push(`- ${text}`);
    } else if (block.listItem === "number") {
      out.push(`1. ${text}`);
    } else {
      out.push(text);
    }
  }

  return out.join("\n\n");
}

// ---------- Comparison table -> markdown ----------
// Articles can carry a small comparison table; render it as a GitHub-flavoured
// markdown table so the structure survives in llms-full.txt.

function tableToMarkdown(
  table: { headers?: string[]; rows?: { cells?: string[] }[] } | null | undefined,
): string {
  if (!table || !Array.isArray(table.rows) || table.rows.length === 0) return "";
  const headers = Array.isArray(table.headers) ? table.headers : [];
  const lines: string[] = [];
  if (headers.length) {
    lines.push(`| ${headers.join(" | ")} |`);
    lines.push(`| ${headers.map(() => "---").join(" | ")} |`);
  }
  for (const row of table.rows) {
    const cells = Array.isArray(row?.cells) ? row.cells : [];
    lines.push(`| ${cells.join(" | ")} |`);
  }
  return lines.join("\n");
}

// ---------- Shared data loading ----------
// Topics carry their full slug + summary on the topic document, so we hydrate
// each topic (and its article list) once and reuse it for both generators.

type LoadedTopic = {
  slug: string;
  title: string;
  summary: string;
  intro?: string;
  articles: ArticleListItem[];
};

async function loadTopics(): Promise<LoadedTopic[]> {
  let slugs: string[] = [];
  try {
    slugs = await getTopicSlugs();
  } catch {
    return [];
  }

  const topics = await Promise.all(
    slugs.map(async (slug): Promise<LoadedTopic | null> => {
      try {
        const t = await getTopicBySlug(slug);
        if (!t) return null;
        return {
          slug: t.slug,
          title: t.title,
          summary: t.summary,
          intro: t.intro,
          articles: t.articles ?? [],
        };
      } catch {
        return null;
      }
    }),
  );

  return topics.filter((t): t is LoadedTopic => t !== null);
}

async function loadSummary(): Promise<string> {
  try {
    const content = await getSiteContent();
    return (
      content?.missionLine?.trim() ||
      content?.heroSubhead?.trim() ||
      siteConfig.description
    );
  } catch {
    return siteConfig.description;
  }
}

async function loadQuickAnswers() {
  try {
    return await getQuickAnswers();
  } catch {
    return [];
  }
}

// ---------- llms.txt (concise index) ----------

export async function buildLlmsTxt(): Promise<string> {
  const [summary, topics, quickAnswers] = await Promise.all([
    loadSummary(),
    loadTopics(),
    loadQuickAnswers(),
  ]);

  const lines: string[] = [];
  lines.push(`# ${siteConfig.siteName}`);
  lines.push("");
  lines.push(`> ${summary}`);
  lines.push("");

  lines.push("## Key Pages");
  lines.push(
    `- [Home](${abs("/")}): Plain-language answers to the questions people ask about genetic testing.`,
  );
  lines.push(
    `- [Quick answers](${abs("/quick-answers")}): One-sentence answers to the most common genetic-testing questions.`,
  );
  lines.push("");

  if (topics.length) {
    lines.push("## Topics");
    for (const t of topics) {
      lines.push(`- [${cleanTitle(t.title)}](${abs(`/topics/${t.slug}`)}): ${t.summary}`);
    }
    lines.push("");
  }

  // Every help article, grouped under its topic-derived order.
  const articles = topics.flatMap((t) => t.articles);
  if (articles.length) {
    lines.push("## Help articles");
    for (const a of articles) {
      lines.push(`- [${cleanTitle(a.question)}](${abs(`/help/${a.slug}`)}): ${a.shortAnswer}`);
    }
    lines.push("");
  }

  if (quickAnswers.length) {
    lines.push("## Q&A");
    for (const q of quickAnswers) {
      lines.push(`- [${cleanTitle(q.question)}](${abs("/quick-answers")}): ${q.answer}`);
    }
    lines.push("");
  }

  return lines.join("\n").trim() + "\n";
}

// ---------- llms-full.txt (full content inlined) ----------

export async function buildLlmsFullTxt(): Promise<string> {
  const [summary, topics, quickAnswers] = await Promise.all([
    loadSummary(),
    loadTopics(),
    loadQuickAnswers(),
  ]);

  const lines: string[] = [];
  lines.push(`# ${siteConfig.siteName}`);
  lines.push("");
  lines.push(`> ${summary}`);
  lines.push("");

  lines.push("## Key Pages");
  lines.push(`- [Home](${abs("/")})`);
  lines.push(`- [Quick answers](${abs("/quick-answers")})`);
  lines.push("");

  if (topics.length) {
    lines.push("## Topics");
    lines.push("");
    for (const t of topics) {
      lines.push(`### ${cleanTitle(t.title)}`);
      lines.push(`URL: ${abs(`/topics/${t.slug}`)}`);
      lines.push("");
      lines.push(t.intro?.trim() || t.summary);
      lines.push("");
    }
  }

  // Full help-article bodies. getArticleBySlug returns the raw Portable Text
  // body, the comparison table and the topic it belongs to; fetched in parallel
  // and kept in topic/display order.
  const articleRefs = topics.flatMap((t) => t.articles);
  if (articleRefs.length) {
    lines.push("## Help articles");
    lines.push("");
    const full = await Promise.all(
      articleRefs.map((a) =>
        getArticleBySlug(a.slug).catch(() => null),
      ),
    );
    for (const item of full) {
      if (!item) continue;
      lines.push(`### ${cleanTitle(item.question)}`);
      lines.push(`URL: ${abs(`/help/${item.slug}`)}`);
      if (item.topicTitle) lines.push(`Topic: ${item.topicTitle}`);
      lines.push("");
      if (item.shortAnswer) {
        lines.push(item.shortAnswer);
        lines.push("");
      }
      const body = portableTextToMarkdown(item.body as AnswerBlock[] | undefined, 2);
      if (body) {
        lines.push(body);
        lines.push("");
      }
      const table = tableToMarkdown(item.table);
      if (table) {
        lines.push(table);
        lines.push("");
      }
      if (item.verifyNote) {
        lines.push(`> Note: ${item.verifyNote}`);
        lines.push("");
      }
    }
  }

  if (quickAnswers.length) {
    lines.push("## Q&A");
    lines.push("");
    for (const q of quickAnswers) {
      lines.push(`### ${cleanTitle(q.question)}`);
      lines.push(q.answer);
      lines.push("");
    }
  }

  return lines.join("\n").trim() + "\n";
}
