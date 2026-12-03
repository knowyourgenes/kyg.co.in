import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteNav from "../../../components/SiteNav";
import SiteFooter from "../../../components/SiteFooter";
import { ChevronRight } from "../../../components/Icons";
import {
  getSiteContent,
  getTopicBySlug,
  getTopicSlugs,
} from "../../../sanity/fetch";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getTopicSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = await getTopicBySlug(slug);
  if (!topic) return { title: "Not found" };
  return {
    title: topic.title,
    description: topic.summary,
  };
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [topic, content] = await Promise.all([
    getTopicBySlug(slug),
    getSiteContent(),
  ]);
  if (!topic) notFound();

  return (
    <>
      <SiteNav content={content} />

      <header className="page-head section">
        <div className="container page-head__inner">
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="breadcrumb__sep">›</span>
            <Link href="/#topics">Help topics</Link>
            <span className="breadcrumb__sep">›</span>
            <span>{topic.title}</span>
          </nav>
          <h1 className="page-head__title">{topic.title}</h1>
          {topic.intro ? (
            <p className="page-head__intro">{topic.intro}</p>
          ) : null}
        </div>
      </header>

      <section className="section">
        <div className="container topic-articles">
          {topic.articles.map((a) => (
            <Link
              key={a.slug}
              href={`/help/${a.slug}`}
              className="article-card"
            >
              <h2 className="article-card__q">
                {a.question}
                <ChevronRight />
              </h2>
              <p className="article-card__a">{a.shortAnswer}</p>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter content={content} />
    </>
  );
}
