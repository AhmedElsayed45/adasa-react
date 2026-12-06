import type { FormEvent } from "react";
import { useState } from "react";
import Icon from "./Icon";
import { assetUrl } from "../utils";

interface NewsletterProps {
  compact?: boolean;
}

export default function Newsletter({ compact = false }: NewsletterProps) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const saved: unknown = JSON.parse(
        localStorage.getItem("adasa-newsletter") || "[]",
      );
      const emails: string[] = Array.isArray(saved)
        ? saved.filter(
            (item: unknown): item is string => typeof item === "string",
          )
        : [];
      const value = email.trim().toLowerCase();
      if (!emails.includes(value)) {
        localStorage.setItem(
          "adasa-newsletter",
          JSON.stringify([...emails, value]),
        );
      }
      setMessage("تم حفظ بريدك على هذا الجهاز. الإرسال البريدي غير مفعّل.");
      setEmail("");
    } catch {
      setMessage("تعذر حفظ بريدك على هذا الجهاز. حاول مرة أخرى.");
    }
  }

  return (
    <div className={compact ? "newsletter-compact" : "newsletter"}>
      {!compact && (
        <>
          <div className="newsletter-icon">
            <Icon name="mail" size={32} />
          </div>
          <h2>
            اشترك في <span className="accent">نشرتنا الإخبارية</span>
          </h2>
          <p>
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك
            الإلكتروني
          </p>
        </>
      )}
      <form className="subscribe-form" onSubmit={subscribe}>
        <input
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setMessage("");
          }}
          placeholder="أدخل بريدك الإلكتروني"
          aria-label={
            compact
              ? "البريد الإلكتروني للنشرة في التذييل"
              : "البريد الإلكتروني للنشرة"
          }
          required
          maxLength={254}
        />
        <button className="button button-primary" type="submit">
          {compact ? "اشترك" : "اشترك الآن"}
        </button>
      </form>
      <p className="form-message" role="status">
        {message}
      </p>
      {!compact && (
        <div className="newsletter-note">
          <div className="reader-count">
            <div className="avatar-stack">
              {[1, 2, 3].map((id) => (
                <img
                  key={id}
                  src={assetUrl(`images/readers/${id}.jpg`)}
                  alt=""
                  width="32"
                  height="32"
                  loading="lazy"
                />
              ))}
            </div>
            <span>
              انضم لـ <strong>+10,000</strong> مصور
            </span>
          </div>
          <span className="note-separator">•</span>
          <span>بدون إزعاج</span>
          <span className="note-separator">•</span>
          <span>إلغاء الاشتراك في أي وقت</span>
        </div>
      )}
    </div>
  );
}
