/** Email used for the contact form (mailto). Keep in sync with sidebar if you change it. */
export const CONTACT_EMAIL = "Kent.andrey.aguhob@gmail.com";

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
  const filename = "Resume-Aguhob (6).pdf";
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
    id: "chodams-web",
    title: "CHODAMS",
    subtitle: "City Housing Data Management System",
    category: "Web Application",
    description:
      "Web app for Digos City Housing: field surveys, validator capture, admin review—digital workflow instead of paper.",
    tech: ["Laravel", "Inertia", "React", "Vite", "Tailwind CSS", "PHP", "JavaScript", "MySQL"],
    repoUrl: "https://github.com/Kynbeau/Chodams",
    bannerClass: "from-emerald-600 to-emerald-800",
    bannerIcon: "house",
    iconColor: "text-white",
  },
  {
    id: "chodams-mobile",
    title: "CHODAMS Mobile",
    subtitle: "City Housing App",
    category: "Mobile Application",
    description:
      "Flutter mobile app for on-site CHODAMS data capture and faster field workflows.",
    tech: ["Flutter", "Dart"],
    repoUrl: "https://github.com/Kynbeau/Chodamsapp",
    bannerClass: "from-emerald-600 to-teal-800",
    bannerIcon: "house",
    iconColor: "text-white",
  },
  {
    id: "projectpulse",
    title: "ProjectPulse",
    subtitle: "Student Project Creator & Task Tracking",
    category: "Mobile Application",
    description:
      "Android Studio app for teams: create projects, assign tasks, deadlines, and track progress.",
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
    description: "Radar alerts when someone nearby matches your interests.",
    tech: ["Figma", "Prototype", "Concept"],
    prototypeUrl: null,
    bannerClass: "from-rose-400 to-pink-600",
    bannerIcon: "heart",
    iconColor: "text-white",
  },
  {
    id: "virtualverse",
    title: "VirtualVerse",
    subtitle: "Photographer–Client Connection Platform",
    category: "Web App Prototype",
    description: "Photographers showcase work; clients browse and book.",
    tech: ["Figma", "Prototype", "Concept"],
    prototypeUrl: null,
    bannerClass: "from-green-900 to-emerald-950",
    bannerIcon: "camera",
    iconColor: "text-amber-300",
  },
  {
    id: "farmers-link",
    title: "Farmer's Link",
    subtitle: "Fresh Produce Ordering App",
    category: "Mobile App Prototype",
    description: "Farmers list produce; buyers order online.",
    tech: ["Figma", "Prototype", "Concept"],
    prototypeUrl: null,
    bannerClass: "from-white to-emerald-50",
    bannerIcon: "leaf",
    iconColor: "text-emerald-700",
  },
];
