import { PROGRAMMES } from "../data/goa";

const stats = [
  [String(PROGRAMMES.length), "Programmes in the current catalogue"],
  ["3", "Flagship faculties"],
  ["3", "Levels of study"],
  ["Verna", "South Goa campus"],
];

export function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="site-container">
        <div className="intro-grid">
          <div className="intro-image goa-about-image">
            <img src="/goa/verna-building.webp" alt="Ganpat University Goa building in Verna" loading="lazy" />
            <div className="image-caption"><strong>Verna</strong><span>South Goa, India</span></div>
          </div>
          <div className="intro-copy">
            <div className="eyebrow">About Ganpat University Goa</div>
            <h2 className="display-title">Rooted in values.<br />Inspired by possibility.</h2>
            <p className="body-copy">Promoted by the Ganpat &amp; Manju Foundation, Ganpat University Goa brings together engineering, management and maritime studies in Verna, South Goa.</p>
            <p className="body-copy">Its programmes combine academic study with practical training and industry engagement, with an emphasis on research and entrepreneurship.</p>
            <a className="text-link" href="#faculties">Explore our faculties</a>
          </div>
        </div>
        <div className="stat-strip">
          {stats.map(([value, label]) => (
            <div key={label} className="stat"><strong>{value}</strong><p>{label}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
