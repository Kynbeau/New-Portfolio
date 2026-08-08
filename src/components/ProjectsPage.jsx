import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import { prototypeProjects, repoProjects } from "../data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const sectionTitle = "text-lg font-bold uppercase tracking-wide text-slate-900 dark:text-white";
const rule = "mt-2 h-px max-w-xs bg-gradient-to-r from-blue-600 via-sky-400 to-transparent opacity-80";
const body = "leading-relaxed text-slate-600 dark:text-slate-300";

function tabNavClass(isActive) {
  return `rounded-xl px-3 py-2 text-sm font-medium transition ${
    isActive
      ? "gradient-accent text-white shadow shadow-blue-500/25"
      : "border border-slate-200/90 bg-white/60 text-slate-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
  }`;
}

function ProjectsPage({ mode }) {
  const isRepos = mode === "repos";

  return (
    <motion.div initial="hidden" animate="show" variants={fadeUp} className="space-y-6">
      <div>
        <h2 className={sectionTitle}>Projects</h2>
        <div className={rule} />
        <p className={`mt-3 max-w-2xl text-sm ${body}`}>
          Real systems I built end-to-end—CHODAMS spans web and mobile, and ProjectPulse covers team task workflows.
          Repositories are on GitHub; design prototypes are Figma concepts.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-slate-200/80 pb-4 dark:border-white/10">
        <NavLink to="/projects" end className={({ isActive }) => tabNavClass(isActive)}>
          Repositories
        </NavLink>
        <NavLink to="/projects/prototypes" className={({ isActive }) => tabNavClass(isActive)}>
          Design prototypes
        </NavLink>
      </div>

      {isRepos ? (
        <section className="space-y-4">
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {repoProjects.map(({ id, ...p }) => (
              <ProjectCard key={id} {...p} />
            ))}
          </div>
        </section>
      ) : (
        <section className="space-y-4">
          <p className={`text-sm ${body}`}>
            Figma-based concepts. Prototype links can be added in{" "}
            <code className="rounded bg-slate-100 px-1 text-xs dark:bg-slate-800">src/data/portfolio.js</code> when you
            publish demos.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {prototypeProjects.map(({ id, ...p }) => (
              <ProjectCard key={id} {...p} />
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
}

export default ProjectsPage;
