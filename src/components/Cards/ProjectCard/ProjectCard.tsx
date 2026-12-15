import type { Project } from "../../../types/projectsInterface";
import "./ProjectCard.css";

export default function ProjectCard({ project }: { project: Project }) {
    const fallback = "/images/projects/resort.webp";

    const handleError = (e) => {
        if (!e.currentTarget.src.endsWith(fallback)) {
            e.currentTarget.src = fallback;
        }
    };

    return (
        <article className="project-card">
            <div className="project-img">
                <img
                    src={project.img}
                    alt={project.title}
                    loading="lazy"
                    onError={handleError}
                />
            </div>
            <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.text}</p>
            </div>
        </article>
    );
}
