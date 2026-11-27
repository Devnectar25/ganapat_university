import { Mail, Phone } from "lucide-react";
import { EXTERNAL_LINKS } from "../data/siteContent";
import { AppLink } from "./AppLink";
import { FacebookIcon } from "./SocialIcons";

export function TopBar() {
  return (
    <div id="top" className="topbar">
      <div className="site-container topbar-inner">
        <div className="topbar-links">
          <a href={EXTERNAL_LINKS.phoneHref} className="flex items-center gap-1.5">
            <Phone size={10} strokeWidth={2} aria-hidden="true" />
            {EXTERNAL_LINKS.phoneLabel}
          </a>
          <a
            className="mobile-hide flex items-center gap-1.5"
            href={EXTERNAL_LINKS.emailHref}
          >
            <Mail size={10} strokeWidth={2} aria-hidden="true" />
            {EXTERNAL_LINKS.emailLabel}
          </a>
        </div>
        <div className="topbar-links">
          <AppLink to="/contact">Admission Enquiry</AppLink>
          <AppLink className="mobile-hide" to={EXTERNAL_LINKS.erpLogin} external>
            Student Login
          </AppLink>
          <AppLink className="optional" to={EXTERNAL_LINKS.erpLogin} external>
            Faculty Login
          </AppLink>
          <AppLink
            className="optional"
            to={EXTERNAL_LINKS.facebook}
            external
            aria-label="Ganpat University Facebook"
          >
            <FacebookIcon size={11} />
          </AppLink>
        </div>
      </div>
    </div>
  );
}
