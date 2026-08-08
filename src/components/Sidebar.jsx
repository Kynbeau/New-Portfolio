import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { CONTACT_EMAIL, profile, resumeFileUrl } from "../data/portfolio";

const PLACEHOLDER_PORTRAIT =
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=faces";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Kynbeau",
    icon: (
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kent-andrey-aguhob-5b5a97306/",
    icon: (
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/kenbeau03/",
    icon: (
      <path d="M13.5 9H15V6.5h-1.5c-1.93 0-3.5 1.57-3.5 3.5V11H8v3h2.5v7h3v-7H17l.5-3h-3.5v-1c0-.55.45-1 1-1z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/kyn.beau/",
    icon: (
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.406 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    ),
  },
];

const contactItems = [
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
    icon: (
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
    ),
  },
  {
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: (
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    ),
  },
  {
    label: "Location",
    value: profile.location,
    href: null,
    icon: (
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
    ),
  },
];

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

function Sidebar() {
  const [photo, setPhoto] = useState("/profile.jpg");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial dark mode state
    const checkDarkMode = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    
    checkDarkMode();
    
    // Listen for dark mode changes
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    
    return () => observer.disconnect();
  }, []);

  return (
    <motion.aside
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.05 } } }}
      className={`${isDark ? "sidebar-panel" : "sidebar-panel-light"} mx-auto flex shrink-0 flex-col gap-4 p-5 lg:mx-0`}
    >
      <motion.div variants={item} className="flex flex-col items-center text-center">
        <div className="relative">
          {profile.openToWork ? (
            <span className={`absolute -right-2 -top-2 z-10 inline-flex items-center gap-1.5 rounded-full border ${isDark ? "border-blue-400/40 bg-blue-500/15 text-sky-200" : "border-blue-400 bg-blue-50 text-blue-800"} px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm`}>
              <span className={`h-1.5 w-1.5 rounded-full ${isDark ? "bg-sky-400" : "bg-blue-500"} animate-pulse`} aria-hidden />
              Open
            </span>
          ) : null}
          <div className="photo-ring rounded-2xl">
            <img
              src={photo}
              alt={profile.name}
              onError={() => setPhoto(PLACEHOLDER_PORTRAIT)}
              className="h-[132px] w-[132px] rounded-[13px] object-cover bg-slate-900"
            />
          </div>
        </div>

        <h2 className={`mt-4 max-w-[220px] text-balance text-[15px] font-bold leading-snug ${isDark ? "text-white" : "text-slate-900"}`}>
          {profile.name}
        </h2>
        <p className={`mt-1 text-sm font-medium ${isDark ? "text-sky-300" : "text-blue-600"}`}>{profile.title}</p>
        <p className={`mt-1 text-[11px] tracking-wide ${isDark ? "text-slate-400" : "text-slate-500"}`}>
          BSIT · GWA {profile.gwa} · {profile.graduation}
        </p>

        <div className="mt-4 flex justify-center gap-2">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${
                isDark
                  ? "border-sky-500/20 bg-white/5 text-sky-300 hover:border-sky-400/50 hover:bg-sky-500/10 hover:text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                {s.icon}
              </svg>
            </a>
          ))}
        </div>
      </motion.div>

      <motion.div
        variants={item}
        className={`rounded-2xl border p-3.5 ${
          isDark
            ? "border-white/8 bg-white/[0.03]"
            : "border-slate-200 bg-slate-50"
        }`}
      >
        <ul className="space-y-2.5">
          {contactItems.map((c) => (
            <li key={c.label} className="flex items-start gap-2.5 text-left">
              <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                isDark
                  ? "bg-sky-500/10 text-sky-400"
                  : "bg-blue-100 text-blue-700"
              }`}>
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                  {c.icon}
                </svg>
              </span>
              {c.href ? (
                <a
                  href={c.href}
                  className={`min-w-0 pt-0.5 text-xs font-medium leading-snug transition break-all ${
                    isDark
                      ? "text-slate-200 hover:text-sky-300"
                      : "text-slate-700 hover:text-blue-700"
                  }`}
                >
                  {c.value}
                </a>
              ) : (
                <span className={`min-w-0 pt-0.5 text-xs font-medium leading-snug break-all ${
                  isDark
                    ? "text-slate-200"
                    : "text-slate-700"
                }`}>{c.value}</span>
              )}
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div variants={item} className="mt-auto space-y-2">
        <a
          href={resumeFileUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="gradient-accent flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:brightness-110"
        >
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11zM8 12h8v2H8v-2zm0 4h8v2H8v-2z" />
          </svg>
          View Resume
        </a>
        <a
          href={resumeFileUrl()}
          download="Kent_Andrey_Aguhob_Resume.pdf"
          className={`flex w-full items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-semibold transition ${
            isDark
              ? "border-sky-500/25 bg-transparent text-sky-300 hover:border-sky-400/50 hover:bg-sky-500/10 hover:text-white"
              : "border-slate-300 bg-white text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
          }`}
        >
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
          </svg>
          Download PDF
        </a>
      </motion.div>
    </motion.aside>
  );
}

export default Sidebar;
