import type { Category, SiteInfo } from "../types";
import { Link } from "react-router-dom";
import Newsletter from "./Newsletter";
import Icon from "./Icon";

interface FooterProps {
  categories: Category[];
  siteInfo: SiteInfo;
}

export default function Footer({ categories, siteInfo }: FooterProps) {
  const links = [
    ["/", "الرئيسية"],
    ["/blog", "المدونة"],
    ["/about", "من نحن"],
  ] as const;
  return (
    <footer className="site-footer">
      <div className="footer-glow footer-glow-one" />
      <div className="footer-glow footer-glow-two" />
      <div className="container footer-grid">
        <div className="footer-about">
          <Link className="footer-brand" to="/">
            <span>ع</span>
            <strong>عدسة</strong>
          </Link>
          <p>{siteInfo.description}</p>
          <div className="social-links">
            {(Object.keys(siteInfo.social) as (keyof SiteInfo["social"])[]).map(
              (name) => (
                <a
                  key={name}
                  href={siteInfo.social[name]}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                >
                  <Icon name={name} size={20} />
                </a>
              ),
            )}
          </div>
        </div>
        <div>
          <h3>استكشف</h3>
          <ul>
            {links.map(([to, label]) => (
              <li key={to}>
                <Link to={to}>
                  <Icon name="chevron" size={16} />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>التصنيفات</h3>
          <ul>
            {categories.slice(0, 4).map((category) => (
              <li key={category.name}>
                <Link
                  to={`/blog?category=${encodeURIComponent(category.name)}`}
                >
                  <Icon name="chevron" size={16} />
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>ابقى على اطلاع</h3>
          <p>اشترك للحصول على أحدث المقالات والتحديثات.</p>
          <Newsletter compact />
        </div>
      </div>
      <div className="footer-bottom-border">
        <div className="container footer-bottom">
          <p>
            © 2026 عدسة. صنع بكل <Icon name="heart" size={14} /> جميع الحقوق
            محفوظة.
          </p>
          <div className="footer-legal-links">
            <Link to="/privacy">سياسة الخصوصية</Link>
            <Link to="/terms">شروط الخدمة</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
