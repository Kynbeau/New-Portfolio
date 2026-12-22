import ArcadeControls from "./components/ArcadeControls";
import { useEffect, useLayoutEffect, useState } from "react";
import { Link, useLocation, Navigate, Route, Routes } from "react-router-dom";

import PortfolioNav from "./components/PortfolioNav";
import ProjectsPage from "./components/ProjectsPage";
import {
  AchievementsSection,
  ContactSection,
  ExperienceSection,
  HomeSection,
  SkillsSection,
} from "./components/MainContent";

import { MotionConfig } from "framer-motion";
import Intro from "./components/Intro";

function App() {
  const { pathname, hash } = useLocation();
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("theme") !== "light";
    } catch {
      return true;
    }
  });
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* private browsing */
    }
  }, [dark]);
  useEffect(() => {
    const destination =
      (hash === "#about" || hash === "#main") &&
      document.getElementById(hash.slice(1));
    if (destination) {
      destination.focus();
      destination.scrollIntoView();
    } else window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target.matches(".titles")) {
          entry.target.classList.toggle("offscreen", !entry.isIntersecting);
          continue;
        }
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
    document
      .querySelectorAll("main h2, .skill-card, .quest, .achievement, .titles")
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);
  return (
    <MotionConfig reducedMotion="user">
      <Intro>
        <div className="arcade">
          <a className="skip-main" href="#main">
            Skip to content
          </a>
          <header className="bar">
            <Link to="/" className="brand">
              <img alt="" width="34" height="30" src="/favicon.svg" />
              Ken.dev
            </Link>
            <PortfolioNav />
            <ArcadeControls
              dark={dark}
              onSwitch={() => setDark((value) => !value)}
            />
          </header>
          <main key={pathname} id="main" tabIndex={-1}>
            <Routes>
              <Route path="/" element={<HomeSection />} />
              <Route path="/skills" element={<SkillsSection />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/prototypes" element={<ProjectsPage />} />
              <Route path="/certificates" element={<AchievementsSection />} />
              <Route path="/experience" element={<ExperienceSection />} />
              <Route path="/contact" element={<ContactSection />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <footer>
            Kent Andrey F. Aguhob <Link to="/contact">Contact me ↗</Link>
          </footer>
        </div>
      </Intro>
    </MotionConfig>
  );
}
export default App;
