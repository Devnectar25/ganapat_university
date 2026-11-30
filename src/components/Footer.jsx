import { BROCHURE, EMAIL, NAV_ITEMS, PHONE } from "../data/goa";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="site-container">
        <div className="footer-grid">
          <div><BrandLogo /><p>An initiative of the Ganpat &amp; Manju Foundation.</p></div>
          <div>
            <h3>Discover Ganpat University Goa</h3>
            <div className="footer-links">{NAV_ITEMS.slice(0, 4).map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
          </div>
          <div>
            <h3>Explore &amp; Apply</h3>
            <div className="footer-links"><a href="#admissions">Application Process</a><button type="button" aria-disabled="true">Apply Now</button><a href={BROCHURE}>Admissions Brochure (PDF)</a></div>
          </div>
          <div>
            <h3>Get in Touch</h3>
            <address className="footer-links not-italic">
              <span>NH-66, Plot No. 10, Nagoa–Verna, Salcete, South Goa, Goa, India 403722</span>
              <a href="tel:18008891555">{PHONE}</a>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <span>Mon–Sat, 9 am–6 pm IST</span>
            </address>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Ganpat University Goa</span>
          <span className="footer-credit">Designed by <a href="https://devnectar.in/" target="_blank" rel="noopener noreferrer">devNectar</a></span>
        </div>
      </div>
    </footer>
  );
}
