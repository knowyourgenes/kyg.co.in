import Link from "next/link";
import type { HomeData } from "../sanity/fetch";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import SearchBox from "./SearchBox";
import { ArrowRight, Check, ChevronRight, TopicIcon } from "./Icons";

function answerCount(n: number) {
  return `${n} ${n === 1 ? "answer" : "answers"}`;
}

export default function Home({
  content,
  topics,
  searchIndex,
  quickAnswers,
}: HomeData) {
  const quickPreview = quickAnswers.slice(0, 5);

  return (
    <>
      <SiteNav content={content} />

      {/* HERO */}
      <header className="hero section">
        <div className="container hero__inner">
          {content.heroEyebrow ? (
            <span className="hero__badge">
              <span className="hero__badge-dot" />
              {content.heroEyebrow}
            </span>
          ) : null}
          <h1 className="hero__title">{content.heroHeadline}</h1>
          <p className="hero__sub">{content.heroSubhead}</p>

          <div className="hero__cta-row">
            <Link
              href={content.heroPrimaryCtaHref || "#topics"}
              className="btn btn--primary"
            >
              {content.heroPrimaryCtaLabel}
              <ArrowRight />
            </Link>
            {content.heroSecondaryLabel ? (
              <Link href="/quick-answers" className="btn btn--ghost">
                {content.heroSecondaryLabel}
              </Link>
            ) : null}
          </div>

          <SearchBox
            index={searchIndex}
            placeholder={content.searchPlaceholder}
            examples={content.searchExamples ?? []}
          />
        </div>
      </header>

      {/* TOPICS */}
      <section className="block section" id="topics">
        <div className="container">
          {content.topicsEyebrow ? (
            <p className="eyebrow">{content.topicsEyebrow}</p>
          ) : null}
          <h2 className="section-title" style={{ marginTop: 12 }}>
            {content.topicsTitle}
          </h2>
          {content.topicsIntro ? (
            <p className="section-intro">{content.topicsIntro}</p>
          ) : null}

          <div className="topics__grid">
            {topics.map((t) => (
              <Link
                key={t.slug}
                href={`/topics/${t.slug}`}
                className="topic-card"
              >
                <span className="topic-card__icon">
                  <TopicIcon iconKey={t.iconKey} />
                </span>
                <h3 className="topic-card__title">{t.title}</h3>
                <p className="topic-card__summary">{t.summary}</p>
                <div className="topic-card__foot">
                  <span>{answerCount(t.count)}</span>
                  <span className="topic-card__arrow">
                    <ArrowRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how section" id="how">
        <div className="container block how__inner">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="section-title" style={{ marginTop: 12 }}>
              {content.howTitle}
            </h2>
          </div>
          <p className="how__body">{content.howBody}</p>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="trust section">
        <div className="container trust__inner">
          {content.trustItems?.map((item) => (
            <span key={item} className="trust__item">
              <Check className="trust__check" />
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* QUICK ANSWERS PREVIEW */}
      <section className="block section">
        <div className="container">
          <p className="eyebrow">Quick answers</p>
          <h2 className="section-title" style={{ marginTop: 12 }}>
            {content.quickTitle}
          </h2>
          {content.quickIntro ? (
            <p className="section-intro">{content.quickIntro}</p>
          ) : null}

          <div className="qa__list">
            {quickPreview.map((q) => {
              const href = q.relatedSlug
                ? `/help/${q.relatedSlug}`
                : "/quick-answers";
              return (
                <Link key={q.question} href={href} className="qa-item">
                  <div className="qa-item__q">{q.question}</div>
                  <p className="qa-item__a">{q.answer}</p>
                </Link>
              );
            })}
          </div>

          <div className="qa__cta">
            <Link href="/quick-answers" className="btn btn--ghost">
              {content.quickCtaLabel || "See all quick answers"}
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter section" id="newsletter">
        <div className="container block">
          <div className="newsletter__box">
            <h2 className="newsletter__title">{content.newsletterTitle}</h2>
            {content.newsletterBody ? (
              <p className="newsletter__body">{content.newsletterBody}</p>
            ) : null}
            <div className="newsletter__form">
              <input
                className="newsletter__input"
                type="email"
                placeholder={content.newsletterPlaceholder || "your@email.com"}
                aria-label="Email address"
              />
              <button type="button" className="btn newsletter__btn">
                {content.newsletterCta || "Subscribe"}
              </button>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter content={content} />
    </>
  );
}
