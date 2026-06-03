import Link from "next/link";
import type { HomepageContent } from "../sanity/fetch";

export default function SiteFooter({ content }: { content: HomepageContent }) {
  return (
    <footer className="footer section">
      <div className="container footer__inner">
        <p className="footer__mission">{content.missionLine}</p>
        <div className="footer__row">
          <div className="footer__links">
            {content.footerLinks?.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className="footer__link"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="footer__copy">{content.footerCopy}</div>
        </div>
      </div>
    </footer>
  );
}
