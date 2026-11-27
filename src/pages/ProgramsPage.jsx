import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Clock,
  Cpu,
  GraduationCap,
  MonitorSmartphone,
  Pill,
  Search,
} from "lucide-react";
import { ASSETS, EXTERNAL_LINKS, FACULTY_PROGRAMS } from "../data/siteContent";
import { PROGRAM_CATALOG } from "../data/pagesData";
import { useRouter } from "../context/RouterContext";
import { AppLink } from "../components/AppLink";
import { PageBanner } from "../components/PageBanner";
import { AdmissionBand } from "../components/AdmissionBand";

const LEVELS = ["All", "Undergraduate", "Postgraduate", "Doctoral"];

const FACULTY_ICONS = {
  "Engineering & Technology": Cpu,
  "Computer Applications": MonitorSmartphone,
  "Management Studies": BriefcaseBusiness,
  Pharmacy: Pill,
};

export function ProgramsPage() {
  const { search } = useRouter();
  const initialFaculty = useMemo(() => {
    const params = new URLSearchParams(search);
    return params.get("faculty") || "All";
  }, [search]);

  const [query, setQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [selectedFaculty, setSelectedFaculty] = useState(initialFaculty);

  useEffect(() => {
    setSelectedFaculty(initialFaculty);
  }, [initialFaculty]);

  const filteredPrograms = PROGRAM_CATALOG.filter((program) => {
    const matchesLevel =
      selectedLevel === "All" || program.level === selectedLevel;
    const matchesFaculty =
      selectedFaculty === "All" || program.faculty === selectedFaculty;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      program.title.toLowerCase().includes(q) ||
      program.faculty.toLowerCase().includes(q) ||
      program.summary.toLowerCase().includes(q);
    return matchesLevel && matchesFaculty && matchesQuery;
  });

  return (
    <>
      <PageBanner
        image={ASSETS.mainBuilding}
        alt="Academic Programs at Ganpat University"
        breadcrumb={[{ label: "Academic Programs" }]}
        title="Academic Programs"
        subtitle="Discover undergraduate, postgraduate, and doctoral pathways tailored for academic depth and real-world industry readiness."
      />

      <section className="section">
        <div className="site-container">
          <div className="filters items-center">
            <div className="relative flex-1 min-w-[220px]">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search programs by title or discipline..."
                aria-label="Search academic programs"
                className="search-input w-full !pl-9"
              />
            </div>

            <select
              value={selectedFaculty}
              onChange={(e) => setSelectedFaculty(e.target.value)}
              aria-label="Filter by faculty"
              className="search-input cursor-pointer"
            >
              <option value="All">All Faculties</option>
              {FACULTY_PROGRAMS.map((faculty) => (
                <option key={faculty.code} value={faculty.title}>
                  {faculty.title}
                </option>
              ))}
            </select>

            <div className="flex flex-wrap gap-2">
              {LEVELS.map((level) => {
                const active = selectedLevel === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setSelectedLevel(level)}
                    className={`h-9 rounded-md px-3.5 text-xs font-medium cursor-pointer transition-colors border ${
                      active
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-primary border-border hover:bg-muted"
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredPrograms.length === 0 ? (
            <div className="border border-border p-8 text-center">
              <p className="body-copy">
                No programs matched your current search and filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedLevel("All");
                  setSelectedFaculty("All");
                }}
                className="text-link mt-3 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="catalog-grid">
              {filteredPrograms.map((program) => {
                const Icon = FACULTY_ICONS[program.faculty] || GraduationCap;
                const faculty = FACULTY_PROGRAMS.find((f) => f.title === program.faculty);
                return (
                  <article
                    key={program.title}
                    className="catalog-card"
                    data-level={program.level.toLowerCase()}
                  >
                    <div className="catalog-media">
                      {faculty?.image && (
                        <img src={faculty.image} alt="" aria-hidden="true" loading="lazy" />
                      )}
                      <div className="catalog-media-top">
                        <span className="catalog-level">{program.level}</span>
                        <span className="catalog-duration">
                          <Clock size={12} strokeWidth={2} aria-hidden="true" />
                          {program.duration}
                        </span>
                      </div>
                      <div className="catalog-media-faculty">
                        <span className="catalog-faculty-icon" aria-hidden="true">
                          <Icon size={15} strokeWidth={1.8} />
                        </span>
                        {program.faculty}
                      </div>
                    </div>

                    <div className="catalog-body">
                      <h3 className="catalog-card-title">{program.title}</h3>
                      <p className="catalog-card-summary">{program.summary}</p>
                    </div>

                    <div className="catalog-card-actions">
                      <AppLink to="/contact" className="catalog-enquire">
                        Enquire
                        <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                      </AppLink>
                      <AppLink
                        to={EXTERNAL_LINKS.admissionPortal}
                        external
                        className="catalog-apply"
                      >
                        Apply Now
                        <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                      </AppLink>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <AdmissionBand />
    </>
  );
}
