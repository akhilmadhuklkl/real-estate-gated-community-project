import Link from "next/link";

import { footerNavigation } from "@/config/navigation";
import { BrandMark } from "./brand-mark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__lead shell">
        <div>
          <p className="eyebrow">Explore the product</p>
          <h2>A complete AI-enabled property experience.</h2>
        </div>
        <Link className="footer-visit" href="/contact#schedule-visit">
          View the case study <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="site-footer__body shell">
        <BrandMark inverse />
        <nav aria-label="Footer navigation">
          {footerNavigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="site-footer__document">
          <p>Portfolio documentation</p>
          <Link href="/portfolio">
            View case study <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <div className="site-footer__legal shell">
        <p>
          Fictional demonstration product · no properties are offered for sale.
        </p>
        <p>© {new Date().getFullYear()} Thalivoryn Grove</p>
      </div>
    </footer>
  );
}
