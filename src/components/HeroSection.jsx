import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { PORTAL } from "../data/goa";

export function HeroSection() {
  return (
    <section className="hero">
      <img className="hero-image" src="/goa/campus-exterior.webp" alt="Ganpat University Goa transit campus" fetchPriority="high" />
      <div className="site-container hero-content">
        <div className="eyebrow">A world of possibilities. A place to belong.</div>
        <h1 className="hero-title">
          <span className="hero-line"><span>Ganpat University Goa.</span></span>{" "}
          <span className="hero-line"><span>Your future begins <em>here.</em></span></span>
        </h1>
        <p className="hero-copy">Study engineering, management or maritime disciplines in Verna, South Goa, at a university founded by the Ganpat &amp; Manju Foundation.</p>
        <div className="hero-actions">
          <a className="goa-button goa-button-gold" href="#academics">Explore Programmes <ArrowRight size={16} aria-hidden="true" /></a>
          <a className="goa-button goa-button-outline" href={PORTAL}>Apply Now <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="site-container hero-bottom">
        <span className="hero-location"><MapPin size={14} aria-hidden="true" />Verna, South Goa, India</span>
        <a href="#campus">Discover our campus</a>
      </div>
    </section>
  );
}
