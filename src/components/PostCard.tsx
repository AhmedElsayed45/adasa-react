import type { Post } from "../types";
import { Link } from "react-router-dom";
import { formatDate } from "../utils";
import Icon from "./Icon";

interface PostCardProps {
  post: Post;
  featured?: boolean;
  view?: "grid" | "list" | "related";
}

export default function PostCard({
  post,
  featured = false,
  view = "grid",
}: PostCardProps) {
  const list = view === "list";
  const related = view === "related";
  const Heading = featured || list ? "h2" : "h3";
  return (
    <article
      className={`post-card ${featured ? "featured-card" : ""} ${list ? "list-card" : ""} ${related ? "related-card" : ""}`}
    >
      <Link className="card-link" to={`/blog/${post.slug}`}>
        <div className="post-image">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            width="800"
            height="400"
          />
          <div className="image-overlay" />
          {featured ? (
            <span className="featured-badge">
              <Icon name="star" size={14} />
              مميز
            </span>
          ) : (
            !list && <span className="category-badge">{post.category}</span>
          )}
        </div>
        <div className="post-body">
          {!related && (
            <div className="post-meta">
              {(featured || list) && (
                <span className="category-inline">{post.category}</span>
              )}
              <span>
                <Icon name="clock" size={16} />
                {post.readTime}
              </span>
              {!featured && (
                <>
                  {!list && <span className="meta-dot" />}
                  <span>
                    {list && <Icon name="calendar" size={16} />}
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </span>
                </>
              )}
            </div>
          )}
          <Heading>{post.title}</Heading>
          {!related && <p>{post.excerpt}</p>}
          <div className="card-bottom">
            <div className="author">
              <span className="avatar-wrap">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  loading="lazy"
                  width={featured ? 48 : list ? 40 : related ? 28 : 36}
                  height={featured ? 48 : list ? 40 : related ? 28 : 36}
                />
                {featured && <span className="author-dot" />}
              </span>
              <div>
                <strong>{post.author.name}</strong>
                {!related && (
                  <small>
                    {featured ? formatDate(post.date) : post.author.role}
                  </small>
                )}
              </div>
            </div>
            {featured || list ? (
              <span className="read-article">
                اقرأ المقال
                <Icon name="arrow" size={20} />
              </span>
            ) : related ? (
              <span className="related-read-time">{post.readTime}</span>
            ) : (
              <span className="card-arrow">
                <Icon name="chevron" size={16} />
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
