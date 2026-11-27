import { ArrowRight } from "lucide-react";
import { ASSETS, UNIVERSITY_STATS } from "../data/siteContent";
import { AppLink } from "./AppLink";

export function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="site-container">
        <div className="intro-grid">
          <div className="intro-image">
            <img
              src={ASSETS.indiaStudents}
              alt="Students learning together at Ganpat University"
              loading="lazy"
            />
            <div className="image-caption">
              <strong>2005</strong>
              <span>
                A legacy of learning.
                <br />
                A future of possibilities.
              </span>
            </div>
          </div>

          <div className="intro-copy">
            <div className="eyebrow">Welcome to Ganpat University</div>
            <h2 className="display-title">
              Rooted in values.
              <br />
              Inspired by possibility.
            </h2>
            <p className="body-copy">
              An education is more than a degree. It is the beginning of who you can become.
              At Ganpat University, academic excellence meets industrial relevance in a
              community driven by purpose.
            </p>
            <p className="body-copy">
              Established in 2005, our multidisciplinary, not-for-profit university in
              Gujarat is committed to social upliftment through education.
            </p>
            <AppLink className="text-link" to="/about">
              Discover Our University
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </AppLink>
          </div>
        </div>

        <div className="stat-strip">
          {UNIVERSITY_STATS.map((stat) => (
            <div key={stat.value} className="stat">
              <strong>{stat.value}</strong>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
