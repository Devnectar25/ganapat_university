import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ASSETS, EXTERNAL_LINKS } from "../data/siteContent";
import { AppLink } from "./AppLink";

export function AdmissionBand() {
  return (
    <section id="admissions" className="admission-band">
      <img src={ASSETS.campusDay} alt="Ganpat University campus" loading="lazy" />
      <div className="site-container admission-inner">
        <div className="eyebrow">Your next chapter starts here</div>
        <h2>Your Future Begins at Ganpat University</h2>
        <p>Bring your curiosity. Discover your possibilities. Make your mark.</p>
        <div className="hero-actions">
          <AppLink
            to={EXTERNAL_LINKS.admissionPortal}
            external
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring bg-gold text-primary hover:bg-gold/85 font-semibold shadow-none h-10 rounded-md px-8 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
          >
            Apply Now
            <ArrowUpRight size={24} strokeWidth={2} aria-hidden="true" />
          </AppLink>
          <AppLink
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring border border-primary-foreground/50 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 shadow-none h-10 rounded-md px-8 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
            to="/programs"
          >
            Explore Programs
            <ArrowRight size={24} strokeWidth={2} aria-hidden="true" />
          </AppLink>
          <AppLink
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring border border-primary-foreground/50 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 shadow-none h-10 rounded-md px-8 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
            to="/contact"
          >
            Admission Enquiry
            <ArrowRight size={24} strokeWidth={2} aria-hidden="true" />
          </AppLink>
        </div>
      </div>
    </section>
  );
}
