import type { BlogData } from "../types";
import { useState } from "react";
import { useOutletContext, useSearchParams } from "react-router-dom";
import Icon from "../components/Icon";
import PostCard from "../components/PostCard";
import { normalizeText } from "../utils";

export default function Blog() {
  const { posts, categories } = useOutletContext<BlogData>();
  const [params, setParams] = useSearchParams();
  const [view, setView] = useState<"grid" | "list">("grid");
  const category = params.get("category") || "";
  const search = params.get("search") || "";
  const pageSize = 6;
  const filteredPosts = posts.filter((post) => {
    const matchesCategory = !category || post.category === category;
    const text = normalizeText(
      `${post.title} ${post.excerpt} ${post.author.name} ${post.tags.join(" ")}`,
    );
    return matchesCategory && text.includes(normalizeText(search));
  });
  const pageCount = Math.ceil(filteredPosts.length / pageSize);
  const requestedPage = Number(params.get("page"));
  const currentPage =
    Number.isInteger(requestedPage) && requestedPage > 0
      ? Math.min(requestedPage, Math.max(1, pageCount))
      : 1;
  const visiblePosts = filteredPosts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  function updateFilter(name: "search" | "category", value: string) {
    const updated = new URLSearchParams(params);
    if (value) updated.set(name, value);
    else updated.delete(name);
    updated.delete("page");
    updated.delete("focus");
    setParams(updated, { replace: true });
  }

  function changePage(page: number) {
    const updated = new URLSearchParams(params);
    if (page === 1) updated.delete("page");
    else updated.set("page", String(page));
    setParams(updated);
    document
      .getElementById("articles")
      ?.scrollIntoView({ behavior: "auto", block: "start" });
  }

  return (
    <>
      <section className="page-hero grid-background">
        <div className="ambient ambient-orange" />
        <div className="ambient ambient-yellow" />
        <div className="container">
          <span className="eyebrow">
            <Icon name="newspaper" size={16} />
            مدونتنا
          </span>
          <h1>
            استكشف <span className="accent">مقالاتنا</span>
          </h1>
          <p>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
        </div>
      </section>
      <section className="blog-toolbar">
        <div className="container toolbar-inner">
          <div className="search-field">
            <input
              type="search"
              aria-label="ابحث في المقالات"
              placeholder="ابحث في المقالات..."
              value={search}
              onChange={(event) => updateFilter("search", event.target.value)}
              autoFocus={params.get("focus") === "search"}
            />
            <Icon name="search" size={21} />
          </div>
          <div
            className="category-tabs"
            role="group"
            aria-label="تصنيف المقالات"
          >
            <button
              className={!category ? "selected" : ""}
              aria-pressed={!category}
              onClick={() => updateFilter("category", "")}
            >
              جميع المقالات
            </button>
            {categories.map((item) => (
              <button
                key={item.name}
                className={category === item.name ? "selected" : ""}
                aria-pressed={category === item.name}
                onClick={() => updateFilter("category", item.name)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="section blog-results container" id="articles">
        <div className="results-toolbar">
          <p role="status">
            عرض <strong>{filteredPosts.length}</strong>{" "}
            {category ? `مقالات في ${category}` : "مقالات"}
            {search && <span> للبحث «{search}»</span>}
          </p>
          <div
            className="view-toggle"
            role="group"
            aria-label="طريقة عرض المقالات"
          >
            <button
              aria-label="عرض شبكي"
              aria-pressed={view === "grid"}
              className={view === "grid" ? "selected" : ""}
              onClick={() => setView("grid")}
            >
              <Icon name="grid" />
            </button>
            <button
              aria-label="عرض قائمة"
              aria-pressed={view === "list"}
              className={view === "list" ? "selected" : ""}
              onClick={() => setView("list")}
            >
              <Icon name="list" />
            </button>
          </div>
        </div>
        {visiblePosts.length ? (
          <div className={view === "grid" ? "posts-grid" : "posts-list"}>
            {visiblePosts.map((post) => (
              <PostCard key={post.id} post={post} view={view} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Icon name="search" size={44} />
            <h2>لم نعثر على مقالات</h2>
            <p>جرّب كلمة بحث أخرى أو غيّر التصنيف.</p>
            <button
              className="button button-primary"
              onClick={() => setParams({})}
            >
              عرض جميع المقالات
            </button>
          </div>
        )}
        {pageCount > 1 && (
          <nav className="pagination" aria-label="ترقيم صفحات المقالات">
            <button
              aria-label="الصفحة السابقة"
              disabled={currentPage === 1}
              onClick={() => changePage(currentPage - 1)}
            >
              <Icon name="chevron" className="flip" size={20} />
            </button>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  aria-label={`الصفحة ${page}`}
                  aria-current={currentPage === page ? "page" : undefined}
                  className={currentPage === page ? "selected" : ""}
                  onClick={() => changePage(page)}
                >
                  {page}
                </button>
              ),
            )}
            <button
              aria-label="الصفحة التالية"
              disabled={currentPage === pageCount}
              onClick={() => changePage(currentPage + 1)}
            >
              <Icon name="chevron" size={20} />
            </button>
          </nav>
        )}
        {pageCount > 0 && (
          <p className="page-counter">
            صفحة {currentPage} من {pageCount}
          </p>
        )}
      </section>
    </>
  );
}
