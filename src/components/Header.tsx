import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "./Icon";
import { assetUrl } from "../utils";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const marker = document.getElementById("page-top");
    if (!marker) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setScrolled(!entry.isIntersecting);
    });
    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  function closeMenu() {
    setOpen(false);
  }
  const navigation = (
    <>
      <NavLink to="/" end onClick={closeMenu}>
        الرئيسية
      </NavLink>
      <NavLink
        to="/blog"
        onClick={closeMenu}
        className={() => (pathname.startsWith("/blog") ? "active" : "")}
      >
        المدونة
      </NavLink>
      <NavLink to="/about" onClick={closeMenu}>
        من نحن
      </NavLink>
    </>
  );

  return (
    <header
      className={`site-header ${scrolled ? "is-scrolled" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
      <div className="container">
        <div className="header-inner">
          <Link
            className="brand"
            to="/"
            aria-label="عدسة - الرئيسية"
            onClick={closeMenu}
          >
            <span className="brand-image">
              <img
                src={assetUrl("images/logo.png")}
                alt=""
                width="48"
                height="48"
              />
            </span>
            <span>
              <strong>عدسة</strong>
              <small>عالم التصوير الفوتوغرافي</small>
            </span>
          </Link>
          <nav aria-label="القائمة الرئيسية" className="main-nav">
            {navigation}
          </nav>
          <div className="header-actions">
            <Link
              className="icon-button header-search"
              to="/blog?focus=search"
              aria-label="البحث في المقالات"
              onClick={closeMenu}
            >
              <Icon name="search" />
            </Link>
            <Link
              className="button button-primary header-read"
              to="/blog"
              onClick={closeMenu}
            >
              ابدأ القراءة
            </Link>
          </div>
          <button
            className="icon-button menu-button"
            type="button"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} size={24} />
          </button>
        </div>
        <div
          className={`mobile-navigation ${open ? "is-open" : ""}`}
          id="mobile-navigation"
          inert={!open}
        >
          <nav aria-label="قائمة الموبايل">
            {navigation}
            <Link
              className="button button-primary"
              to="/blog"
              onClick={closeMenu}
            >
              ابدأ القراءة
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
