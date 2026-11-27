import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ASSETS, EXTERNAL_LINKS } from "../data/siteContent";
import { AppLink } from "../components/AppLink";
import { PageBanner } from "../components/PageBanner";

export function AdmissionsPage() {
  return (
    <>
      <PageBanner
        image={ASSETS.campusDay}
        alt="Ganpat University Admissions"
        breadcrumb={[{ label: "Admissions" }]}
        title="Admissions & Counselling"
        subtitle="Explore admissions, academic programs, scholarships, and guidance to begin your journey at Ganpat University."
      />

      <section className="section">
        <div className="site-container content-grid">
          <div className="editorial">
            <h2>Begin your application with clarity.</h2>
            <p>
              Whether you are applying for an undergraduate degree, postgraduate
              specialization, or doctoral research program, our admissions counsellors help
              you match your interests with the right constituent institute and curriculum.
            </p>
            <p>
              Prospective students can browse available programs online, connect directly
              with our admissions desk in Ganpat Vidyanagar, or submit an online
              application through the official Ganpat University Admission Portal.
            </p>

            <h3>Admission Steps</h3>
            <ul>
              <li>Explore undergraduate, postgraduate, and doctoral programs by faculty</li>
              <li>Review eligibility criteria and scholarship opportunities</li>
              <li>Submit an admission enquiry for personalized counselling support</li>
              <li>Complete your formal application on the official Admission Portal</li>
            </ul>

            <div className="flex flex-wrap gap-4 mt-6">
              <AppLink
                to={EXTERNAL_LINKS.admissionPortal}
                external
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm cursor-pointer transition-colors bg-gold text-primary hover:bg-gold/85 font-semibold h-10 rounded-md px-6"
              >
                Apply on Official Portal
                <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </AppLink>
              <AppLink
                to="/contact"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors border border-border text-primary bg-background hover:bg-muted h-10 rounded-md px-6"
              >
                Admission Enquiry
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </AppLink>
            </div>
          </div>

          <aside className="sidebar">
            <h3>Admissions Resources</h3>
            <AppLink to="/programs">
              <span>Academic Programs</span>
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </AppLink>
            <AppLink to="/faculties">
              <span>Schools &amp; Faculties</span>
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </AppLink>
            <AppLink to="/international">
              <span>International Admissions</span>
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </AppLink>
            <AppLink to={EXTERNAL_LINKS.scholarships} external>
              <span>Scholarships</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </AppLink>
            <AppLink to="/contact">
              <span>Contact Admissions Desk</span>
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </AppLink>
          </aside>
        </div>
      </section>
    </>
  );
}
