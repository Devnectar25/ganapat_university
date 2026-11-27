import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useRouter } from "../context/RouterContext";

/*
 * Site-wide motion layer. Attaches scroll reveals, parallax, header state,
 * scroll progress and count-up behaviour to existing markup by class name,
 * so sections stay free of animation plumbing.
 */

const REVEAL_RULES = [
  {
    selector:
      ".section-heading, .intro-copy, .research-grid > div, .editorial, .sidebar, .filters",
    variant: "up",
  },
  {
    selector:
      ".program-card, .catalog-card, .news-card, .strength, .stat, .contact-item, .aside-card, .aside-cta, .highlight-item, .gallery-tile, .footer-grid > div, .admission-inner > *",
    variant: "up",
    stagger: true,
  },
  { selector: ".intro-image, .research-grid > img", variant: "mask" },
  { selector: ".enquiry-panel, .contact-strip", variant: "up" },
];

const SPOTLIGHT_SELECTOR = ".program-card, .catalog-card, .contact-item";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function countUp(node) {
  const finalText = node.textContent.trim();
  if (!/^\d+$/.test(finalText)) return;

  const target = Number(finalText);
  const duration = 1800;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    node.textContent = progress < 1 ? String(Math.round(target * eased)) : finalText;
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

export function MotionEffects() {
  const { path } = useRouter();
  const [showTop, setShowTop] = useState(false);

  // Scroll-triggered reveals (re-scans whenever the DOM changes, e.g. route or filter changes)
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const observed = new WeakSet();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          el.classList.add("is-visible");
          io.unobserve(el);
          if (el.matches(".stat")) {
            const value = el.querySelector("strong");
            if (value) countUp(value);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 }
    );

    let frame = 0;
    function scan() {
      frame = 0;
      for (const rule of REVEAL_RULES) {
        document.querySelectorAll(rule.selector).forEach((el) => {
          if (observed.has(el) || el.classList.contains("is-visible")) return;
          observed.add(el);
          el.classList.add(`reveal-${rule.variant}`);
          if (rule.stagger && el.parentElement) {
            const siblings = Array.from(el.parentElement.children).filter((child) =>
              child.matches(rule.selector)
            );
            const index = siblings.indexOf(el) % 4;
            el.style.setProperty("--reveal-delay", `${index * 100}ms`);
          }
          io.observe(el);
        });
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(scan);
    }

    scan();
    const root = document.getElementById("root");
    const mo = new MutationObserver(schedule);
    if (root) mo.observe(root, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  // Scroll progress, glass header, hero parallax, back-to-top visibility
  useEffect(() => {
    const docEl = document.documentElement;
    const reduced = prefersReducedMotion();
    let frame = 0;

    function update() {
      frame = 0;
      const y = window.scrollY;
      const max = docEl.scrollHeight - window.innerHeight;
      docEl.style.setProperty("--scroll-progress", max > 0 ? (y / max).toFixed(4) : "0");
      document.querySelector(".header")?.classList.toggle("is-scrolled", y > 8);
      if (!reduced && y < window.innerHeight * 1.2) {
        docEl.style.setProperty("--parallax", `${(y * 0.28).toFixed(1)}px`);
      }
      setShowTop(y > 640);
      // Lift the back-to-top button clear of the footer's bottom links
      document
        .querySelector(".back-to-top")
        ?.classList.toggle("is-raised", max - y < 90);
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [path]);

  // Cursor-following spotlight on cards
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    function onMove(event) {
      const card = event.target.closest?.(SPOTLIGHT_SELECTOR);
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    }

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <button
      type="button"
      className={`back-to-top ${showTop ? "is-shown" : ""}`}
      aria-label="Back to top"
      tabIndex={showTop ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg className="back-to-top-ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" />
      </svg>
      <ArrowUp size={18} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
