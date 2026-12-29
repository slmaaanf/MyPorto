import { Link } from "react-router-dom";
import type { Project } from "../data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      className="project-card"
      to={`/projects/${project.slug}`}
      aria-label={`View case study: ${project.title}`}
    >
      <img
        className="project-image"
        src={`/projects/${project.slug}.svg`}
        alt=""
        loading="lazy"
      />

      <div className="project-content">
        <div>
          <p className="eyebrow">{project.category}</p>

          <h3>{project.title}</h3>

          <p className="muted project-description">
            {project.description}
          </p>
        </div>

        <div className="project-bottom">
          <div className="project-result">
            <strong>{project.result}</strong>
            <span>{project.resultLabel}</span>
          </div>

          <div className="tags">
            {project.stack.slice(0, 3).map((item) => (
              <span key={item}>{item}</span>
            ))}

            {project.stack.length > 3 && (
              <span>+{project.stack.length - 3}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}