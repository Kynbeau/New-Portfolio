/** Email used for the contact form (mailto). Keep in sync with sidebar if you change it. */
export const CONTACT_EMAIL = "kent.andrey.aguhob@gmail.com";

export const profile = {
  name: "Kent Andrey F. Aguhob",
  title: "Full-Stack Developer",
  location: "Digos City, Davao del Sur, PH",
  phone: "+63 994 506 8423",
  openToWork: true,
  graduation: "July 2026",
  gwa: "3.51 / 4.0",
  summary:
    "Full-stack developer with real-world experience building production-ready systems like CHoDaMS—a web and mobile housing data management system for the Digos City Housing and Relocation Office. Skilled in React, PHP/Laravel, Node.js, Flutter, and database design, with a track record of solving real problems through technology.",
  highlights: [
    { label: "Built CHoDaMS", value: "Web + Mobile" },
    { label: "Graduated", value: "July 2026" },
    { label: "Recent internship", value: "NZ · 2026" },
    { label: "Core stack", value: "React · Laravel · Flutter" },
  ],
};

export const skillGroups = [
  {
    title: "Front-End",
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "TailwindCSS", "React"],
  },
  {
    title: "Back-End",
    skills: ["PHP", "RESTful APIs", "Node.js", "Laravel"],
  },
  {
    title: "Mobile",
    skills: ["Flutter", "Dart"],
  },
  {
    title: "Database",
    skills: ["MariaDB", "SQLite", "Database Design"],
  },
  {
    title: "Other",
    skills: ["GPS Geotagging", "OpenStreetMap", "Leaflet", "Git", "Role-Based Auth"],
  },
];

export const softSkills = [
  "Problem-solving & logical thinking",
  "Attention to detail",
  "Adaptability in technical tasks",
  "Team collaboration",
];

export const experience = [
  {
    id: "epathways-intern",
    role: "IT Intern – Graphic Design & Digital Operations",
    company: "ePathways New Zealand & Exalt Property Accommodation",
    location: "Auckland, New Zealand",
    period: "March – June 2026",
    type: "Internship",
    bullets: [
      "Designed marketing visuals, posters, and listing graphics in Canva for accommodation and course promotions.",
      "Managed and distributed accommodation listings across Facebook groups, Meta Business Suite, and Instagram.",
      "Configured and migrated email templates in the LazyMagnet platform to improve layout and deliverability.",
      "Built and updated online forms in Google Forms for tenant data collection and screening.",
      "Encoded and proofread academic program details in the company admin system to ensure data accuracy.",
      "Assisted in data migration and system testing of the Exalt accommodation website.",
    ],
  },
  {
    id: "bing-listing",
    role: "Business Listing Associate",
    company: "Freelance",
    location: "Online · Work-from-Home",
    period: "2020",
    type: "Freelance",
    bullets: [
      "Collected and verified geographic location data for multiple business listings.",
      "Recorded coordinates and property details in spreadsheets with consistent accuracy.",
      "Created and managed business entries through Bing Places for Business.",
      "Handled OTP verification using virtual phone lines to complete listing approvals.",
      "Maintained daily task quotas while ensuring correctness and timely submission.",
    ],
  },
];

export const education = [
  {
    id: "bsit",
    degree: "Bachelor of Science in Information Technology",
    school: "University of Mindanao Digos College",
    location: "Roxas Avenue, Digos City, Davao del Sur",
    period: "2022 – July 2026",
    note: "General Weighted Average (GWA): 3.51 / 4.0",
  },
  {
    id: "shs",
    degree: "Accountancy, Business, and Management",
    school: "Senior High School in Digos City",
    location: "Igpit, Digos City, Davao del Sur",
    period: "2020 – 2022",
    note: "With Honors",
  },
  {
    id: "css",
    degree: "Technical Vocational Education – Computer Systems Servicing (CSS)",
    school: "Digos City National High School",
    location: "Rizal Avenue, Digos City, Davao del Sur",
    period: "2016 – 2020",
    note: "With Honors",
  },
];

/**
 * Certificate PDFs in /public/certificates/
 * Featured entries: ITS exams (₱850 each, passed).
 * html-css-cert.pdf is a copy of "HTML & CSS CERT.pdf" with a URL-safe name (ampersand breaks many links).
 */
export const certificates = [
  {
    title: "HTML & CSS",
    filename: "html-css-cert.pdf",
    featured: true,
    note: "ITS",
  },
  {
    title: "Database",
    filename: "DATABASE CERT.pdf",
    featured: true,
    note: "ITS",
  },
  {
    title: "CSS Essentials",
    filename:
      "CSS_Essentials_certificate_kent-andrey-aguhob-gmail-com_6f6e8db8-0e9c-48bb-b8f8-4ba7a02ad7c6 (1).pdf",
    featured: false,
  },
  {
    title: "Data Analytics Essentials",
    filename:
      "Data_Analytics_Essentials_certificate_kent-andrey-aguhob-gmail-com_4f6232c9-05af-4a9d-874e-61dd8235d191 (1).pdf",
    featured: false,
  },
  {
    title: "HTML Essentials",
    filename:
      "HTML_Essentials_certificate_kent-andrey-aguhob-gmail-com_5a0de03c-5cff-4c9a-8aac-22b21f56f483 (1).pdf",
    featured: false,
  },
  {
    title: "Introduction to Data Science",
    filename:
      "Introduction_to_Data_Science_certificate_kent-andrey-aguhob-gmail-com_46674f11-3ad9-4a37-9f76-3699ce05abdd.pdf",
    featured: false,
  },
  {
    title: "JavaScript Essentials 1",
    filename:
      "JavaScript_Essentials_1_certificate_kent-andrey-aguhob-gmail-com_63935d76-c3c3-40ee-9398-3e49cba7f1b1 (2).pdf",
    featured: false,
  },
  {
    title: "JavaScript Essentials 2",
    filename:
      "JavaScript_Essentials_2_certificate_kent-andrey-aguhob-gmail-com_d3f7236a-6182-4b2d-88d6-44b7d7c812f0 (1).pdf",
    featured: false,
  },
  {
    title: "Programming Basics",
    filename: "Programming Basics.pdf",
    featured: false,
  },
];

/** Path under site root (respects Vite `base` / `BASE_URL`). */
export function certificatePath(filename) {
  let base = import.meta.env.BASE_URL || "/";
  if (!base.endsWith("/")) base = `${base}/`;
  return `${base}certificates/${encodeURIComponent(filename)}`;
}

/**
 * Full URL to open the PDF in a new tab (fixes relative / `&` issues and some SPA rewrites).
 */
export function certificateFileUrl(filename) {
  const path = certificatePath(filename);
  if (typeof window !== "undefined" && window.location?.origin) {
    return new URL(path, window.location.origin).href;
  }
  return path;
}

/** Resume PDF in /public/resume/ (URL-safe encoding for spaces/parentheses). */
export function resumeFileUrl() {
  const filename = "Kent_Andrey_Aguhob_Resume.pdf";
  let base = import.meta.env.BASE_URL || "/";
  if (!base.endsWith("/")) base = `${base}/`;
  const path = `${base}resume/${encodeURIComponent(filename)}`;
  if (typeof window !== "undefined" && window.location?.origin) {
    return new URL(path, window.location.origin).href;
  }
  return path;
}

/** Repositories with live GitHub links */
export const repoProjects = [
  {
    id: "chodams",
    title: "CHoDaMS",
    subtitle: "City Housing Data Management System",
    category: "Full-Stack System",
    featured: true,
    description:
      "Production-ready housing data system for Digos City Government — automates eligibility scoring with a custom Weighted Scoring Algorithm, manages beneficiary lot assignments, and uses offline-first field surveys with bi-directional sync.",
    highlights: [
      "Weighted Scoring Algorithm for eligibility",
      "Custom bi-directional sync engine",
      "Offline-first mobile field surveys",
      "Geo-spatial mapping with OpenStreetMap",
      "Role-based access: Super Admin / Admin / Validator",
    ],
    tech: ["React", "Laravel", "PHP", "RESTful APIs", "MariaDB", "Flutter", "SQLite"],
    repoUrl: "https://github.com/kurisujon/chodams_web",
    repoUrlMobile: "https://github.com/kurisujon/chodams_mobile",
    bannerImage: "/projectss/chodams.png",
    bannerClass: "from-blue-700 to-cyan-600",
    bannerIcon: "house",
    iconColor: "text-white",
  },
  {
    id: "hoteldeluna",
    title: "Hotel de Luna",
    subtitle: "Hotel Reservation & Management System",
    category: "Web Application",
    description:
      "Role-based hotel management system with separate Admin and Customer dashboards. Customers can book rooms, request room service, and submit complaints, while admins manage rooms, sales analytics, and all operations.",
    highlights: [
      "Role-based login (Admin / Customer)",
      "Admin dashboard with sales & analytics",
      "Room booking & reservation system",
      "Room service & complaint forms",
      "Interactive room floor map (1st floor, A1, etc.)",
      "Customer booking monitoring",
    ],
    tech: ["React", "Laravel", "PHP", "RESTful APIs", "MySQL"],
    repoUrl: "https://github.com/Kynbeau/Hoteldeluna",
    bannerImage: "/projectss/hoteldeluna.jpg",
    bannerClass: "from-indigo-600 to-purple-700",
    bannerIcon: "hotel",
    iconColor: "text-white",
  },
  {
    id: "projectpulse",
    title: "ProjectPulse",
    subtitle: "Student Project Creator & Task Tracking",
    category: "Mobile Application",
    description:
      "Android app for student teams—create group projects, assign tasks, track deadlines, and monitor progress in one place.",
    highlights: [
      "Group project creation & task assignment",
      "Deadline tracking with progress monitoring",
      "Built for collaborative student workflows",
    ],
    tech: ["Android Studio", "Java", "XML"],
    repoUrl: "https://github.com/Kynbeau/ProjectPulse",
    bannerClass: "from-sky-500 to-blue-700",
    bannerIcon: "school",
    iconColor: "text-white",
  },
];

/** Design prototypes — add Figma/demo URLs when available */
export const prototypeProjects = [
  {
    id: "lovebeep",
    title: "LoveBeep",
    subtitle: "Location-Based Matchmaking App",
    category: "Mobile App Prototype",
    description:
      "Dating and social connection app inspired by Love Alarm—detects when someone who likes you is nearby, displays a floating heart radar, and includes a rewards system for date spot discounts.",
    highlights: [
      "LoveAlarm radar with live nearby matches",
      "LoveCoins rewards system for date discounts",
      "User profiles with match preferences",
    ],
    tech: ["Figma", "UI/UX Design", "Mobile Prototype"],
    prototypeUrl:
      "https://www.figma.com/design/wEmMpC3aO1KCiO2w8fTWiS/Love-Beep?node-id=18-53&t=mo6Wc6w1Xosp083p-1",
    bannerImage: "/projectss/lovebeeplovealarm.png",
    bannerClass: "from-rose-400 to-pink-600",
    bannerIcon: "heart",
    iconColor: "text-white",
  },
  {
    id: "virtualverse",
    title: "VirtualVerse",
    subtitle: "Photographer–Client Connection Platform",
    category: "Web App Prototype",
    description:
      "A portfolio and booking platform where photographers showcase their work, clients discover and hire photographers, and messaging + tips sections build a creative community.",
    highlights: [
      "Photographer portfolios & hiring system",
      "Photo feed with likes and discovery",
      "Messages, notifications, and photography tips",
    ],
    tech: ["Figma", "UI/UX Design", "Web Prototype"],
    prototypeUrl:
      "https://www.figma.com/design/M1cDjZejLyiDkDBP9gnm7M/Photography?node-id=0-1&t=0WQN2vjKP8HrNvtw-1",
    bannerImage: "/projectss/virtualverse.png",
    bannerClass: "from-green-900 to-emerald-950",
    bannerIcon: "camera",
    iconColor: "text-amber-300",
  },
  {
    id: "farmers-link",
    title: "Farmer's Link",
    subtitle: "Fresh Produce Ordering App",
    category: "Mobile App Prototype",
    description:
      "E-commerce mobile app connecting farmers directly to consumers—farmers list fresh produce, buyers order for delivery or pick-up, and farm markets are shown with maps.",
    highlights: [
      "Delivery, Pick-Up, and Farm Mart options",
      "Nearby farm markets with delivery fees",
      "Search and browse fresh vegetables & fruits",
    ],
    tech: ["Figma", "UI/UX Design", "Mobile Prototype"],
    prototypeUrl:
      "https://www.figma.com/design/DAS925fduwL4of3GqlbizI/Untitled?node-id=0-1&t=TBAhpriUHnARidmN-1",
    bannerImage: "/projectss/farmerslink.png",
    bannerClass: "from-white to-emerald-50",
    bannerIcon: "leaf",
    iconColor: "text-emerald-700",
  },
];
