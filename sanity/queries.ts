import { groq } from "next-sanity";

export const homepageQuery = groq`*[_type == "homepage"] | order(_updatedAt desc)[0] {
  brandName, brandTld, tagline,
  navLinks[]{ label, href },
  navCtaLabel, navCtaHref,
  heroEyebrow, heroHeadline, heroSubhead,
  heroPrimaryCtaLabel, heroPrimaryCtaHref, heroSecondaryLabel,
  searchPlaceholder, searchExamples,
  topicsEyebrow, topicsTitle, topicsIntro,
  howTitle, howBody,
  trustItems,
  quickTitle, quickIntro, quickCtaLabel,
  newsletterTitle, newsletterBody, newsletterPlaceholder, newsletterCta,
  missionLine,
  footerLinks[]{ label, href },
  footerCopy
}`;

export const topicsQuery = groq`*[_type == "topic"] | order(order asc) {
  "slug": slug.current,
  title, summary, intro, iconKey, order,
  "count": count(*[_type == "article" && references(^._id)])
}`;

// Lightweight index of every article - used for the homepage search and listings.
export const articleIndexQuery = groq`*[_type == "article"] | order(order asc) {
  "slug": slug.current,
  question,
  shortAnswer,
  "topicSlug": topic->slug.current,
  "topicTitle": topic->title,
  order
}`;

export const topicSlugsQuery = groq`*[_type == "topic" && defined(slug.current)][].slug.current`;

// Sitemap entries: slug + a real modification date (manual publishedAt, else _updatedAt).
export const topicSitemapQuery = groq`*[_type == "topic" && defined(slug.current)]{
  "slug": slug.current,
  "publishedAt": coalesce(publishedAt, _updatedAt)
}`;

export const topicBySlugQuery = groq`*[_type == "topic" && slug.current == $slug][0] {
  "slug": slug.current,
  title, summary, intro, iconKey,
  "articles": *[_type == "article" && references(^._id)] | order(order asc) {
    "slug": slug.current,
    question,
    shortAnswer,
    order
  }
}`;

export const articleSlugsQuery = groq`*[_type == "article" && defined(slug.current)][].slug.current`;

// Sitemap entries: slug + a real modification date (manual publishedAt, else _updatedAt).
export const articleSitemapQuery = groq`*[_type == "article" && defined(slug.current)]{
  "slug": slug.current,
  "publishedAt": coalesce(publishedAt, _updatedAt)
}`;

export const articleBySlugQuery = groq`*[_type == "article" && slug.current == $slug][0] {
  "slug": slug.current,
  question,
  shortAnswer,
  body,
  table{ headers, rows[]{ cells } },
  verifyNote,
  "topicSlug": topic->slug.current,
  "topicTitle": topic->title,
  "related": *[_type == "article" && topic._ref == ^.topic._ref && slug.current != ^.slug.current] | order(order asc)[0...4] {
    "slug": slug.current,
    question,
    shortAnswer
  }
}`;

export const quickAnswersQuery = groq`*[_type == "quickAnswer"] | order(order asc) {
  question,
  answer,
  "relatedSlug": relatedArticle->slug.current,
  order
}`;
