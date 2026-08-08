import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import PortfolioNav from "./components/PortfolioNav";
import ProjectsPage from "./components/ProjectsPage";
import {
  CertificatesSection,
  ContactSection,
  ExperienceSection,
  HomeSection,
  SkillsSection,
} from "./components/MainContent";

function App() {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    // Check if user has saved preference
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      return savedTheme === "dark";
    }
    // Default to light mode
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    // Save user preference to localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", dark ? "dark" : "light");
    }
  }, [dark]);

  return (
    <div
      className={`min-h-screen px-4 py-5 transition-colors duration-300 md:px-6 md:py-6 lg:px-8 ${
        dark ? "page-shell-dark" : "page-shell-light"
      }`}
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex items-center justify-between gap-4">
          <div className="select-none">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-sky-400/70">
              Portfolio
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white md:text-3xl">
                Kent Aguhob
              </span>
              <span className="text-gradient-accent text-2xl font-semibold md:text-3xl">Developer</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-sky-200/70 bg-white/60 text-slate-700 shadow-md backdrop-blur-md transition hover:scale-105 dark:border-sky-500/20 dark:bg-slate-900/70 dark:text-sky-300"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? (
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M12 3a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1zm0 15a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1zm8.66-10a1 1 0 0 1-.37 1.37l-.79.45a1 1 0 1 1-1-1.73l.79-.45a1 1 0 0 1 1.37.36zM5.5 14.5l-.79.45a1 1 0 1 1 1 1.73l.79-.45a1 1 0 1 1-1-1.73zM21 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM5 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm14.66-5.66a1 1 0 0 1-1.37.37l-.79-.45a1 1 0 1 1 1-1.73l.79.45a1 1 0 0 1 .37 1.36zM6.5 6.5l-.79-.45a1 1 0 1 1 1-1.73l.79.45a1 1 0 1 1-1 1.73zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M21.64 13a1 1 0 0 0-1.05-.14 8.05 8.05 0 0 1-3.37.73 8.15 8.15 0 0 1-8.14-8.1 8.59 8.59 0 0 1 .25-2A1 1 0 0 0 8 2.36a10.14 10.14 0 1 0 14 11.69 1 1 0 0 0-.36-1.05z" />
              </svg>
            )}
          </button>
        </header>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
          <div className="lg:sticky lg:top-6 lg:shrink-0 lg:self-start">
            <Sidebar />
          </div>

          <div className="glass-panel flex min-h-[min(720px,calc(100vh-7rem))] min-w-0 flex-1 flex-col p-5 md:p-7 lg:max-h-[calc(100vh-7rem)]">
            <PortfolioNav />
            <div className="content-scroll min-h-0 flex-1 overflow-y-auto pr-1">
              <Routes>
                <Route path="/" element={<HomeSection />} />
                <Route path="/skills" element={<SkillsSection />} />
                <Route path="/projects" element={<ProjectsPage mode="repos" />} />
                <Route path="/projects/prototypes" element={<ProjectsPage mode="prototypes" />} />
                <Route path="/certificates" element={<CertificatesSection />} />
                <Route path="/experience" element={<ExperienceSection />} />
                <Route path="/contact" element={<ContactSection />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
