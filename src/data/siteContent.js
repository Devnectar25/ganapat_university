import ganpatEmblem from "../assets/ganpat-emblem.png";
import mainBuildingImg from "../assets/ganpat-university-main-building.jpg";
import indiaStudentsImg from "../assets/ganpat-india.jpg";
import engineeringImg from "../assets/ganpat-engineering-learning.jpg";
import libraryImg from "../assets/ganpat-library.png";
import studentsImg from "../assets/ganpat-students.jpg";
import campusDayImg from "../assets/ganpat-campus-day.jpg";
import campusSportsImg from "../assets/ganpat-campus3.jpg";
import lifeImg from "../assets/ganpat-life.jpg";

export const ASSETS = {
  emblem: ganpatEmblem,
  mainBuilding: mainBuildingImg,
  indiaStudents: indiaStudentsImg,
  engineering: engineeringImg,
  library: libraryImg,
  students: studentsImg,
  campusDay: campusDayImg,
  campusSports: campusSportsImg,
  life: lifeImg,
};

export const EXTERNAL_LINKS = {
  admissionPortal: "https://admission.ganpatuniversity.ac.in/",
  erpLogin: "https://www.ganpatuniversity.ac.in/about/erp-20-login",
  scholarships: "https://www.ganpatuniversity.ac.in/admission/scholarship-information",
  maps: "https://maps.google.com/?q=Ganpat+University+Gujarat",
  facebook: "https://www.facebook.com/ganpatuni",
  linkedin: "https://www.linkedin.com/school/ganpat-university/",
  youtube: "https://www.youtube.com/@GanpatUniversity",
  phoneHref: "tel:+912762226000",
  phoneLabel: "+91 2762 226000",
  emailHref: "mailto:info@ganpatuniversity.ac.in",
  emailLabel: "info@ganpatuniversity.ac.in",
};

export const NAV_ITEMS = [
  { label: "Home", href: "/", hasDropdown: false },
  {
    label: "About Us",
    href: "/about",
    hasDropdown: true,
    eyebrow: "Discover Ganpat University",
    links: [
      { label: "About University", href: "/about" },
      { label: "Vision & Mission", href: "/vision-mission" },
      { label: "Leadership & Governance", href: "/leadership" },
    ],
  },
  {
    label: "Academics",
    href: "/programs",
    hasDropdown: true,
    eyebrow: "Academics & Programs",
    links: [
      { label: "Academic Programs", href: "/programs" },
      { label: "Schools & Faculties", href: "/faculties" },
      { label: "Research & Innovation", href: "/research" },
      { label: "Placements & Careers", href: "/placements" },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions",
    hasDropdown: true,
    eyebrow: "Admissions & Aid",
    links: [
      { label: "Admissions Overview", href: "/admissions" },
      { label: "International Admissions", href: "/international" },
      { label: "Scholarships", href: EXTERNAL_LINKS.scholarships, external: true },
      { label: "Apply Online", href: EXTERNAL_LINKS.admissionPortal, external: true },
    ],
  },
  {
    label: "Campus Life",
    href: "/student-life",
    hasDropdown: true,
    eyebrow: "Life at Ganpat Vidyanagar",
    links: [
      { label: "Student Life", href: "/student-life" },
      { label: "Campus & Infrastructure", href: "/campus" },
      { label: "News & Events", href: "/news" },
      { label: "Campus Map", href: EXTERNAL_LINKS.maps, external: true },
    ],
  },
  { label: "Contact Us", href: "/contact", hasDropdown: false },
];

export const UNIVERSITY_STATS = [
  { value: "2005", label: "Established with a purpose" },
  { value: "NAAC A", label: "Accredited university" },
  { value: "UGC", label: "Listed under Section 2(f)" },
  { value: "AIU", label: "Permanent member" },
];

export const FACULTY_PROGRAMS = [
  {
    code: "01",
    slug: "engineering-technology",
    title: "Engineering & Technology",
    description: "Engineering education with practical learning and industry connections.",
    image: engineeringImg,
    alt: "Learning at Ganpat University — Engineering & Technology",
    href: "/programs?faculty=Engineering+%26+Technology",
    externalHref: "https://www.ganpatuniversity.ac.in/faculty/engineering-technology",
  },
  {
    code: "02",
    slug: "computer-applications",
    title: "Computer Applications",
    description: "Explore the possibilities of computer science and information technology.",
    image: libraryImg,
    alt: "Learning at Ganpat University — Computer Applications",
    href: "/programs?faculty=Computer+Applications",
    externalHref: "https://www.ganpatuniversity.ac.in/faculty/computer-applications",
  },
  {
    code: "03",
    slug: "management-studies",
    title: "Management Studies",
    description: "Learning through internships, business simulations and real-life experiences.",
    image: studentsImg,
    alt: "Learning at Ganpat University — Management Studies",
    href: "/programs?faculty=Management+Studies",
    externalHref: "https://www.ganpatuniversity.ac.in/faculty/management-studies",
  },
  {
    code: "04",
    slug: "pharmacy",
    title: "Pharmacy",
    description:
      "Pharmaceutical education and research through the university’s constituent institutes.",
    image: indiaStudentsImg,
    alt: "Learning at Ganpat University — Pharmacy",
    href: "/programs?faculty=Pharmacy",
    externalHref: "https://www.ganpatuniversity.ac.in/faculty/pharmacy",
  },
];

export const STRENGTHS = [
  {
    icon: "graduationCap",
    title: "Academic excellence",
    description: "A multidisciplinary university accredited with an A Grade by NAAC.",
  },
  {
    icon: "briefcase",
    title: "Learning connected to industry",
    description:
      "Centres of excellence bring together academic learning and industry expertise.",
  },
  {
    icon: "flask",
    title: "Research that makes a difference",
    description:
      "Research focused on energy, clean water, healthcare and society’s needs.",
  },
  {
    icon: "building",
    title: "Space to explore and grow",
    description:
      "Libraries, sports facilities, residence halls and spaces for hands-on learning.",
  },
  {
    icon: "earth",
    title: "A wider world of opportunity",
    description: "International admissions and collaborations with foreign universities.",
  },
  {
    icon: "sprout",
    title: "Development beyond the classroom",
    description: "Campus clubs, cultural activities, sports and community outreach.",
  },
];

export const GALLERY_TILES = [
  {
    title: "The GUNI Campus",
    image: campusDayImg,
    alt: "The GUNI Campus",
  },
  {
    title: "Library & Learning",
    image: libraryImg,
    alt: "Library & Learning",
  },
  {
    title: "Sports & Recreation",
    image: campusSportsImg,
    alt: "Sports & Recreation",
  },
];

export const NEWS_ITEMS = [
  {
    slug: "research-conclave-2026",
    category: "Research",
    meta: "2026",
    title: "Research Conclave 2026: Shaping the Future Through Research & Innovation",
    summary:
      "Researchers, faculty mentors, and students gather at Ganpat University to showcase impactful innovation in energy, clean water, and healthcare.",
    image: indiaStudentsImg,
    alt: "Ganpat University learning and campus life",
    href: "/news/research-conclave-2026",
    paragraphs: [
      "Research Conclave 2026 brings together scholars, faculty investigators, and industry practitioners across Ganpat University to share advances in applied research and interdisciplinary innovation.",
      "Guided by the Centre for Advanced Research Studies, sessions examine real-world challenges across renewable energy, clean water access, healthcare diagnostics, and sustainable environmental systems.",
      "Undergraduate, postgraduate, and doctoral researchers present live prototypes, collaborative publications, and community-impact initiatives designed to connect academic inquiry with societal needs.",
    ],
  },
  {
    slug: "national-maritime-games-2027",
    category: "Upcoming event",
    meta: "2027",
    title: "National Maritime Games 2027",
    summary:
      "Student athletes and university teams prepare for national-level sporting competition, teamwork, and campus spirit.",
    image: lifeImg,
    alt: "Ganpat University learning and campus life",
    href: "/news/national-maritime-games-2027",
    paragraphs: [
      "Ganpat University celebrates holistic student growth through sports, campus recreation, and national inter-university participation leading into the National Maritime Games 2027.",
      "Our campus sports facilities and student athletics clubs support year-round training, discipline, and camaraderie alongside rigorous academic programs.",
      "Students across faculties are encouraged to participate in team trials, fitness workshops, and cultural exchange events surrounding the upcoming games.",
    ],
  },
  {
    slug: "industry-ready-education",
    category: "University news",
    meta: "University update",
    title: "Industry-ready education for employment and career success",
    summary:
      "Centres of excellence, internships, and simulation-based learning bridge classroom foundations with career readiness.",
    image: libraryImg,
    alt: "Ganpat University learning and campus life",
    href: "/news/industry-ready-education",
    paragraphs: [
      "At Ganpat University, academic excellence meets practical industry relevance through specialized Centres of Excellence, laboratory projects, and real-world internships.",
      "Students collaborate on live industry challenges, business simulations, and applied engineering or pharmaceutical research mentored by experienced faculty and industry partners.",
      "Dedicated career development and university placement support connect graduates with meaningful professional opportunities across India and abroad.",
    ],
  },
];

export const FOOTER_DISCOVER_LINKS = [
  { label: "About University", href: "/about" },
  { label: "Vision & Mission", href: "/vision-mission" },
  { label: "Leadership & Governance", href: "/leadership" },
  { label: "Research & Innovation", href: "/research" },
  { label: "Student Life", href: "/student-life" },
  { label: "News & Events", href: "/news" },
];

export const FOOTER_EXPLORE_LINKS = [
  { label: "Academic Programs", href: "/programs" },
  { label: "Schools & Faculties", href: "/faculties" },
  { label: "Admissions", href: "/admissions" },
  { label: "International Admissions", href: "/international" },
  { label: "Placements & Careers", href: "/placements" },
  {
    label: "Scholarships",
    href: EXTERNAL_LINKS.scholarships,
    external: true,
  },
];
