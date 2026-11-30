import { Search } from "lucide-react";
import { useState } from "react";
import { PROGRAMMES } from "../data/goa";

const categories = ["All", "UG", "PG", "Diploma"];
const pageSize = 4;
const featuredOrder = [0, 4, 7, 10];
const catalogue = [...featuredOrder.map((index) => PROGRAMMES[index]), ...PROGRAMMES.filter((_, index) => !featuredOrder.includes(index))];

function programmeImage(title) {
  if (title.startsWith("Diploma")) return "/goa/campus-gate.webp";
  if (/marine|maritime|nautical/i.test(title)) return "/goa/mormugao.webp";
  if (/mba|bba/i.test(title)) return "/goa/meeting-room.webp";
  return "/goa/computer-lab.webp";
}

export function AcademicsSection() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const searchTerm = query.trim().toLowerCase();
  const programmes = catalogue.filter(([level, title, , description]) =>
    (category === "All" || level === category) &&
    [level, title, description].join(" ").toLowerCase().includes(searchTerm)
  );

  return (
    <section id="academics" className="section bg-muted">
      <div className="site-container">
        <div className="section-heading">
          <div><div className="eyebrow">Academic Programmes</div><h2 className="display-title">Find your programme.</h2></div>
          <a className="text-link" href="#faculties">Explore our faculties</a>
        </div>
        <div className="filters goa-filters">
          <div className="goa-categories" role="group" aria-label="Programme level">
            {categories.map((level) => <button key={level} type="button" aria-pressed={category === level} onClick={() => { setCategory(level); setLimit(pageSize); }}>{level}</button>)}
          </div>
          <label className="goa-search">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Search programmes</span>
            <input type="search" placeholder="Search programmes" value={query} onChange={(event) => { setQuery(event.target.value); setLimit(pageSize); }} />
          </label>
        </div>
        <p className="sr-only" role="status">Showing {Math.min(limit, programmes.length)} of {programmes.length} programmes</p>
        {!programmes.length && <p className="body-copy">No programmes match your search.</p>}
        <div className="program-grid goa-programmes">
          {programmes.slice(0, limit).map(([level, title, duration, description, eligibility]) => (
            <article key={title} className="program-card goa-photo-card">
              <div className="goa-card-media"><img src={programmeImage(title)} alt="" loading="lazy" /></div>
              <div className="program-card-content">
                <div className="eyebrow">{level} · {duration}</div>
                <h3>{title}</h3>
                <p>{description}</p>
                <details><summary>Eligibility</summary><p>{eligibility}</p></details>
              </div>
            </article>
          ))}
        </div>
        {programmes.slice(0, limit).some(([, title]) => programmeImage(title).includes("mormugao")) && <p className="goa-photo-credit">Mormugao Port photo by <a href="https://commons.wikimedia.org/wiki/File:Mormugao_Port_(17310278720).jpg">Ashwin Kumar</a>, resized and cropped, <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>.</p>}
        {limit < programmes.length && <div className="goa-load-more"><button type="button" className="goa-button goa-button-gold" onClick={() => setLimit(limit + pageSize)}>Load more programmes</button></div>}
      </div>
    </section>
  );
}
