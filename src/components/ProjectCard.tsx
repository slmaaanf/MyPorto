import { Link } from "react-router-dom";
import type { Project } from "../data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link className="mini-card" to={`/projects/${project.slug}`}>
      <img src={`/projects/${project.slug}.svg`} alt="" />
      <div>
        <h3>{project.title}</h3>
        <p><strong>{project.result}</strong> {project.resultLabel.toLowerCase()}</p>
        <p className="mini-stack">{project.stack.slice(0, 3).join(", ")}</p>
      </div>
    </Link>
  );
}
