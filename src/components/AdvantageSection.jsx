import {
  BriefcaseBusiness,
  Building2,
  Earth,
  FlaskConical,
  GraduationCap,
  Sprout,
} from "lucide-react";
import { STRENGTHS } from "../data/siteContent";

const STRENGTH_ICONS = {
  graduationCap: GraduationCap,
  briefcase: BriefcaseBusiness,
  flask: FlaskConical,
  building: Building2,
  earth: Earth,
  sprout: Sprout,
};

export function AdvantageSection() {
  return (
    <section id="advantage" className="section">
      <div className="site-container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">The Ganpat Advantage</div>
            <h2 className="display-title">An education. A world of difference.</h2>
          </div>
        </div>

        <div className="strength-grid">
          {STRENGTHS.map((item) => {
            const Icon = STRENGTH_ICONS[item.icon];
            return (
              <div key={item.title} className="strength">
                <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
