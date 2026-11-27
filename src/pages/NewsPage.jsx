import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ASSETS, NEWS_ITEMS } from "../data/siteContent";
import { AppLink } from "../components/AppLink";
import { PageBanner } from "../components/PageBanner";
import { AdmissionBand } from "../components/AdmissionBand";

const CATEGORIES = ["All", "Research", "Upcoming event", "University news"];

export function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const visibleItems =
    selectedCategory === "All"
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <>
      <PageBanner
        image={ASSETS.life}
        alt="Ganpat University News & Events"
        breadcrumb={[{ label: "News & Events" }]}
        title="News & Events"
        subtitle="Ideas, moments, and milestones from across Ganpat University's academic, research, and student communities."
      />

      <section className="section">
        <div className="site-container">
          <div className="filters">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`h-9 rounded-md px-3.5 text-xs font-medium cursor-pointer transition-colors border ${
                    active
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-primary border-border hover:bg-muted"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="news-grid">
            {visibleItems.map((article) => (
              <article key={article.slug} className="news-card">
                <AppLink to={article.href}>
                  <img src={article.image} alt={article.alt} />
                </AppLink>
                <div className="news-meta">
                  <span>{article.category}</span>
                  <span>{article.meta}</span>
                </div>
                <h3>
                  <AppLink to={article.href}>{article.title}</AppLink>
                </h3>
                <p className="body-copy mt-2">{article.summary}</p>
                <AppLink className="text-link" to={article.href}>
                  Read Story
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                </AppLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AdmissionBand />
    </>
  );
}
