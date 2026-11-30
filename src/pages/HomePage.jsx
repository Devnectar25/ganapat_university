import { ArrowUpRight, Globe, MapPin, Network } from "lucide-react";
import { AboutSection } from "../components/AboutSection";
import { AcademicsSection } from "../components/AcademicsSection";
import { AdmissionBand } from "../components/AdmissionBand";
import { AnnouncementBar } from "../components/AnnouncementBar";
import { CampusGallerySection } from "../components/CampusGallerySection";
import { HeroSection } from "../components/HeroSection";
import { PORTAL } from "../data/goa";

const faculties = [
  ["Engineering & Technology", "School of Engineering & Technology", "Computer science and engineering, with specialisations in AI and machine learning, cybersecurity, and data science.", "/goa/engineering-lab.webp"],
  ["Management Studies", "School of Management Studies", "Undergraduate and postgraduate study in management, business analytics, shipping and logistics.", "/goa/lecture-room.webp"],
  ["Maritime Studies", "Vassudeva Salgaocar School of Maritime Studies", "Pre-sea study in marine engineering and nautical science for future deck and engine officers.", "/goa/maritime-campus.webp"],
];

const location = [
  [MapPin, "Connected campus", "Verna gives students access to Goa’s ports, airports and business corridors."],
  [Network, "Industry exposure", "Goa’s logistics, technology and tourism sectors offer a setting for practical learning."],
  [Globe, "Coastal student life", "The university highlights clubs, local cultural activities, water sports and coastal cleanups."],
];

const partnerships = [
  ["IBM", "Computer Science and Engineering, including the AI and Machine Learning and Cyber Security specialisations."],
  ["SAS", "B.Tech CSE in Data Science and AI and MBA in Business Analytics and Artificial Intelligence."],
  ["FFFAI", "MBA in Maritime Management with the Federation of Freight Forwarders’ Associations in India."],
];

const application = [
  ["Register and apply", "Create your portal account, complete the form and upload your academic documents."],
  ["Pay the application fee", "Complete payment through the portal and save your receipt."],
  ["Eligibility review", "The university checks your documents and issues an offer to eligible applicants."],
  ["Confirm your admission", "Follow your offer letter’s payment instructions to secure your place."],
  ["Report and enrol", "Attend campus as scheduled for document verification and enrolment."],
];

export function HomePage() {
  return (
    <>
      <HeroSection />
      <AnnouncementBar />
      <AboutSection />
      <AcademicsSection />
      <section id="faculties" className="section">
        <div className="site-container">
          <div className="section-heading">
            <div><div className="eyebrow">Schools of study</div><h2 className="display-title">Flagship Faculties</h2></div>
          </div>
          <div className="program-grid goa-three">
            {faculties.map(([title, school, copy, image]) => (
              <article key={title} className="program-card goa-photo-card">
                <div className="goa-card-media"><img src={image} alt="" loading="lazy" /></div>
                <div className="program-card-content"><h3>{title}</h3><p><strong>{school}</strong></p><p>{copy}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CampusGallerySection />
      <section id="why-goa" className="section research-band">
        <div className="site-container research-grid">
          <div>
            <div className="eyebrow">Studying in Verna</div>
            <h2 className="display-title">Why Goa?</h2>
            <div className="goa-benefits">
              {location.map(([Icon, title, copy]) => (
                <article key={title} className="strength">
                  <Icon strokeWidth={1.5} aria-hidden="true" />
                  <div><h3>{title}</h3><p>{copy}</p></div>
                </article>
              ))}
            </div>
          </div>
          <img src="/goa/verna-aerial.webp" alt="Aerial view of the Verna area in Goa" loading="lazy" />
        </div>
      </section>
      <section id="student-life" className="section">
        <div className="site-container intro-grid">
          <div className="intro-image goa-life-image"><img src="/goa/residence-life.webp" alt="Students in a Ganpat University Goa residence room" loading="lazy" /></div>
          <div className="intro-copy">
            <div className="eyebrow">Student Life</div>
            <h2 className="display-title">Life beyond the classroom.</h2>
            <p className="body-copy">Student residences in Verna include shared living and recreation spaces. The university also highlights local clubs, cultural activities and coastal cleanups as opportunities to get involved.</p>
            <a className="text-link" href="#campus">See the campus gallery</a>
          </div>
        </div>
      </section>
      <section id="industry" className="section bg-muted">
        <div className="site-container">
          <div className="section-heading"><h2 className="display-title">Industry Partnerships</h2></div>
          <div className="goa-partners">
            {partnerships.map(([partner, copy]) => (
              <article key={partner} className="strength">
                <div><h3>{partner}</h3><p>{copy}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="admissions" className="section">
        <div className="site-container">
          <div className="section-heading">
            <div><div className="eyebrow">Admissions</div><h2 className="display-title">How to apply.</h2></div>
            <a className="goa-button goa-button-gold" href={PORTAL}>Start Application <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <ol className="goa-timeline" aria-label="Application steps">
            {application.map(([title, copy], index) => (
              <li key={title} className="goa-timeline-step strength">
                <span aria-hidden="true">{index + 1}</span>
                <div><h3>{title}</h3><p>{copy}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="news" className="section bg-muted">
        <div className="site-container">
          <div className="section-heading"><h2 className="display-title">News &amp; Events</h2></div>
          <article className="news-card goa-news-card">
            <div className="goa-card-media"><img src="/goa/goa-campus-view.webp" alt="Ganpat University Goa campus site" loading="lazy" /></div>
            <div className="news-card-content">
              <time className="eyebrow" dateTime="2026-07-23">23 July 2026</time>
              <h3>Goa Gazette publishes university campus notice</h3>
              <p>The Directorate of Higher Education published a notice permitting Ganpat University Goa to operate from its Nagoa centre while the main campus is established.</p>
              <a className="text-link" href="https://www.goa.gov.in/wp-content/uploads/2026/09/Electricity-Supply-Code-2018-3rd-Amendment-Series-I-no.-17-dated-23rd-July-2026-2.pdf#page=11">Read the Goa Gazette (PDF)</a>
            </div>
          </article>
        </div>
      </section>
      <AdmissionBand />
    </>
  );
}
