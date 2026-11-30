import { Bell } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="announcement">
      <div className="site-container announcement-inner">
        <span className="announcement-label"><Bell size={14} aria-hidden="true" />2026–27 Admissions</span>
        <a className="text-link !border-0 !py-0" href="#admissions">How to apply</a>
      </div>
    </div>
  );
}
