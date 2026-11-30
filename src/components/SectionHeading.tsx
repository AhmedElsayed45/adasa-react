import { Link } from "react-router-dom";
import Icon from "./Icon";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  linkText?: string;
  decorated?: boolean;
}

export default function SectionHeading({
  label,
  title,
  description,
  linkText,
  decorated = false,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        {label && (
          <span className="eyebrow">
            <span className="small-dot" />
            {label}
          </span>
        )}
        <h2 className={decorated ? "values-title" : undefined}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {linkText && (
        <Link className="section-link" to="/blog">
          {linkText}
          <Icon name="arrow" size={linkText === "عرض الكل" ? 16 : 20} />
        </Link>
      )}
    </div>
  );
}
