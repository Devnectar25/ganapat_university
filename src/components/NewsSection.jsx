import { ArrowRight } from "lucide-react";
import { NEWS_ITEMS } from "../data/siteContent";
import { AppLink } from "./AppLink";

export function NewsSection() {
  return (
    <section id="news" className="section">
      <div className="site-container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">News &amp; Events</div>
            <h2 className="display-title">Ideas, moments, and milestones.</h2>
          </div>
          <AppLink className="text-link" to="/news">
            All News &amp; Events
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </AppLink>
        </div>

        <div className="news-grid">
          {NEWS_ITEMS.map((article) => (
            <article key={article.slug} className="news-card">
              <AppLink to={article.href}>
                <img src={article.image} alt={article.alt} loading="lazy" />
              </AppLink>
              <div className="news-meta">
                <span>{article.category}</span>
                <span>{article.meta}</span>
              </div>
              <h3>
                <AppLink to={article.href}>{article.title}</AppLink>
              </h3>
              <AppLink className="text-link" to={article.href}>
                Read Story
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </AppLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
