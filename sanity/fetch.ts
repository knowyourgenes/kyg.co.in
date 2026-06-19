import { getClient } from "./client";
import { isSanityConfigured } from "./env";
import {
  homepageQuery,
  topicsQuery,
  articleIndexQuery,
  topicSlugsQuery,
  topicSitemapQuery,
  topicBySlugQuery,
  articleSlugsQuery,
  articleSitemapQuery,
  articleBySlugQuery,
  quickAnswersQuery,
} from "./queries";

// ----- Portable text (kept raw so the renderer can honour bold marks) -----
export type AnswerSpan = { _type?: string; text?: string; marks?: string[] };
export type AnswerBlock = {
  _type?: string;
  _key?: string;
  style?: string;
  children?: AnswerSpan[];
};

export type NavLink = { label: string; href: string };

export type HomepageContent = {
  brandName: string;
  brandTld: string;
  tagline: string;
  navLinks: NavLink[];
  navCtaLabel?: string;
  navCtaHref?: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubhead: string;
  heroPrimaryCtaLabel: string;
  heroPrimaryCtaHref: string;
  heroSecondaryLabel: string;
  searchPlaceholder: string;
  searchExamples: string[];
  topicsEyebrow: string;
  topicsTitle: string;
  topicsIntro: string;
  howTitle: string;
  howBody: string;
  trustItems: string[];
  quickTitle: string;
  quickIntro: string;
  quickCtaLabel: string;
  newsletterTitle: string;
  newsletterBody: string;
  newsletterPlaceholder: string;
  newsletterCta: string;
  missionLine: string;
  footerLinks: NavLink[];
  footerCopy: string;
};

export type Topic = {
  slug: string;
  title: string;
  summary: string;
  intro?: string;
  iconKey?: string;
  order: number;
  count: number;
};

export type ArticleListItem = {
  slug: string;
  question: string;
  shortAnswer: string;
  topicSlug?: string;
  topicTitle?: string;
  order?: number;
};

export type ArticleTable = { headers: string[]; rows: { cells: string[] }[] };

export type Article = {
  slug: string;
  question: string;
  shortAnswer: string;
  body?: AnswerBlock[];
  table?: ArticleTable | null;
  verifyNote?: string | null;
  topicSlug?: string;
  topicTitle?: string;
  related: ArticleListItem[];
};

export type TopicWithArticles = {
  slug: string;
  title: string;
  summary: string;
  intro?: string;
  iconKey?: string;
  articles: ArticleListItem[];
};

export type QuickAnswer = {
  question: string;
  answer: string;
  relatedSlug?: string;
  order?: number;
};

// Slug + a real modification date, used to build sitemap entries.
export type SitemapEntry = {
  slug: string;
  publishedAt?: string;
};

export type HomeData = {
  content: HomepageContent;
  topics: Topic[];
  searchIndex: ArticleListItem[];
  quickAnswers: QuickAnswer[];
};

function ensureClient() {
  const client = getClient();
  if (!isSanityConfigured || !client) {
    throw new Error(
      "Sanity is not configured. Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET in .env, then run `pnpm seed`.",
    );
  }
  return client;
}

export async function getHomeData(): Promise<HomeData> {
  const client = ensureClient();
  const [content, topics, searchIndex, quickAnswers] = await Promise.all([
    client.fetch<HomepageContent | null>(homepageQuery),
    client.fetch<Topic[]>(topicsQuery),
    client.fetch<ArticleListItem[]>(articleIndexQuery),
    client.fetch<QuickAnswer[]>(quickAnswersQuery),
  ]);
  if (!content) {
    throw new Error(
      "No homepage document found in Sanity. Run `pnpm seed` to populate the dataset.",
    );
  }
  return {
    content,
    topics: topics ?? [],
    searchIndex: searchIndex ?? [],
    quickAnswers: quickAnswers ?? [],
  };
}

export async function getSiteContent(): Promise<HomepageContent> {
  const client = ensureClient();
  const content = await client.fetch<HomepageContent | null>(homepageQuery);
  if (!content) throw new Error("No homepage document found. Run `pnpm seed`.");
  return content;
}

export async function getTopicSlugs(): Promise<string[]> {
  const client = getClient();
  if (!isSanityConfigured || !client) return [];
  return (await client.fetch<string[]>(topicSlugsQuery)) ?? [];
}

export async function getTopicSitemapEntries(): Promise<SitemapEntry[]> {
  const client = getClient();
  if (!isSanityConfigured || !client) return [];
  return (await client.fetch<SitemapEntry[]>(topicSitemapQuery)) ?? [];
}

export async function getTopicBySlug(
  slug: string,
): Promise<TopicWithArticles | null> {
  const client = ensureClient();
  return await client.fetch<TopicWithArticles | null>(topicBySlugQuery, {
    slug,
  });
}

export async function getArticleSlugs(): Promise<string[]> {
  const client = getClient();
  if (!isSanityConfigured || !client) return [];
  return (await client.fetch<string[]>(articleSlugsQuery)) ?? [];
}

export async function getArticleSitemapEntries(): Promise<SitemapEntry[]> {
  const client = getClient();
  if (!isSanityConfigured || !client) return [];
  return (await client.fetch<SitemapEntry[]>(articleSitemapQuery)) ?? [];
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const client = ensureClient();
  return await client.fetch<Article | null>(articleBySlugQuery, { slug });
}

export async function getQuickAnswers(): Promise<QuickAnswer[]> {
  const client = ensureClient();
  return (await client.fetch<QuickAnswer[]>(quickAnswersQuery)) ?? [];
}
