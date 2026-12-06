import type { BlogData } from "../types";
import { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useOutletContext,
  useParams,
} from "react-router-dom";
import Icon from "../components/Icon";
import PostCard from "../components/PostCard";
import NotFound from "./NotFound";
import { formatDate } from "../utils";

export default function PostDetails() {
  const { posts } = useOutletContext<BlogData>();
  const { slug } = useParams();
  const { pathname, search } = useLocation();
  const [copyMessage, setCopyMessage] = useState("");
  const post = posts.find((item) => item.slug === slug);

  useEffect(() => {
    document.title = post ? `${post.title} | عدسة` : "الصفحة غير موجودة | عدسة";
    setCopyMessage("");
  }, [post]);

  if (!post) return <NotFound />;

  const paragraphs = post.content.split("\n\n").filter(Boolean);
  const headings = paragraphs
    .filter((paragraph) => paragraph.startsWith("## "))
    .map((paragraph) => paragraph.slice(3));
  const related = posts
    .filter((item) => item.category === post.category && item.id !== post.id)
    .slice(0, 3);
  const shareUrl =
    typeof window !== "undefined"
      ? window.location.hash.startsWith("#/")
        ? `${window.location.href.split("#")[0]}#${pathname}${search}`
        : window.location.href.split("#")[0] || ""
      : "";
  let headingIndex = -1;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopyMessage("تم نسخ رابط المقال");
    } catch {
      setCopyMessage("انسخ رابط المقال من شريط العنوان");
    }
  }

  return (
    <>
      <article>
        <header className="article-hero">
          <img
            className="article-cover"
            src={post.image}
            alt={post.title}
            width="800"
            height="400"
            fetchPriority="high"
          />
          <div className="article-shade" />
          <div className="container article-hero-content">
            <nav className="breadcrumbs" aria-label="مسار المقال">
              <Link to="/" aria-label="الرئيسية">
                <Icon name="home" size={14} family="solid" />
              </Link>
              <Icon name="chevron" size={12} family="solid" />
              <Link to="/blog">المدونة</Link>
              <Icon name="chevron" size={12} family="solid" />
              <span>{post.category}</span>
            </nav>
            <div className="article-title">
              <div className="article-title-inner">
                <div className="article-meta">
                  <Link
                    className="category-pill"
                    to={`/blog?category=${encodeURIComponent(post.category)}`}
                  >
                    {post.category}
                  </Link>
                  <div className="article-meta-details">
                    <span>
                      <Icon name="calendar" size={14} family="regular" />
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                    </span>
                    <span>
                      <Icon name="clock" size={14} family="regular" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
                <h1>{post.title}</h1>
                <div className="author article-author">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    width="56"
                    height="56"
                  />
                  <div>
                    <strong>{post.author.name}</strong>
                    <small>{post.author.role}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
        <div className="container article-layout">
          <div className="article-content">
            <blockquote>"{post.excerpt}"</blockquote>
            <div className="article-text">
              {paragraphs.map((paragraph, index) => {
                if (paragraph.startsWith("## ")) {
                  headingIndex += 1;
                  return (
                    <h2 id={`section-${headingIndex}`} key={index}>
                      <span className="article-heading-icon">
                        <Icon name="camera" size={16} />
                      </span>
                      {paragraph.slice(3)}
                    </h2>
                  );
                }
                return <p key={index}>{paragraph}</p>;
              })}
            </div>
            <div className="article-tags">
              <h3>
                <span className="article-heading-icon">
                  <Icon name="tags" size={16} />
                </span>
                الوسوم
              </h3>
              <div>
                {post.tags.map((tag) => (
                  <Link
                    to={`/blog?search=${encodeURIComponent(tag)}`}
                    key={tag}
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
            <div className="article-share">
              <h3>
                <span className="article-heading-icon">
                  <Icon name="share" size={16} />
                </span>
                شارك المقال
              </h3>
              <div className="share-buttons">
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="مشاركة على إكس"
                >
                  <Icon name="x-twitter" size={16} family="brands" />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="مشاركة على لينكدإن"
                >
                  <Icon name="linkedin-in" size={16} family="brands" />
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${shareUrl}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="مشاركة على واتساب"
                >
                  <Icon name="whatsapp" size={16} family="brands" />
                </a>
                <button onClick={copyLink} aria-label="نسخ رابط المقال">
                  <Icon
                    name={copyMessage.startsWith("تم") ? "check" : "link"}
                    size={16}
                  />
                </button>
              </div>
              <span className="copy-message" role="status">
                {copyMessage}
              </span>
            </div>
            <div className="writer-card">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                width="80"
                height="80"
              />
              <div>
                <span className="accent">كاتب المقال</span>
                <h3>{post.author.name}</h3>
                <p className="writer-role">{post.author.role}</p>
                <p>
                  {post.author.role} شغوف بمشاركة المعرفة والخبرات في عالم
                  التصوير الفوتوغرافي.
                </p>
              </div>
            </div>
          </div>
          <aside className="article-sidebar">
            <div className="contents-card">
              <h2>
                <span className="sidebar-icon">
                  <Icon name="list" size={16} family="solid" />
                </span>
                محتويات المقال
              </h2>
              <ol>
                {headings.map((heading, index) => (
                  <li key={heading}>
                    <Link to={{ pathname, search, hash: `#section-${index}` }}>
                      <span>{index + 1}</span>
                      {heading}
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
            <div className="reading-card">
              <div>
                <Icon name="clock" size={20} family="regular" />
                <strong>{post.readTime}</strong>
                <small>وقت القراءة</small>
              </div>
              <div>
                <Icon name="calendar" size={20} family="regular" />
                <strong>
                  {new Date(`${post.date}T12:00:00`).toLocaleDateString(
                    "ar-EG",
                    { day: "numeric", month: "long" },
                  )}
                </strong>
                <small>تاريخ النشر</small>
              </div>
            </div>
            <div className="sidebar-promo">
              <span className="sidebar-icon">
                <Icon name="envelope" size={20} />
              </span>
              <h2>لا تفوّت جديدنا</h2>
              <p>اشترك للحصول على أحدث المقالات</p>
              <Link className="button button-primary" to="/blog">
                تصفح المزيد
              </Link>
            </div>
          </aside>
        </div>
      </article>
      {related.length > 0 && (
        <section className="section related-section">
          <div className="container">
            <div className="related-inner">
              <div className="related-heading">
                <div>
                  <span className="related-heading-icon">
                    <Icon name="images" size={20} />
                  </span>
                  <div>
                    <h2>مقالات قد تعجبك</h2>
                    <p>استكشف المزيد من المحتوى المميز</p>
                  </div>
                </div>
                <Link to="/blog">
                  عرض الكل
                  <Icon name="arrow" size={16} family="solid" />
                </Link>
              </div>
              <div className="posts-grid">
                {related.map((item) => (
                  <PostCard key={item.id} post={item} view="related" />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
