import PageHeader from "../../components/PageHeader/PageHeader.jsx";
import ProjectCard from "../../components/Cards/ProjectCard/ProjectCard.js";
import { projects } from "../../data/projects";
import "./Projects.css";

export default function Projects() {
    return (
        <>
            <PageHeader
                title="Garden Development Projects"
                subtitle="Showcasing our finest gardening and landscaping works — from home gardens to corporate spaces, each project is a step towards greener living."
                crumb="Projects"
                image="/images/headers/projects1.webp"
            />

            <section className="section container">
                <div className="project-grid">
                    {projects.map((p, i) => (
                        <ProjectCard key={p.slug} project={p} index={i} />
                    ))}
                </div>
            </section>
        </>
    );
}
