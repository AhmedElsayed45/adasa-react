import type { BlogData } from "../types";
import { Link, useOutletContext } from "react-router-dom";
import Icon from "../components/Icon";
import PostCard from "../components/PostCard";
import SectionHeading from "../components/SectionHeading";
import Newsletter from "../components/Newsletter";
import { categoryIcons } from "../utils";

export default function Home() {
  const { posts, categories } = useOutletContext<BlogData>();
  const featured = posts.filter((post) => post.featured).slice(0, 3);
  const latest = posts.filter((post) => !post.featured).slice(0, 3);

  return (
    <>
      <section className="home-hero grid-background">
        <div className="ambient ambient-orange" />
        <div className="ambient ambient-yellow" />
        <div className="ambient ambient-center" />
        <div className="container hero-content">
          <span className="eyebrow">
            <span className="small-dot" />
            مرحباً بك في عدسة
          </span>
          <h1>
            اكتشف <span className="accent">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>
          <p>
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/blog">
              استكشف المقالات <Icon name="arrow" />
            </Link>
            <Link className="button button-outline" to="/about">
              <Icon name="info" />
              اعرف المزيد
            </Link>
          </div>
          <div className="stats-grid">
            {(
              [
                ["article", "+50", "مقالة"],
                ["users", "+10ألف", "قارئ"],
                ["folder", "4", "تصنيفات"],
                ["pen", "6", "كاتب"],
              ] as const
            ).map(([icon, value, label]) => (
              <div className="stat" key={label}>
                <Icon name={icon} size={24} />
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section featured-section">
        <div className="container">
          <SectionHeading
            label="مميز"
            title="مقالات مختارة"
            description="محتوى منتقى لبدء رحلة تعلمك"
            linkText="عرض الكل"
          />
          <div className="featured-list">
            {featured.map((post) => (
              <PostCard key={post.id} post={post} featured />
            ))}
          </div>
        </div>
      </section>
      <section className="section category-section">
        <div className="container">
          <SectionHeading
            label="التصنيفات"
            title="استكشف حسب الموضوع"
            description="اعثر على محتوى مصمم حسب اهتماماتك"
          />
          <div className="category-grid">
            {categories.map((category) => (
              <Link
                className="category-card"
                key={category.name}
                to={`/blog?category=${encodeURIComponent(category.name)}`}
              >
                <span className={`category-icon ${category.color}`}>
                  <Icon name={categoryIcons[category.name]} size={20} />
                </span>
                <h3>{category.name}</h3>
                <p>{category.count} مقالة</p>
                <Icon className="category-arrow" name="chevron" size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            label="الأحدث"
            title="أحدث المقالات"
            description="محتوى جديد طازج من المطبعة"
            linkText="عرض جميع المقالات"
          />
          <div className="posts-grid">
            {latest.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
      <section className="section newsletter-section">
        <div className="container">
          <Newsletter />
        </div>
      </section>
    </>
  );
}
