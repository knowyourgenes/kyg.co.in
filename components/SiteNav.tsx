import Link from "next/link";
import type { HomepageContent } from "../sanity/fetch";
import { LogoMark } from "./Icons";

export default function SiteNav({ content }: { content: HomepageContent }) {
  return (
    <nav className="nav section">
      <div className="container nav__inner">
        <Link
          href="/"
          className="brand"
          aria-label={`${content.brandName}${content.brandTld}`}
        >
          <span className="brand__mark">
            <LogoMark />
          </span>
          <span className="brand__text">
            <span className="brand__name">
              {content.brandName}
              <span>{content.brandTld}</span>
            </span>
            {content.tagline ? (
              <span className="brand__tag">{content.tagline}</span>
            ) : null}
          </span>
        </Link>

        <div className="nav__links">
          {content.navLinks?.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              className="nav__link"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {content.navCtaLabel ? (
          <Link
            href={content.navCtaHref || "#"}
            className="btn btn--primary nav__cta"
          >
            {content.navCtaLabel}
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
