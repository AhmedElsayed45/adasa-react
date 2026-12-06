import type { BlogData } from "../types";
import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";
import Icon from "./Icon";
import { assetUrl } from "../utils";

export default function Layout() {
  const [data, setData] = useState<BlogData | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    const controller = new AbortController();
    setError(false);
    axios
      .get<BlogData>(assetUrl("data/posts.json"), { signal: controller.signal })
      .then((response) => {
        if (
          !Array.isArray(response.data.posts) ||
          !Array.isArray(response.data.categories) ||
          !response.data.siteInfo
        ) {
          throw new Error("Invalid posts data");
        }
        setData({
          ...response.data,
          posts: response.data.posts.map((post) => ({
            ...post,
            image: assetUrl(post.image),
            author: {
              ...post.author,
              avatar: assetUrl(post.author.avatar),
            },
          })),
        });
      })
      .catch((requestError: unknown) => {
        if (!axios.isCancel(requestError)) setError(true);
      });
    return () => controller.abort();
  }, [attempt]);

  useEffect(() => {
    if (hash) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ block: "start" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, data]);

  useEffect(() => {
    if (!["/", "/blog", "/about"].includes(pathname)) return;
    document.title =
      pathname === "/"
        ? "عدسة - عالم التصوير"
        : pathname === "/blog"
          ? "المدونة | عدسة"
          : pathname === "/about"
            ? "من نحن | عدسة"
            : "عدسة - عالم التصوير";
  }, [pathname]);

  return (
    <>
      <Link
        className="skip-link"
        to={{ pathname, search, hash: "#main-content" }}
      >
        انتقل إلى المحتوى
      </Link>
      <Header />
      <main id="main-content">
        <span id="page-top" className="scroll-marker" aria-hidden="true" />
        {error ? (
          <div className="status-state" role="alert">
            <Icon name="info" size={44} />
            <h1>تعذر تحميل المقالات</h1>
            <p>تأكد من تشغيل المشروع ثم حاول مرة أخرى.</p>
            <button
              className="button button-primary"
              onClick={() => setAttempt(attempt + 1)}
            >
              إعادة المحاولة
            </button>
          </div>
        ) : !data ? (
          <div className="status-state" role="status" aria-busy="true">
            <div className="loading-mark" />
            <p>جاري تحميل المقالات...</p>
          </div>
        ) : (
          <Outlet context={data} />
        )}
      </main>
      {data && <Footer categories={data.categories} siteInfo={data.siteInfo} />}
    </>
  );
}
