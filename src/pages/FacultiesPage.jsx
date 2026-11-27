import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ASSETS, FACULTY_PROGRAMS } from "../data/siteContent";
import { AppLink } from "../components/AppLink";
import { PageBanner } from "../components/PageBanner";
import { AdmissionBand } from "../components/AdmissionBand";

export function FacultiesPage() {
  return (
    <>
      <PageBanner
        image={ASSETS.engineering}
        alt="Ganpat University Schools & Faculties"
        breadcrumb={[
          { label: "Academics", href: "/programs" },
          { label: "Schools & Faculties" },
        ]}
        title="Schools & Faculties"
        subtitle="Explore Ganpat University's multidisciplinary faculties combining foundational theory, laboratory practice, and industry partnerships."
      />

      <section className="section bg-muted">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Constituent Faculties</div>
              <h2 className="display-title">Find what moves you forward.</h2>
            </div>
            <AppLink className="text-link" to="/programs">
              Browse All Programs
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </AppLink>
          </div>

          <div className="program-grid">
            {FACULTY_PROGRAMS.map((faculty) => (
              <article key={faculty.code} className="program-card">
                <img
                  src={faculty.image}
                  className="program-card-image"
                  alt={faculty.alt}
                />
                <div className="program-card-content">
                  <div className="text-[9px] text-muted-foreground mb-2">
                    FACULTY {faculty.code}
                  </div>
                  <h3>{faculty.title}</h3>
                  <p>{faculty.description}</p>
                  <div className="flex items-center justify-between gap-2">
                    <AppLink to={faculty.href} className="text-link">
                      View Programs
                      <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
                    </AppLink>
                    <AppLink
                      to={faculty.externalHref}
                      external
                      className="text-link text-muted-foreground"
                    >
                      Portal
                      <ArrowUpRight size={12} strokeWidth={2} aria-hidden="true" />
                    </AppLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AdmissionBand />
    </>
  );
}
