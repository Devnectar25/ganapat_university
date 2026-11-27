import { ArrowRight } from "lucide-react";
import { AppLink } from "./AppLink";

export function SplitFeatureSection({
  id,
  muted = false,
  imagePosition = "left",
  eyebrow,
  titleFirstLine,
  titleSecondLine,
  copy,
  ctaLabel,
  ctaHref,
  image,
  imageAlt,
}) {
  const imageNode = (
    <div className="intro-image">
      <img src={image} alt={imageAlt} loading="lazy" />
    </div>
  );

  const copyNode = (
    <div className="intro-copy">
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="display-title">
        {titleFirstLine}
        <br />
        {titleSecondLine}
      </h2>
      <p className="body-copy">{copy}</p>
      <AppLink className="text-link" to={ctaHref}>
        {ctaLabel}
        <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
      </AppLink>
    </div>
  );

  return (
    <section id={id} className={`section ${muted ? "bg-muted" : ""}`}>
      <div className="site-container intro-grid">
        {imagePosition === "left" ? (
          <>
            {imageNode}
            {copyNode}
          </>
        ) : (
          <>
            {copyNode}
            {imageNode}
          </>
        )}
      </div>
    </section>
  );
}
