// Canonical site identity. Reused by sitemap, robots, and the llms.txt routes
// so the production URL/name live in exactly one place.
export const siteConfig = {
  siteUrl: "https://kyg.co.in",
  siteName: "kyg.co.in",
  description:
    "Plain-language answers to the questions people actually ask about genetic testing - " +
    "how it works, what it can and can't tell you, what your results mean, and how to think " +
    "about cost, privacy, and next steps. No jargon, no selling. Free for everyone.",
} as const;
