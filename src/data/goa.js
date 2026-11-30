export const PORTAL = "https://admissiongoa.ganpatuniversity.ac.in/";
export const BROCHURE = "https://www.ganpatuniversitygoa.in/files/e2fa6a63bab54e0fe1f8da4a9bafb502";
export const EMAIL = "admission.goa@ganpatuniversity.ac.in";
export const PHONE = "1800 889 1555";

export const NAV_ITEMS = [
  ["About", "#about"],
  ["Programmes", "#academics"],
  ["Faculties", "#faculties"],
  ["Campus Life", "#campus"],
  ["Admissions", "#admissions"],
  ["Contact", "#contact"],
];

const computing = "Recognised 10+2 science qualification with at least 45% (40% for reserved categories) in Physics, Mathematics and Chemistry or Computer, including theory and practical marks. Merit and university quota guidelines apply.";
const maritime = "10+2 with 60% in PCM (55% for SC/ST) and 50% in English in Class 10 or 12.";
const medical = " DG Shipping medical and vision standards apply.";
const mba = "Bachelor’s degree in any discipline with at least 50% aggregate.";

export const PROGRAMMES = [
  ["UG", "B.Tech Computer Science & Engineering", "4 years", "Study algorithms, operating systems, databases and software engineering through the programme’s IBM collaboration.", computing],
  ["UG", "B.Tech CSE – Artificial Intelligence & Machine Learning", "4 years", "Explore neural networks, computer vision and natural language processing in association with IBM.", computing],
  ["UG", "B.Tech CSE – Cyber Security", "4 years", "Study cryptography, digital forensics and network and cloud security in association with IBM.", computing],
  ["UG", "B.Tech CSE – Data Science and AI", "4 years", "Develop skills in statistical modelling, data engineering and machine learning with SAS analytics tools.", computing],
  ["UG", "B.Tech Marine Engineering", "4 years", "Study the engines, machinery and systems used aboard commercial vessels.", maritime + medical + " IMU CET and applicable selection rules apply. Maximum ages for general/OBC/SC-ST candidates are 25/28/30 for men and 27/30/32 for women as of 1 August of the admission year."],
  ["UG", "B.Sc. Nautical Science", "3 years", "Prepare for deck operations through navigation, cargo handling and ship management.", maritime + medical + " Ages 17.5–25. Selection includes the applicable entrance exam, interview, sponsorship screening and medical examination."],
  ["UG", "BBA (Hons.) in Maritime Management", "3 or 4 years", "Explore shipping, logistics and port operations through a management curriculum.", "10+2 or equivalent in any stream from a recognised board."],
  ["PG", "MBA – Business Analytics & Artificial Intelligence", "2 years", "Apply analytics and AI to management decisions through a programme offered in association with SAS.", mba + " Valid CAT, MAT, CMAT or GMAT score or university entrance test."],
  ["PG", "MBA in Maritime Management", "2 years", "Study port management or shipping and logistics through a programme developed with FFFAI.", mba],
  ["PG", "MBA (General)", "2 years", "Explore core management disciplines including finance, marketing, HR and supply chain management.", mba],
  ["Diploma", "Diploma in Nautical Science (DNS)", "1 year academic training + 18 months on board", "Build foundations in navigation, seamanship and cargo operations before on-board training.", maritime + " Maximum age 25. IMU CET and company sponsorship are required."],
];


export const GALLERY_TILES = [
  { title: "Recreation space", image: "/goa/recreation.webp", alt: "Table tennis tables in the campus recreation area" },
  { title: "Classroom", image: "/goa/classroom.webp", alt: "A classroom at the transit campus with rows of blue seats" },
  { title: "Residence balcony", image: "/goa/campus-balcony.webp", alt: "A student residence balcony overlooking Verna" },
];
