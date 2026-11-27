import { ArrowRight } from "lucide-react";
import { FACULTY_PROGRAMS } from "../data/siteContent";
import { AppLink } from "./AppLink";

export function AcademicsSection() {
  return (
    <section id="academics" className="section bg-muted">
      <div className="site-container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Academics &amp; Programs</div>
            <h2 className="display-title">Find what moves you forward.</h2>
          </div>
          <AppLink className="text-link" to="/faculties">
            Explore All Faculties
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </AppLink>
        </div>

        <div className="program-grid">
          {FACULTY_PROGRAMS.map((program) => (
            <article key={program.code} className="program-card">
              <AppLink to={program.href} className="block">
                <img
                  src={program.image}
                  className="program-card-image"
                  alt={program.alt}
                  loading="lazy"
                />
              </AppLink>
              <div className="program-card-content">
                <div className="text-[9px] text-muted-foreground mb-2">
                  FACULTY {program.code}
                </div>
                <h3>
                  <AppLink to={program.href}>{program.title}</AppLink>
                </h3>
                <p>{program.description}</p>
                <AppLink to={program.href} className="text-link">
                  Explore Faculty
                  <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
                </AppLink>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-center mt-5">
          <AppLink className="text-link" to="/programs">
            Discover Undergraduate, Postgraduate &amp; Doctoral Programs
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </AppLink>
        </div>
      </div>
    </section>
  );
}
