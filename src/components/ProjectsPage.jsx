import ProjectCard from "./ProjectCard";
import { projects } from "../data/portfolio";
export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <h2>Levels</h2>
      {projects.map((project, i) => (
        <ProjectCard key={project.title} project={project} level={i + 1} />
      ))}
    </div>
  );
}
