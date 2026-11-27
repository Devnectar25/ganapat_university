import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { EXTERNAL_LINKS, NAV_ITEMS } from "../data/siteContent";
import { useRouter } from "../context/RouterContext";
import { AppLink } from "./AppLink";
import { BrandLogo } from "./BrandLogo";

export function Header() {
  const { path } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const headerRef = useRef(null);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    }

    function handleClickOutside(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveMenu(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // News article pages (/news/slug) belong to the News & Events link.
  const currentPath = path.startsWith("/news/") ? "/news" : path;
  const hasExactTopMatch = NAV_ITEMS.some((nav) => nav.href === currentPath);

  // When the page has no tab of its own, highlight only the first dropdown
  // parent that lists it.
  const parentMatch = hasExactTopMatch
    ? null
    : NAV_ITEMS.find((nav) =>
        nav.links?.some((link) => !link.external && currentPath === link.href)
      );

  function isRouteActive(item) {
    return currentPath === item.href || item === parentMatch;
  }

    return (
      <header
        ref={headerRef}
        className="header"
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="site-container header-inner">
          <BrandLogo />

          <nav aria-label="Main navigation" className="desktop-nav">
            {NAV_ITEMS.map((item) => {
              const isOpen = activeMenu === item.label;
              const isActive = isOpen || isRouteActive(item);
              return (
                <div
                  key={item.label}
                  className="nav-item-wrap"
                  onMouseEnter={() => {
                    setActiveMenu(item.hasDropdown ? item.label : null);
                  }}
                  onMouseLeave={() => {
                    if (item.hasDropdown) setActiveMenu(null);
                  }}
                >
                  <AppLink
                    className={`nav-item ${isActive ? "active" : ""}`}
                    to={item.href}
                    aria-expanded={item.hasDropdown ? isOpen : undefined}
                    onClick={() => setActiveMenu(null)}
                  >
                    {item.label}
                    {item.hasDropdown && (
                      <ChevronDown
                        size={10}
                        strokeWidth={2}
                        className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                          }`}
                        aria-hidden="true"
                      />
                    )}
                  </AppLink>

                  {item.hasDropdown && isOpen && (
                    <div className="nav-dropdown" role="menu">
                      <div className="nav-dropdown-header">{item.eyebrow}</div>
                      {item.links.map((sublink) => (
                        <AppLink
                          key={sublink.label}
                          role="menuitem"
                          className="nav-dropdown-link"
                          to={sublink.href}
                          external={sublink.external}
                          onClick={() => setActiveMenu(null)}
                        >
                          <span>{sublink.label}</span>
                          {sublink.external ? (
                            <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                          ) : (
                            <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
                          )}
                        </AppLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="header-actions">
            <AppLink
              to={EXTERNAL_LINKS.admissionPortal}
              external
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring bg-gold text-primary hover:bg-gold/85 font-semibold shadow-none h-8 rounded-md px-3 text-xs [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
            >
              Apply Now
              <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
            </AppLink>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring hover:bg-accent hover:text-accent-foreground h-9 w-9 mobile-toggle [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? (
                <X size={24} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Menu size={24} strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav aria-label="Mobile navigation" className="mobile-nav">
            {NAV_ITEMS.map((item) => (
              <AppLink
                key={item.label}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className={isRouteActive(item) ? "active" : undefined}
              >
                {item.label}
              </AppLink>
            ))}
          </nav>
        )}
      </header>
    );
  }
