import GameMenu from "./GameMenu";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/portfolio";
export default function ProjectsPage() {
  return (
    <section className="game-section">
      <h2>Levels</h2>
      <GameMenu items={projects} kind="Level">
        {(project, i) => (
          <ProjectCard project={project} level={i + 1} detailed />
        )}
      </GameMenu>
    </section>
  );
}
