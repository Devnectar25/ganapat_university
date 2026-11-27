import { ASSETS } from "../data/siteContent";
import { AppLink } from "./AppLink";

export function BrandLogo() {
  return (
    <AppLink className="brand" aria-label="Ganpat University home" to="/">
      <img
        src={ASSETS.emblem}
        className="brand-logo"
        alt="Ganpat University emblem"
      />
      <div>
        <div className="brand-name">
          GANPAT
          <br />
          UNIVERSITY
        </div>
        <div className="brand-tagline">Education with purpose</div>
      </div>
    </AppLink>
  );
}
