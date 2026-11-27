import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { ASSETS, EXTERNAL_LINKS, FACULTY_PROGRAMS } from "../data/siteContent";
import { AppLink } from "../components/AppLink";
import { PageBanner } from "../components/PageBanner";

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  faculty: FACULTY_PROGRAMS[0].title,
  message: "",
};

const ENQUIRY_PERKS = [
  { icon: GraduationCap, text: "One-to-one admission & program counselling" },
  { icon: CalendarCheck, text: "Help planning your campus visit" },
  { icon: Clock, text: "Guidance on eligibility, fees & scholarships" },
];

export function ContactPage() {
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);

  function update(field) {
    return (event) => setFormState((s) => ({ ...s, [field]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageBanner
        image={ASSETS.mainBuilding}
        alt="Contact Ganpat University"
        breadcrumb={[{ label: "Contact & Enquiry" }]}
        title="Get in Touch"
        subtitle="Connect with Ganpat University for admissions guidance, academic program details, and campus visits."
      />

      <section className="section contact-section">
        <div className="site-container">
          <div className="contact-strip">
            <div className="contact-col">
              <div className="contact-col-head">
                <span className="contact-col-icon" aria-hidden="true">
                  <MapPin size={18} strokeWidth={1.7} />
                </span>
                <span className="contact-col-label">Campus Address</span>
              </div>
              <div className="contact-col-value">Ganpat Vidyanagar</div>
              <p>Mehsana–Gandhinagar Highway, Gujarat, India – 384012</p>
              <AppLink to={EXTERNAL_LINKS.maps} external className="contact-col-action">
                Get directions
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </AppLink>
            </div>

            <div className="contact-col">
              <div className="contact-col-head">
                <span className="contact-col-icon" aria-hidden="true">
                  <Phone size={18} strokeWidth={1.7} />
                </span>
                <span className="contact-col-label">Admissions Helpline</span>
              </div>
              <a href={EXTERNAL_LINKS.phoneHref} className="contact-col-value">
                {EXTERNAL_LINKS.phoneLabel}
              </a>
              <p>Reach our university office for admission counselling and enquiries.</p>
              <a href={EXTERNAL_LINKS.phoneHref} className="contact-col-action">
                Call now
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>

            <div className="contact-col">
              <div className="contact-col-head">
                <span className="contact-col-icon" aria-hidden="true">
                  <Mail size={18} strokeWidth={1.7} />
                </span>
                <span className="contact-col-label">Email</span>
              </div>
              <a href={EXTERNAL_LINKS.emailHref} className="contact-col-value contact-col-email">
                {EXTERNAL_LINKS.emailLabel}
              </a>
              <p>Write to our general admissions and university information desk.</p>
              <a href={EXTERNAL_LINKS.emailHref} className="contact-col-action">
                Send an email
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="enquiry-panel">
            <div className="enquiry-info">
              <img src={ASSETS.campusDay} alt="" aria-hidden="true" loading="lazy" />
              <div className="enquiry-info-body">
                <div className="eyebrow">Admission Enquiry</div>
                <h2>Let’s plan your future together.</h2>
                <p>
                  Share a few details and our admissions team will reach out with the right
                  guidance for you.
                </p>
                <ul className="enquiry-perks">
                  {ENQUIRY_PERKS.map(({ icon: Icon, text }) => (
                    <li key={text}>
                      <span aria-hidden="true">
                        <Icon size={16} strokeWidth={1.8} />
                      </span>
                      {text}
                    </li>
                  ))}
                </ul>
                <div className="enquiry-direct">
                  <a href={EXTERNAL_LINKS.phoneHref}>
                    <Phone size={14} strokeWidth={2} aria-hidden="true" />
                    {EXTERNAL_LINKS.phoneLabel}
                  </a>
                  <a href={EXTERNAL_LINKS.emailHref}>
                    <Mail size={14} strokeWidth={2} aria-hidden="true" />
                    {EXTERNAL_LINKS.emailLabel}
                  </a>
                </div>
              </div>
            </div>

            <div className="enquiry-form-wrap">
              {submitted ? (
                <div className="enquiry-success">
                  <span className="enquiry-success-icon" aria-hidden="true">
                    <CheckCircle2 size={30} strokeWidth={1.6} />
                  </span>
                  <h3>Thank you, {formState.name}!</h3>
                  <p>
                    Your enquiry about <strong>{formState.faculty}</strong> has been recorded.
                    You can also continue directly on the official admission portal or write
                    to {EXTERNAL_LINKS.emailLabel}.
                  </p>
                  <div className="enquiry-success-actions">
                    <AppLink
                      to={EXTERNAL_LINKS.admissionPortal}
                      external
                      className="enquiry-submit bg-gold"
                    >
                      Open Admission Portal
                      <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                    </AppLink>
                    <button
                      type="button"
                      className="enquiry-secondary"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState(EMPTY_FORM);
                      }}
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="enquiry-form">
                  <div className="enquiry-form-head">
                    <h3>Send an Enquiry</h3>
                    <p>All fields marked * are required.</p>
                  </div>

                  <label className="field">
                    <span>Full Name *</span>
                    <input
                      required
                      type="text"
                      placeholder="Your full name"
                      autoComplete="name"
                      value={formState.name}
                      onChange={update("name")}
                    />
                  </label>
                  <label className="field">
                    <span>Email Address *</span>
                    <input
                      required
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      value={formState.email}
                      onChange={update("email")}
                    />
                  </label>
                  <label className="field">
                    <span>Phone Number *</span>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                      value={formState.phone}
                      onChange={update("phone")}
                    />
                  </label>
                  <label className="field">
                    <span>Faculty of Interest</span>
                    <select value={formState.faculty} onChange={update("faculty")}>
                      {FACULTY_PROGRAMS.map((faculty) => (
                        <option key={faculty.code} value={faculty.title}>
                          {faculty.title}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="field field-full">
                    <span>Message</span>
                    <textarea
                      rows={4}
                      placeholder="How can our admissions team help you?"
                      value={formState.message}
                      onChange={update("message")}
                    />
                  </label>

                  <div className="field-full enquiry-form-foot">
                    <button type="submit" className="enquiry-submit bg-gold">
                      Submit Enquiry
                      <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                    </button>
                    <span>
                      Ready to apply?{" "}
                      <AppLink to={EXTERNAL_LINKS.admissionPortal} external>
                        Visit the admission portal
                      </AppLink>
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
