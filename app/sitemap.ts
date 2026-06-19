import type { MetadataRoute } from "next";
import { siteConfig } from "../lib/siteConfig";
import {
  getArticleSitemapEntries,
  getTopicSitemapEntries,
} from "../sanity/fetch";

const BASE = siteConfig.siteUrl;

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    {
      url: `${BASE}/quick-answers`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  // CMS-driven routes. Wrapped so the static routes still emit if Sanity is down.
  let topicRoutes: MetadataRoute.Sitemap = [];
  let articleRoutes: MetadataRoute.Sitemap = [];
  try {
    const [topicEntries, articleEntries] = await Promise.all([
      getTopicSitemapEntries(),
      getArticleSitemapEntries(),
    ]);

    topicRoutes = topicEntries.map((item) => ({
      url: `${BASE}/topics/${item.slug}`,
      lastModified: item.publishedAt ? new Date(item.publishedAt) : now,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

    articleRoutes = articleEntries.map((item) => ({
      url: `${BASE}/help/${item.slug}`,
      lastModified: item.publishedAt ? new Date(item.publishedAt) : now,
      changeFrequency: "monthly",
      priority: 0.9,
    }));
  } catch (err) {
    console.warn("[sitemap] CMS fetch failed, emitting static routes only:", err);
  }

  // Dedupe by URL.
  const seen = new Set<string>();
  return [...staticRoutes, ...topicRoutes, ...articleRoutes].filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
