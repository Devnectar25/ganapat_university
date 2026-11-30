import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "../data/goa";
import { BrandLogo } from "./BrandLogo";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  return (
    <header className="header">
      <div className="site-container header-inner">
        <BrandLogo />
        <nav aria-label="Main navigation" className="desktop-nav">
          {NAV_ITEMS.map(([label, href]) => <a key={href} className="nav-item" href={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button type="button" className="goa-button goa-button-gold" aria-disabled="true">Apply Now</button>
          <button ref={toggleRef} type="button" className="mobile-toggle goa-menu" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-nav" hidden={!mobileOpen}>
        {NAV_ITEMS.map(([label, href]) => <a key={href} href={href} onClick={() => setMobileOpen(false)}>{label}</a>)}
      </nav>
    </header>
  );
}
