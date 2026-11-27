import { ArrowRight } from "lucide-react";
import { ASSETS } from "../data/siteContent";
import { AppLink } from "./AppLink";

export function ResearchSection() {
  return (
    <section id="research" className="section research-band">
      <div className="site-container research-grid">
        <div>
          <div className="eyebrow">Research &amp; Innovation</div>
          <h2 className="display-title">
            Ask bigger questions.
            <br />
            Create meaningful change.
          </h2>
          <p className="body-copy">
            From renewable energy and clean water to healthcare and the environment, our
            research connects ideas with the challenges that matter.
          </p>
          <p className="body-copy">
            Discover the Centre for Advanced Research Studies, student research projects,
            and a culture of innovation.
          </p>
          <AppLink className="text-link" to="/research">
            Explore Research &amp; Innovation
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </AppLink>
        </div>
        <img
          src={ASSETS.library}
          alt="Academic exploration at Ganpat University’s library"
          loading="lazy"
        />
      </div>
    </section>
  );
}
