import { GOA_LOGO } from "../data/branding";

export function BrandLogo() {
  return (
    <a className="brand" href="#top">
      <img className="brand-logo goa-logo" src={GOA_LOGO} alt="Ganpat University Goa" />
    </a>
  );
}
