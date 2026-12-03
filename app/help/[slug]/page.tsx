import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteNav from "../../../components/SiteNav";
import SiteFooter from "../../../components/SiteFooter";
import PortableText from "../../../components/PortableText";
import { InfoIcon } from "../../../components/Icons";
import {
  getArticleBySlug,
  getArticleSlugs,
  getSiteContent,
  type AnswerBlock,
} from "../../../sanity/fetch";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

function flatten(blocks?: AnswerBlock[]): string {
  if (!blocks) return "";
  return blocks
    .map((b) => (b.children ?? []).map((c) => c.text ?? "").join(""))
    .join(" ")
    .trim();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Not found" };
  return {
    title: article.question,
    description: article.shortAnswer,
    openGraph: {
      title: article.question,
      description: article.shortAnswer,
      type: "article",
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, content] = await Promise.all([
    getArticleBySlug(slug),
    getSiteContent(),
  ]);
  if (!article) notFound();

  const answerText = [article.shortAnswer, flatten(article.body)]
    .filter(Boolean)
    .join(" ");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "QAPage",
    mainEntity: {
      "@type": "Question",
      name: article.question,
      acceptedAnswer: { "@type": "Answer", text: answerText },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteNav content={content} />

      <header className="page-head section">
        <div className="container page-head__inner">
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="breadcrumb__sep">›</span>
            {article.topicSlug ? (
              <Link href={`/topics/${article.topicSlug}`}>
                {article.topicTitle}
              </Link>
            ) : null}
            <span className="breadcrumb__sep">›</span>
            <span>Answer</span>
          </nav>
          <h1 className="page-head__title">{article.question}</h1>
        </div>
      </header>

      <section className="section">
        <div className="container article">
          <article>
            <div className="answer-callout">
              <div className="answer-callout__label">Short answer</div>
              <p className="answer-callout__text">{article.shortAnswer}</p>
            </div>

            <PortableText blocks={article.body} />

            {article.table && article.table.rows?.length ? (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      {article.table.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {article.table.rows.map((row, i) => (
                      <tr key={i}>
                        {row.cells.map((cell, j) => (
                          <td key={j}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}

            {article.verifyNote ? (
              <div className="verify-note">
                <InfoIcon />
                <span>{article.verifyNote}</span>
              </div>
            ) : null}
          </article>

          {article.related?.length ? (
            <aside className="aside">
              <div className="aside__label">Related questions</div>
              {article.related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/help/${r.slug}`}
                  className="aside__item"
                >
                  {r.question}
                </Link>
              ))}
            </aside>
          ) : null}
        </div>
      </section>

      <SiteFooter content={content} />
    </>
  );
}
