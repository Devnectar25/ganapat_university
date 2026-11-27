import { ArrowRight } from "lucide-react";
import {
  EXTERNAL_LINKS,
  FOOTER_DISCOVER_LINKS,
  FOOTER_EXPLORE_LINKS,
} from "../data/siteContent";
import { AppLink } from "./AppLink";
import { BrandLogo } from "./BrandLogo";
import { FacebookIcon, LinkedInIcon, YouTubeIcon } from "./SocialIcons";

export function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="site-container">
        <div className="footer-grid">
          <div>
            <BrandLogo />
            <p>
              A multidisciplinary, not-for-profit university
              <br />
              committed to social upliftment through education.
            </p>
            <div className="flex gap-4 mt-4">
              <AppLink to={EXTERNAL_LINKS.facebook} external aria-label="Facebook">
                <FacebookIcon size={16} />
              </AppLink>
              <AppLink to={EXTERNAL_LINKS.linkedin} external aria-label="LinkedIn">
                <LinkedInIcon size={16} />
              </AppLink>
              <AppLink to={EXTERNAL_LINKS.youtube} external aria-label="YouTube">
                <YouTubeIcon size={18} />
              </AppLink>
            </div>
          </div>

          <div>
            <h3>Discover GUNI</h3>
            <div className="footer-links">
              {FOOTER_DISCOVER_LINKS.map((link) => (
                <AppLink key={link.label} to={link.href}>
                  {link.label}
                </AppLink>
              ))}
            </div>
          </div>

          <div>
            <h3>Explore &amp; Apply</h3>
            <div className="footer-links">
              {FOOTER_EXPLORE_LINKS.map((link) => (
                <AppLink
                  key={link.label}
                  to={link.href}
                  external={link.external}
                >
                  {link.label}
                </AppLink>
              ))}
            </div>
          </div>

          <div>
            <h3>Get in Touch</h3>
            <div className="footer-links">
              <AppLink to={EXTERNAL_LINKS.maps} external>
                Ganpat Vidyanagar,
                <br />
                Mehsana–Gandhinagar Highway,
                <br />
                Gujarat, India – 384012
              </AppLink>
              <a href={EXTERNAL_LINKS.phoneHref}>{EXTERNAL_LINKS.phoneLabel}</a>
              <a href={EXTERNAL_LINKS.emailHref}>{EXTERNAL_LINKS.emailLabel}</a>
              <AppLink to="/contact" className="inline-flex items-center gap-1.5">
                Contact Us
                <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
              </AppLink>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Ganpat University. All rights reserved.</span>
          <span className="footer-credit">
            Design by{" "}
            <a href="https://devnectar.in" target="_blank" rel="noopener noreferrer">
              devNectar
            </a>
          </span>
          <div className="flex gap-6">
            <AppLink to="/privacy">Privacy Policy</AppLink>
            <AppLink to="/terms">Terms &amp; Conditions</AppLink>
            <AppLink to={EXTERNAL_LINKS.erpLogin} external>
              University ERP
            </AppLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
