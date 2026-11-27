import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { ASSETS, EXTERNAL_LINKS } from "../data/siteContent";
import { AppLink } from "./AppLink";

export function HeroSection() {
  return (
    <section className="hero">
      <img
        className="hero-image"
        src={ASSETS.mainBuilding}
        alt="Ganpat University main building in Mehsana, Gujarat, with the national flag flying"
        fetchPriority="high"
      />
      <div className="site-container hero-content">
        <div className="eyebrow">A world of possibilities. A place to belong.</div>
        <h1 className="hero-title">
          <span className="hero-line">
            <span>Ganpat University.</span>
          </span>
          <span className="hero-line">
            <span>Where ambition</span>
          </span>
          <span className="hero-line">
            <span>
              finds <em>its future.</em>
            </span>
          </span>
        </h1>
        <p className="hero-copy">
          Discover an education that brings together academic excellence, industry relevance,
          and the freedom to become more.
        </p>
        <div className="hero-actions">
          <AppLink
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring bg-gold text-primary hover:bg-gold/85 font-semibold shadow-none h-10 rounded-md px-8 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
            to="/programs"
          >
            Explore Programs
            <ArrowRight size={24} strokeWidth={2} aria-hidden="true" />
          </AppLink>
          <AppLink
            to={EXTERNAL_LINKS.admissionPortal}
            external
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring border border-primary-foreground/50 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 shadow-none h-10 rounded-md px-8 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
          >
            Apply Now
            <ArrowUpRight size={24} strokeWidth={2} aria-hidden="true" />
          </AppLink>
        </div>
      </div>

      <div className="site-container hero-bottom">
        <span className="hero-location">
          <MapPin size={12} strokeWidth={2} aria-hidden="true" />
          Ganpat Vidyanagar, Gujarat, India
        </span>
        <span className="hero-credit">Photography: Nish Patel</span>
        <AppLink className="flex items-center gap-2" to="/campus">
          Discover our campus
          <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
        </AppLink>
      </div>
    </section>
  );
}
