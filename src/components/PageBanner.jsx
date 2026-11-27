import { ChevronRight } from "lucide-react";
import { AppLink } from "./AppLink";

export function PageBanner({ image, alt, breadcrumb = [], title, subtitle }) {
  return (
    <section className="page-banner">
      <img src={image} alt={alt || title} />
      <div className="site-container page-banner-inner">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <AppLink to="/">Home</AppLink>
          {breadcrumb.map((item) => (
            <span key={item.label} className="inline-flex items-center gap-2">
              <ChevronRight size={11} strokeWidth={2} aria-hidden="true" />
              {item.href ? (
                <AppLink to={item.href}>{item.label}</AppLink>
              ) : (
                <span>{item.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}
