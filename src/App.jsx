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
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div
      className={`min-h-screen px-4 py-6 md:px-8 md:py-10 transition-colors duration-300 ${
        dark ? "page-shell-dark" : "page-shell-light"
      }`}
    >
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-2 select-none">
            <span className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Ken
            </span>
            <span className="font-script text-2xl md:text-4xl text-gradient-accent font-semibold">
              Portfolio
            </span>
          </div>

          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/50 text-slate-800 shadow-md backdrop-blur-md transition hover:scale-105 dark:border-white/10 dark:bg-slate-800/60 dark:text-amber-200"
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

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-8">
          <Sidebar />
          <div className="glass-panel flex h-full min-h-0 flex-col p-5 md:p-8">
            <PortfolioNav />
            <div className="min-h-0 flex-1 overflow-y-auto pr-1">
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
