import { ArrowRight } from "lucide-react";
import { NEWS_ITEMS } from "../data/siteContent";
import { AppLink } from "../components/AppLink";
import { PageBanner } from "../components/PageBanner";
import { AdmissionBand } from "../components/AdmissionBand";

export function NewsDetailPage({ slug }) {
  const article =
    NEWS_ITEMS.find((item) => item.slug === slug) || NEWS_ITEMS[0];
  const otherStories = NEWS_ITEMS.filter((item) => item.slug !== article.slug);

  return (
    <>
      <PageBanner
        image={article.image}
        alt={article.alt}
        breadcrumb={[
          { label: "News & Events", href: "/news" },
          { label: article.category },
        ]}
        title={article.title}
        subtitle={`${article.category} · ${article.meta}`}
      />

      <section className="section">
        <div className="site-container content-grid">
          <div className="editorial">
            <img
              src={article.image}
              alt={article.alt}
              className="editorial-image"
            />
            {article.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}

            <div className="mt-6">
              <AppLink to="/news" className="text-link">
                Back to All News &amp; Events
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </AppLink>
            </div>
          </div>

          <aside className="sidebar">
            <h3>More Stories</h3>
            {otherStories.map((item) => (
              <AppLink key={item.slug} to={item.href}>
                <span>{item.title}</span>
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </AppLink>
            ))}
          </aside>
        </div>
      </section>

      <AdmissionBand />
    </>
  );
}
