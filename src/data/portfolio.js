export const profile = {
  name: "Kent Andrey F. Aguhob",
  headline:
    "Full-Stack Developer | AI-Assisted Development & Prompt Engineering",
  summary:
    "BS Information Technology graduate, University of Mindanao Digos College (2026), based in Digos City, Davao del Sur, Philippines. Builds web and mobile apps; works remotely with an international team; uses AI tools with structured prompts and verifies the results.",
  github: "https://github.com/Kynbeau",
  linkedin: "https://www.linkedin.com/in/kent-andrey-aguhob-5b5a97306/",
  resume: "/resume/Kent_Andrey_Aguhob_Resume_Final%20(1).pdf",
};
export const CONTACT_EMAIL = "kent.andrey.aguhob@gmail.com";

// XP is a self-rating from 0 to 8, independent of the skills listed.
export const skillGroups = [
  {
    title: "Programming Languages",
    code: "LNG",
    xp: 7,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "Java",
      "Dart",
      "Visual Basic/.NET",
      "XML",
      "SQL",
    ],
  },
  {
    title: "Frameworks & Libraries",
    code: "FRM",
    xp: 7,
    skills: [
      "React",
      "Next.js",
      "Laravel",
      "TailwindCSS",
      "Flutter",
      "Node.js",
    ],
  },
  {
    title: "Databases & SQL",
    code: "SQL",
    xp: 6,
    skills: [
      "MySQL",
      "MariaDB",
      "SQLite",
      "Supabase",
      "Firebase Realtime Database",
    ],
  },
  {
    title: "AI & Prompting",
    code: "AI",
    xp: 6,
    skills: [
      "Prompt design and iteration",
      "AI-assisted coding and debugging",
      "AI-assisted documentation and ticket analysis",
      "Output verification",
      "AI image generation",
    ],
  },
  {
    title: "Tools & Platforms",
    code: "TLS",
    xp: 5,
    skills: [
      "Vite",
      "Android Studio",
      "Docker",
      "Git/GitHub",
      "Canva",
      "Meta Business Suite",
      "LazyMagnet",
    ],
  },
  {
    title: "APIs & Integrations",
    code: "API",
    xp: 5,
    skills: [
      "REST APIs",
      "Google Login API",
      "Facebook Login API",
      "Firebase APIs",
      "Geolocation APIs",
      "GeoJSON",
      "Geotagging",
    ],
  },
  {
    title: "Other Skills",
    code: "SKL",
    xp: 5,
    skills: [
      "Requirements Analysis",
      "Troubleshooting & Root-Cause Analysis",
      "Reporting & Data Validation",
      "QA & User Acceptance Testing",
      "Stakeholder Communication",
      "Responsive UI Development",
      "Technical Documentation",
    ],
  },
  {
    title: "Core Competencies",
    code: "COR",
    xp: 7,
    skills: [
      "Problem-Solving & Logical Thinking",
      "Attention to Detail",
      "Adaptability",
      "Clear Written Communication",
    ],
  },
];
export const experience = [
  {
    role: "Contractor, IT Developer & Systems Administrator",
    company: "ePathways / Exalt",
    period: "Oct 2026 - Present",
    tasks: [
      "Support internal portals and turn staff feedback into requirements and acceptance criteria.",
      "Define dashboard and reporting requirements, investigate discrepancies and verify fixes on staging.",
      "Triage tickets, document resolutions and review AI-assisted drafts before use.",
    ],
  },
  {
    role: "Digital Operations & Administrative Assistant (Intern)",
    company: "ePathways / Exalt Auckland Accommodation",
    period: "Mar - Jun 2026",
    tasks: [
      "Tested new system features, reported issues and verified requested changes.",
      "Transferred and validated records in Excel, company systems and LazyMagnet.",
      "Updated email templates, managed social media and answered client inquiries.",
    ],
  },
  {
    role: "Business Listing Associate",
    company: "Freelance",
    period: "2020",
    tasks: [
      "Collected and verified geographic location data for business listings.",
      "Recorded coordinates and property information in spreadsheets.",
      "Created and managed listings through Bing Places for Business.",
    ],
  },
];
export const projects = [
  {
    title: "CHoDaMS",
    description:
      "City Housing Data Management System: React, Node.js, Laravel, Flutter, SQLite offline sync, role-based workflows",
    detail:
      "A housing data management system for administrators, validators and field staff. The mobile app saves surveys in SQLite while offline and syncs them with the central database when connectivity returns.",
    stack: ["React", "Node.js", "Laravel", "Flutter", "MariaDB", "SQLite"],
    image: "/projectss/chodams.png",
    web: "https://github.com/kurisujon/chodams_web",
    mobile: "https://github.com/kurisujon/chodams_mobile",
  },
  {
    title: "Hotel de Luna",
    description: "hotel admin dashboard",
    detail:
      "A hotel administration dashboard for tracking room availability, clients, purchases and profit in one place.",
    image: "/projectss/hoteldeluna.jpg",
    web: "https://github.com/Kynbeau/Hoteldeluna",
  },
  {
    title: "ProjectPulse",
    description: "task assignment app, Firebase",
    detail:
      "A student project and task assignment app for tracking deadlines and progress. Firebase handles authentication and data storage.",
    stack: ["Android Studio", "XML", "Firebase"],
  },
];

// Use a title, description and icon for each unlock. A PDF file is optional.
export const achievements = [
  {
    title: "IT Specialist - Databases",
    description: "(Certiport / Pearson VUE, 2026)",
    icon: "database",
    file: "/certificates/DATABASE%20CERT.pdf",
  },
  {
    title: "IT Specialist - HTML and CSS",
    description: "(Certiport / Pearson VUE, 2026)",
    icon: "code",
    file: "/certificates/html-css-cert.pdf",
  },
  {
    title: "BS Information Technology Graduate:",
    description:
      "University of Mindanao Digos College (2026), GWA 3.51 / 4.0 (4.0 = highest; approx. 96%)",
    icon: "cap",
  },
  {
    title: "First Honors, BSIT 2nd Year",
    description: "(S.Y. 2023–2024), GPA 3.54 | UM Digos College",
    icon: "gold",
  },
  {
    title: "Second Honors, BSIT 3rd Year",
    description: "(S.Y. 2024–2025), GPA 3.47 | UM Digos College",
    icon: "silver",
  },
  {
    title: "Graduated Senior High School and Junior High School",
    description: "with honors",
    icon: "trophy",
  },
  {
    title: "Built CHoDaMS:",
    description:
      "a multi-platform housing data management system with offline mobile sync",
    icon: "home",
  },
  {
    title: "Remote work with an international team",
    description: "(internship and contractor roles)",
    icon: "globe",
  },
];
