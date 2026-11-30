import { useEffect } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";

export default function NotFound() {
  useEffect(() => {
    document.title = "الصفحة غير موجودة | عدسة";
  }, []);

  return (
    <section className="not-found grid-background">
      <div className="ambient ambient-orange" />
      <div className="ambient ambient-yellow" />
      <div className="container">
        <h1>404</h1>
        <div className="sad-icon">
          <Icon name="sad" size={56} />
        </div>
        <h2>عفواً! الصفحة غير موجودة</h2>
        <p>
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار
          الصحيح.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/">
            <Icon name="home" />
            الذهاب للرئيسية
          </Link>
          <Link className="button button-outline" to="/blog">
            <Icon name="newspaper" />
            تصفح المقالات
          </Link>
        </div>
        <div className="help-links">
          <p>قد تجد هذه مفيدة:</p>
          <Link to="/blog">المدونة</Link>
          <span>•</span>
          <Link to="/about">من نحن</Link>
          <span>•</span>
          <Link to="/privacy">الخصوصية</Link>
        </div>
      </div>
    </section>
  );
}
