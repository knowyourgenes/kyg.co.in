/**
 * Push seed-data.ts into the configured Sanity dataset.
 *
 * Required env vars (in .env.local or .env):
 *   NEXT_PUBLIC_SANITY_PROJECT_ID
 *   NEXT_PUBLIC_SANITY_DATASET
 *   SANITY_API_WRITE_TOKEN   (Editor role)
 *
 * Run:  pnpm seed
 */

import { createClient } from "@sanity/client";
import {
  articles,
  homepageContent,
  quickAnswers,
  topics,
  type Paragraph,
} from "./seed-data";

function loadDotEnv() {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const fs = require("fs");
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const path = require("path");
    for (const file of [".env.local", ".env"]) {
      const p = path.join(process.cwd(), file);
      if (!fs.existsSync(p)) continue;
      for (const raw of fs.readFileSync(p, "utf8").split(/\r?\n/)) {
        const line = raw.trim();
        if (!line || line.startsWith("#")) continue;
        const eq = line.indexOf("=");
        if (eq === -1) continue;
        const key = line.slice(0, eq).trim();
        let val = line.slice(eq + 1).trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        if (!process.env[key]) process.env[key] = val;
      }
    }
  } catch {
    // best-effort
  }
}

loadDotEnv();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token =
  process.env.SANITY_API_WRITE_TOKEN || process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !token) {
  console.error(
    "Missing env vars. Set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, and SANITY_API_WRITE_TOKEN in .env",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: "2024-10-01",
  useCdn: false,
});

function paragraphsToBlocks(paragraphs: Paragraph[]) {
  return paragraphs.map((segments, i) => ({
    _type: "block",
    _key: `b${i}`,
    style: "normal",
    markDefs: [],
    children: segments.map((seg, j) => ({
      _type: "span",
      _key: `s${i}_${j}`,
      text: typeof seg === "string" ? seg : seg.b,
      marks: typeof seg === "string" ? [] : ["strong"],
    })),
  }));
}

async function run() {
  console.log(`Seeding project=${projectId} dataset=${dataset}`);

  // Wipe existing content docs so renamed slugs don't linger.
  const oldIds = await client.fetch<string[]>(
    `*[_type in ["topic", "article", "quickAnswer"]]._id`,
  );
  if (oldIds.length > 0)
    console.log(`Deleting ${oldIds.length} existing content docs.`);

  const tx = client.transaction();
  for (const id of oldIds) tx.delete(id);

  // Homepage singleton.
  tx.createOrReplace({
    _id: "homepage.singleton",
    _type: "homepage",
    ...homepageContent,
  });

  // Topics.
  for (const t of topics) {
    tx.createOrReplace({
      _id: `topic.${t.slug}`,
      _type: "topic",
      title: t.title,
      slug: { _type: "slug", current: t.slug },
      summary: t.summary,
      intro: t.intro,
      iconKey: t.iconKey,
      order: t.order,
    });
  }

  // Articles.
  for (const a of articles) {
    tx.createOrReplace({
      _id: `article.${a.slug}`,
      _type: "article",
      question: a.question,
      slug: { _type: "slug", current: a.slug },
      topic: { _type: "reference", _ref: `topic.${a.topicSlug}` },
      shortAnswer: a.shortAnswer,
      body: paragraphsToBlocks(a.body),
      ...(a.table
        ? {
            table: {
              headers: a.table.headers,
              rows: a.table.rows.map((cells, i) => ({
                _type: "row",
                _key: `r${i}`,
                cells,
              })),
            },
          }
        : {}),
      ...(a.verifyNote ? { verifyNote: a.verifyNote } : {}),
      order: a.order,
    });
  }

  // Quick answers.
  for (const q of quickAnswers) {
    tx.createOrReplace({
      _id: `quickAnswer.${q.order}`,
      _type: "quickAnswer",
      question: q.question,
      answer: q.answer,
      ...(q.relatedSlug
        ? {
            relatedArticle: {
              _type: "reference",
              _ref: `article.${q.relatedSlug}`,
            },
          }
        : {}),
      order: q.order,
    });
  }

  const result = await tx.commit();
  console.log(`Seeded ${result.results.length} documents.`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
