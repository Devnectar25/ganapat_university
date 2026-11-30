import { BROCHURE, EMAIL, PHONE, PORTAL, PROGRAMMES } from "../../src/data/goa.js";

const origin = "https://www.ganpatuniversitygoa.in/";
const collectedAt = "2026-11-30";
export const campusAddress = "NH-66, Plot No. 10, Nagoa–Verna, Salcete, South Goa, Goa, India 403722";
function entry(id, category, path, pageTitle, title, text) {
  return { id, category, title, pageTitle, url: new URL(path, origin).href, collectedAt, text };
}

const programmePages = [
  ["btech-cse", "Software engineering, data structures, systems design, cloud computing, DevOps, full-stack development and IoT electives. The programme lists IBM curriculum collaboration."],
  ["btech-aiml", "Deep learning, computer vision, natural language processing, IBM Watson integration and industry dataset capstones."],
  ["btech-cybersecurity", "Digital forensics, incident response, cryptography, network security and security operations tools. The programme lists an IBM collaboration."],
  ["btech-datascience", "SAS Viya and Visual Analytics, statistical modelling, time series, Hadoop, Spark and SQL."],
  ["btech-marine", "Engine-room simulation, workshops, naval architecture and ship systems. The page describes a sea-training component and a pathway toward engineering officer certification."],
  ["bsc-nautical", "Navigation simulators, bridge resource management, maritime law, cargo operations and port management. This is a pre-sea route toward deck officer qualifications."],
  ["bba-maritime", "Shipping and logistics or port management, internships, port visits, analytics and enterprise resource planning."],
  ["mba-analytics", "Business decision-making with Python, R, Tableau and Power BI, AI strategy, machine learning and industry projects."],
  ["mba-maritime", "Port management, shipping and logistics, simulation labs and port visits. The programme describes a collaboration with FFFAI and an optional Acacia University dual-degree pathway."],
  ["mba-general", "Marketing, finance, HR, international business, entrepreneurship and supply chain management. The page lists capstones, case-based learning and an optional Acacia University dual-degree pathway."],
  ["dns-nautical", "Navigation and chart work, seamanship, marine engineering basics, weather and oceanography, communications, maritime laws, SOLAS and MARPOL."],
];

const programmeRecords = PROGRAMMES.flatMap(([level, title, duration, description, eligibility], index) => {
  const [slug, curriculum] = programmePages[index];
  const path = "programs/" + slug;
  const faculty = ["btech-marine", "bsc-nautical", "dns-nautical"].includes(slug)
    ? "Faculty of Maritime Studies"
    : slug.startsWith("btech-") ? "Faculty of Engineering & Technology" : "Faculty of Management Studies";
  return [
    { ...entry(slug + "-overview", "programmes", path, title, title + " duration and curriculum", [level, duration, faculty, description, curriculum].join(". ")), level, duration, faculty },
    entry(slug + "-eligibility", "eligibility", path, title, title + " eligibility", eligibility),
  ].map((record) => ({ ...record, programmeId: slug }));
});

export const records = [
  entry("catalogue", "programmes", "programs", "Academic Programs", "Goa programme catalogue (UG, PG and Diploma)",
    "Featured programmes currently listed by level: " + PROGRAMMES.map(([level, title]) => level + " " + title).join("; ") + ". Aviation Management is marked upcoming on the university homepage."),
  ...programmeRecords,
  { ...entry("aviation-status", "programmes", "programs/bba-aviation", "BBA (Hons.) in Aviation Management", "Upcoming Aviation Management",
    "The dedicated programme page labels BBA (Hons.) Aviation Management upcoming. The catalogue lists a three- or four-year pathway, 10+2 or equivalent in any stream, and collaboration with MH Cockpit. No start date or open intake is confirmed."), programmeId: "bba-aviation", level: "UG", status: "upcoming" },
  entry("faculty", "faculties", "academics/faculties", "Faculties & Academic Integration", "Goa flagship faculties",
    "The dedicated faculty page identifies Engineering & Technology, Management Studies, and Maritime Studies. It lists the School of Engineering & Technology, School of Management Studies and Vassudeva Salgaocar School of Maritime Studies."),
  entry("engineering", "faculties", "academics/engineering", "Faculty of Engineering & Technology", "Goa engineering faculty",
    "The engineering faculty lists Computer Science & Engineering and its AI and Machine Learning, Cyber Security, and Data Science and AI pathways."),
  entry("management", "faculties", "academics/management", "Faculty of Management Studies & Research", "Goa management faculty",
    "The management faculty covers business analytics, artificial intelligence, port operations and logistics pathways. It lists undergraduate BBA and postgraduate MBA study."),
  entry("maritime", "faculties", "academics/maritime", "Faculty of Maritime Studies and Research", "Goa maritime faculty",
    "The maritime faculty lists B.Tech Marine Engineering, B.Sc. Nautical Science and Diploma in Nautical Science as pre-sea pathways."),
  entry("application", "admissions", "apply", "Start Your Application", "Five-step Goa application process",
    "Create an admissions portal account, fill out the application and upload documents. Pay the application fee and retain the receipt. The university then verifies eligibility and issues a conditional offer to eligible applicants. Pay the amount in the offer to confirm admission. Finally, report for physical verification and enrolment."),
  entry("documents", "admissions", "apply", "Start Your Application", "Admission application documents",
    "The Goa checklist requests clear scans of Class 10 and 12 marksheets and passing certificates, graduation marksheet for PG applications, leaving or transfer certificate, migration certificate for non-Goa board students, government ID and recent colour passport photographs with a white background."),
  entry("fees", "fees and scholarships", "apply", "Start Your Application", "Application fee and admission fee procedure",
    "The official application page directs payment of the application fee through the online portal, and payment of the admission fee according to the offer letter. It does not list a payable rupee amount. Confirm current tuition, application, accommodation and mess fees and scholarship details with Goa admissions. Do not use general FAQ figures for Goa fees and scholarships."),
  entry("portal", "admissions", PORTAL, "Ganpat University Goa Admission Portal", "Official Goa application portal",
    "The university links this portal for online registration, application and payments. The official application page provides the detailed steps and required document list."),
  entry("brochure", "programmes", BROCHURE, "Ganpat University Goa Admissions Flyer", "Admissions flyer and in-house maritime safety modules",
    "Page 2 lists survival techniques, fire prevention and firefighting, basic first aid, personal safety and social responsibilities, and designated security duties training. The flyer identifies these as in-house modules for B.Tech Marine Engineering and B.Sc. Nautical Science. It does not advertise separate public enrolment for these modules. Consult dedicated programme pages for current admission requirements."),
  entry("contact", "contact and location", "contact", "Let’s Connect", "Goa campus address and admissions contact",
    campusAddress + ". Admissions email: " + EMAIL + ". Toll-free phone: " + PHONE + ". Office hours: Monday–Saturday, 9 am–6 pm IST."),
  entry("faculty-contact", "contact and location", "contact", "Let’s Connect", "Faculty admissions email addresses",
    "Management: admission.fms@ganpatuniversitygoa.in. Maritime: admission.fmts@ganpatuniversitygoa.in. Engineering: admission.foet@ganpatuniversitygoa.in."),
  entry("campus", "campus facilities", "campus", "Campus Life in Goa", "Verna transit campus and facilities",
    "The official gallery shows the transit campus, classrooms, a computer lab and student residences. The separate proposed campus plans digital classrooms, laboratories, smart libraries and recreation space. Do not describe proposed infrastructure as already open."),
  entry("life", "student life", "campus", "Campus Life in Goa", "Student life and coastal activities",
    "The university highlights student clubs, co-curricular activities, water sports, coastal cleanups and participation in local culture. The campus page presents these as examples rather than a dated schedule."),
  entry("hostel", "accommodation", "campus/hostel", "Hostel & Student Housing", "Goa hostel rooms and residence amenities",
    "The Goa hostel page describes furnished twin-sharing, air-conditioned rooms, Wi-Fi, dining, lounges, laundry, indoor games and gym facilities. It mentions round-the-clock security, CCTV, biometric entry and wardens. Confirm availability and charges with the university."),
  entry("library", "campus facilities", "library", "Library", "Nalanda Knowledge Resource Centre library",
    "The library page gives regular hours of 9 am to 6 pm, Monday through Saturday, with possible changes during exams. It describes study areas, print and digital collections, a KOHA online catalogue and an institutional research repository."),
  entry("career", "careers", "career-placement", "Career Development Cell", "Career mentoring and placement preparation",
    "The Goa Career Development Cell describes one-to-one mentoring, resume and aptitude training, mock interviews, industry interactions and campus recruitment support. The page does not establish a placement-rate or salary-package guarantee."),
  entry("internships", "careers", "career-placement", "Career Development Cell", "Goa internship and placement contact",
    "The Career Development Cell helps students identify suitable internships, prepare applications and practise interviews. The university lists Placement@ganpatuniversitygoa.in for placement enquiries."),
  entry("partners", "industry partnerships", "/", "Ganpat University Goa", "Verified programme collaborations",
    "The university lists IBM with Computer Science & Engineering and its AI and Machine Learning and Cyber Security specialisations, SAS with B.Tech CSE Data Science and AI and MBA Business Analytics and AI, and FFFAI (Federation of Freight Forwarders’ Associations in India) with MBA Maritime Management. These are curriculum links, not job guarantees."),
  entry("about", "about and history", "about/ganpat-university-goa", "About Ganpat University Goa", "About Ganpat University Goa",
    "Ganpat University Goa is a multidisciplinary institution established under the Goa Private Universities Act and promoted by the Ganpat & Manju Foundation. Its Goa academic focus includes engineering, management and maritime studies."),
  entry("foundation", "about and history", "about/ganpat-manju-foundation", "Ganpat & Manju Foundation", "Ganpat & Manju Foundation",
    "The non-profit Section 8 Ganpat & Manju Foundation is the sponsoring body, supported by Padma Shri Dr. Ganpat I. Patel and family. Its stated focus includes education, skills, research and community development."),
  entry("vision", "vision and mission", "about/vision-mission", "Vision & Mission", "University vision and mission",
    "The vision emphasises holistic development, transformative learning, innovation and responsible leadership. The mission emphasises an interdisciplinary, residential learning environment with mentorship, research, practical experience, ethical values, cultural understanding and wellbeing."),
  entry("objectives", "vision and mission", "objectives", "Objectives of the University", "Academic and institutional objectives",
    "Stated objectives include creating and sharing knowledge, improving teaching and research, developing skills, expanding access to digital learning and strengthening academic and industry collaboration. These objectives do not establish that a specific programme or centre is already operational."),
  entry("research", "research and innovation", "academics/centers", "Centers of Excellence", "Research, innovation and skills centres",
    "The Goa centres page describes work in AI and machine learning, skill development, startup incubation and entrepreneurship, linguistic and cultural studies, and corporate learning and workforce development. It does not give a schedule or guarantee funding."),
  entry("updates", "news and events", "/", "Ganpat University Goa", "Published admissions announcement and event dates",
    "The official homepage advertises admissions for academic year 2026–27. This announcement does not specify a closing date. The reviewed university pages do not provide a confirmed upcoming event calendar; direct students to the university for dates."),
  entry("faq", "frequently asked questions", "apply", "Start Your Application", "Common admissions questions",
    "The official Goa admissions steps answer how to apply, where to pay, how offers are issued and when physical verification happens. Eligibility and accepted entrance tests should be checked on each Goa programme page. Some generic FAQ entries mention subjects and statistics outside the published Goa catalogue and must not be relied on."),
  entry("online-refund-terms", "fees and scholarships", "terms", "Terms & Conditions", "Online registrations and processed payments",
    "Section 10 of the Goa website terms says online registrations cannot be cancelled and processed payments are non-refundable under those website terms. Tuition and application fees may vary, and registrations depend on eligibility and seat availability. This is a description of the website terms, not confirmation of a programme withdrawal entitlement or which rules apply to an individual case. Confirm the applicable written policy with admissions before paying or withdrawing."),
  { ...entry("marine-selection", "eligibility", "programs/btech-marine", "B.Tech Marine Engineering", "Marine Engineering selection and medical standards",
    "The programme page names IMU CET and also references national or state JEE under selection where applicable. It lists DG Shipping medical standards, including normal colour vision and 6/6 eyesight. Ask admissions which entrance route applies to the candidate."), programmeId: "btech-marine" },
  { ...entry("nautical-selection", "eligibility", "programs/bsc-nautical", "B.Sc. Nautical Science", "Nautical Science selection and medical standards",
    "The programme page names IMU-CET or the applicable national or state joint entrance examination, followed by interview, sponsorship screening and medical examination. It specifies 6/6 eyesight and no colour blindness under DG Shipping norms."), programmeId: "bsc-nautical" },
  { ...entry("bba-maritime-careers", "careers", "academics/management", "Faculty of Management Studies & Research", "BBA Maritime Management career paths",
    "The faculty lists logistics executive, port operations executive, shipping line executive and supply chain analyst as possible roles. These are career paths rather than reported placements."), programmeId: "bba-maritime" },
  { ...entry("mba-analytics-careers", "careers", "academics/management", "Faculty of Management Studies & Research", "MBA Business Analytics and AI career paths",
    "The faculty lists business analyst, data scientist, risk and fraud analyst and customer insights manager among possible roles. These are examples rather than placement outcomes."), programmeId: "mba-analytics" },
  { ...entry("mba-maritime-careers", "careers", "academics/management", "Faculty of Management Studies & Research", "MBA Maritime Management career paths",
    "The faculty identifies shipping operations, cruise and tourism operations, international trade and cargo movement, inland waterways, and maritime policy as possible career areas."), programmeId: "mba-maritime" },
  { ...entry("dns-careers", "careers", "academics/maritime", "Faculty of Maritime Studies and Research", "Diploma in Nautical Science career paths",
    "The faculty describes deck cadet and later deck officer roles at sea, subject to progression and qualifications. It also lists port management, shipping operations and logistics as examples of shore-based career areas."), programmeId: "dns-nautical" },
  entry("virtual-tour", "campus facilities", "about/virtual-tour", "Virtual Tour", "Virtual tour of Goa campus spaces",
    "The official virtual tour page presents classrooms, labs and hostel facilities in Verna. Contact Goa admissions to ask about an in-person visit."),
];
