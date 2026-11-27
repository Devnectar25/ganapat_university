import { ArrowRight, Bell } from "lucide-react";
import { AppLink } from "./AppLink";

export function AnnouncementBar() {
  return (
    <div className="announcement">
      <div className="site-container announcement-inner">
        <span className="announcement-label">
          <Bell size={13} strokeWidth={2} aria-hidden="true" />
          UNIVERSITY UPDATE
        </span>
        <span className="announcement-copy">
          Explore admissions, academic programs and counselling at Ganpat University.
        </span>
        <AppLink className="text-link !border-0 !py-0" to="/admissions">
          Find out more
          <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
        </AppLink>
      </div>
    </div>
  );
}
