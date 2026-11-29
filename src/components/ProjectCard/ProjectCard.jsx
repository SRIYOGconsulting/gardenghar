import "./ProjectCard.css";

export default function ProjectCard({ project, index = 0 }) {
    const fallback = `/images/blogImg/blog${(index % 6) + 1}.webp`;

    const handleError = (e) => {
        if (!e.currentTarget.src.endsWith(fallback)) {
            e.currentTarget.src = fallback;
        }
    };

    const image = project.img
        ? encodeURI(project.img)
        : `/images/projects/${project.slug}.webp`;

    return (
        <article className="project-card">
            <div className="project-img">
                <img
                    src={image}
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
