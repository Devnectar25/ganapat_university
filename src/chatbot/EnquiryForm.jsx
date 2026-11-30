import { useId, useState } from "react";
import { ArrowLeft, CircleCheck } from "lucide-react";
import { PROGRAMMES } from "../data/goa";

const levels = [...new Set(PROGRAMMES.map(([level]) => level))];
const fields = [
  { name: "fullName", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "mobile", type: "tel", autoComplete: "tel", placeholder: "+91 98765 43210" },
  { name: "state", autoComplete: "address-level1" },
  { name: "city", autoComplete: "address-level2" },
];

export function EnquiryForm({ text, onClose }) {
  const titleId = useId();
  const errorId = useId();
  const [level, setLevel] = useState("");
  const [course, setCourse] = useState("");
  const [error, setError] = useState(null);
  const [completed, setCompleted] = useState(false);

  function submit(event) {
    event.preventDefault();
    const controls = event.currentTarget.elements;
    const field = [...fields.map(({ name }) => name), "level", "course", "consent"].find((name) => {
      const control = controls.namedItem(name);
      if (name === "consent") return !control.checked;
      return !control.value.trim() || !control.validity.valid ||
        (name === "mobile" && !/^\+[1-9]\d{7,14}$/.test(control.value.trim().replace(/[\s()-]/g, "")));
    });
    if (field) {
      const { value } = controls.namedItem(field);
      const message = field === "consent" ? text.consentError
        : value.trim() && field === "email" ? text.emailError
          : value.trim() && field === "mobile" ? text.mobileError
            : text.required;
      setError({ field, message });
      controls.namedItem(field).focus();
      return;
    }
    setCompleted(true);
  }

  function errorProps(name) {
    return error?.field === name ? { "aria-invalid": true, "aria-describedby": errorId } : {};
  }

  return (
    <section className="goa-enquiry" aria-labelledby={titleId}>
      <div className="goa-enquiry-card">
        <button type="button" className="goa-enquiry-back" onClick={onClose} autoFocus>
          <ArrowLeft size={16} aria-hidden="true" /> {text.back}
        </button>
        <h3 id={titleId}>{text.title}</h3>
        {completed ? (
          <p className="goa-enquiry-confirmation" role="status"><CircleCheck size={20} aria-hidden="true" />{text.confirmation}</p>
        ) : (
          <form onSubmit={submit} noValidate className="goa-enquiry-form">
            <p className="goa-enquiry-wide">{text.demo}</p>
            {fields.map(({ name, ...attributes }) => (
              <label key={name} className={name === "fullName" ? "goa-enquiry-wide" : undefined}>{text[name]} *
                <input {...attributes} {...errorProps(name)} name={name} required />
              </label>
            ))}
            <label>{text.level} *
              <select {...errorProps("level")} name="level" value={level} required onChange={(event) => {
                setLevel(event.target.value);
                setCourse("");
              }}>
                <option value="">{text.choose}</option>
                {levels.map((option) => <option key={option} value={option}>{text.levels[option]}</option>)}
              </select>
            </label>
            <label>{text.course} *
              <select {...errorProps("course")} name="course" value={course} disabled={!level} required onChange={(event) => setCourse(event.target.value)}>
                <option value="">{text.choose}</option>
                {PROGRAMMES.filter(([category]) => category === level).map(([, name]) => <option key={name}>{name}</option>)}
              </select>
            </label>
            <label className="goa-enquiry-consent goa-enquiry-wide">
              <input {...errorProps("consent")} type="checkbox" name="consent" required /> {text.consent}
            </label>
            {error && <p id={errorId} className="goa-enquiry-error goa-enquiry-wide" role="alert">{error.message}</p>}
            <button type="submit" className="goa-enquiry-button goa-enquiry-wide">{text.submit}</button>
          </form>
        )}
      </div>
    </section>
  );
}
