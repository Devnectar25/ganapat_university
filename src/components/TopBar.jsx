import { Mail, Phone } from "lucide-react";
import { EMAIL, PHONE } from "../data/goa";

export function TopBar() {
  return (
    <div id="top" className="topbar">
      <div className="site-container topbar-inner">
        <div className="topbar-links">
          <a href="tel:18008891555" className="flex items-center gap-1.5"><Phone size={12} aria-hidden="true" />{PHONE}</a>
          <a href={`mailto:${EMAIL}`} className="mobile-hide flex items-center gap-1.5"><Mail size={12} aria-hidden="true" />{EMAIL}</a>
        </div>
        <a href="#contact">Admission enquiries</a>
      </div>
    </div>
  );
}
