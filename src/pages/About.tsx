import type { BlogData } from "../types";
import { Link, useOutletContext } from "react-router-dom";
import Icon from "../components/Icon";
import SectionHeading from "../components/SectionHeading";

export default function About() {
  const { posts, siteInfo } = useOutletContext<BlogData>();
  const authors = posts
    .map((post) => post.author)
    .filter(
      (author, index, all) =>
        all.findIndex((item) => item.name === author.name) === index,
    );

  return (
    <>
      <section className="page-hero about-hero grid-background">
        <div className="ambient ambient-orange" />
        <div className="ambient ambient-yellow" />
        <div className="container">
          <span className="eyebrow">
            <span className="small-dot" />
            من نحن
          </span>
          <h1>
            مهمتنا هي <span className="accent">الإعلام والإلهام</span>
          </h1>
          <p>
            {siteInfo.description} نحن شغوفون بمشاركة المعرفة ومساعدة المصورين
            على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>
          <div className="stats-grid">
            {(
              [
                ["users", "+2مليون", "قارئ شهرياً"],
                ["article", "+500", "مقالة منشورة"],
                ["pen", "+50", "كاتب خبير"],
                ["book", "+15", "تصنيف"],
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
      <section className="section about-section category-section">
        <div className="container">
          <SectionHeading
            title="قيمنا"
            decorated
            description="المبادئ التي توجه كل ما نقوم بإنشائه"
          />
          <div className="values-grid">
            {(
              [
                ["target", "الجودة أولاً", "محتوى مدروس ومكتوب بخبرة"],
                ["bolt", "تركيز عملي", "أمثلة واقعية يمكنك تطبيقها اليوم"],
                ["handshake", "المجتمع", "تعلم مع آلاف المصورين"],
                ["refresh", "دائماً محدث", "أحدث الاتجاهات وأفضل الممارسات"],
              ] as const
            ).map(([icon, title, description]) => (
              <div className="value-card" key={title}>
                <Icon name={icon} size={36} />
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section about-section" id="authors">
        <div className="container">
          <SectionHeading
            label="فريقنا"
            title="تعرف على كتابنا"
            description="فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع."
          />
          <div className="authors-grid">
            {authors.map((author) => (
              <div className="team-card" key={author.name}>
                <span className="team-avatar">
                  <img
                    src={author.avatar}
                    alt={author.name}
                    width="96"
                    height="96"
                    loading="lazy"
                  />
                  <span className="verified-badge">
                    <Icon name="check" size={12} />
                  </span>
                </span>
                <h3>{author.name}</h3>
                <p>{author.role}</p>
                <div className="team-socials">
                  {(["twitter", "github", "linkedin"] as const).map((name) => (
                    <a
                      key={name}
                      href={siteInfo.social[name]}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`عدسة على ${name}`}
                    >
                      <Icon name={name} size={16} />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="contact-section">
        <div className="container contact-panel">
          <h2>لديك أسئلة؟ دعنا نتحدث!</h2>
          <p>
            نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة،
            أو تريد فقط إلقاء التحية، لا تتردد في التواصل.
          </p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href={`mailto:${siteInfo.email}`}
            >
              <Icon name="mail" strokeWidth={2} />
              تواصل معنا
            </a>
            <Link className="button button-outline" to="/blog">
              تصفح المقالات
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
