import { ArrowRight, ArrowUpRight, CircleCheck, Mail, Phone } from "lucide-react";
import { AppLink } from "../components/AppLink";
import { PageBanner } from "../components/PageBanner";
import { AdmissionBand } from "../components/AdmissionBand";
import { ASSETS, EXTERNAL_LINKS, UNIVERSITY_STATS } from "../data/siteContent";

export function EditorialPage({ page }) {
  return (
    <>
      <PageBanner
        image={page.bannerImage}
        alt={page.title}
        breadcrumb={page.breadcrumb}
        title={page.title}
        subtitle={page.subtitle}
      />

      <section className="section editorial-section">
        <div className="site-container content-grid">
          <div className="editorial">
            <h2>{page.heading}</h2>
            {page.image && (
              <img
                src={page.image}
                alt={page.imageAlt || page.title}
                className="editorial-image"
              />
            )}
            {page.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}

            {page.highlights && (
              <>
                <h3>{page.highlightsTitle}</h3>
                <ul className="highlight-grid">
                  {page.highlights.map((item) => (
                    <li key={item} className="highlight-item">
                      <CircleCheck size={18} strokeWidth={1.8} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <div className="mt-8">
              <AppLink to="/contact" className="text-link">
                Request Admission or Campus Information
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </AppLink>
            </div>
          </div>

          <aside className="editorial-aside">
            <div className="aside-card">
              <div className="aside-card-title">{page.sidebarTitle}</div>
              <nav className="aside-links" aria-label={page.sidebarTitle}>
                {page.sidebarLinks.map((link) => (
                  <AppLink key={link.label} to={link.href} external={link.external}>
                    <span>{link.label}</span>
                    {link.external ? (
                      <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                    )}
                  </AppLink>
                ))}
              </nav>
            </div>

            <div className="aside-card">
              <div className="aside-card-title">At a Glance</div>
              <div className="aside-stats">
                {UNIVERSITY_STATS.map((stat) => (
                  <div key={stat.value} className="aside-stat">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="aside-cta">
              <img src={ASSETS.campusDay} alt="" aria-hidden="true" loading="lazy" />
              <div className="aside-cta-body">
                <div className="aside-cta-eyebrow">Admissions Open</div>
                <h3>Begin your journey at Ganpat University.</h3>
                <AppLink
                  to={EXTERNAL_LINKS.admissionPortal}
                  external
                  className="aside-cta-button bg-gold"
                >
                  Apply Now
                  <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                </AppLink>
                <div className="aside-cta-contact">
                  <a href={EXTERNAL_LINKS.phoneHref}>
                    <Phone size={13} strokeWidth={2} aria-hidden="true" />
                    {EXTERNAL_LINKS.phoneLabel}
                  </a>
                  <a href={EXTERNAL_LINKS.emailHref}>
                    <Mail size={13} strokeWidth={2} aria-hidden="true" />
                    {EXTERNAL_LINKS.emailLabel}
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <AdmissionBand />
    </>
  );
}
