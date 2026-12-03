import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../../components/SiteNav";
import SiteFooter from "../../components/SiteFooter";
import QuickAnswersList from "../../components/QuickAnswersList";
import { getQuickAnswers, getSiteContent } from "../../sanity/fetch";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return {
    title: content.quickTitle || "Quick answers",
    description: content.quickIntro,
  };
}

export default async function QuickAnswersPage() {
  const [items, content] = await Promise.all([
    getQuickAnswers(),
    getSiteContent(),
  ]);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteNav content={content} />

      <header className="page-head section">
        <div className="container page-head__inner">
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="breadcrumb__sep">›</span>
            <span>Quick answers</span>
          </nav>
          <h1 className="page-head__title">{content.quickTitle}</h1>
          {content.quickIntro ? (
            <p className="page-head__intro">{content.quickIntro}</p>
          ) : null}
        </div>
      </header>

      <section className="section">
        <div className="container topic-articles">
          <QuickAnswersList items={items} />
        </div>
      </section>

      <SiteFooter content={content} />
    </>
  );
}
