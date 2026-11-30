import { BROCHURE, EMAIL } from "../data/goa";

export function AdmissionBand() {
  return (
    <section className="admission-section">
      <div className="site-container admission-band">
        <img src="/goa/campus-front.webp" alt="" loading="lazy" />
        <div className="admission-inner">
          <div className="eyebrow">Admissions at Ganpat University Goa</div>
          <h2>Ready to apply?</h2>
          <p>Start your application or get in touch with the admissions team.</p>
          <div className="hero-actions">
            <button type="button" className="goa-button goa-button-gold" aria-disabled="true">Apply Now</button>
            <a className="goa-button goa-button-outline" href={BROCHURE}>Admissions Brochure</a>
            <a className="goa-button goa-button-outline" href={`mailto:${EMAIL}`}>Email Admissions</a>
        </div>
      </div>
      </div>
    </section>
  );
}
