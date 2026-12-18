"use client";

import type { Project } from "../../../types/projectsInterface";
import type { SyntheticEvent } from "react";
import "./ProjectCard.css";
import Image from "next/image";

export default function ProjectCard({ project }: { project: Project }) {
    const fallback = "/images/projects/resort.webp";

    const handleError = (e: SyntheticEvent<HTMLImageElement>) => {
        if (!e.currentTarget.src.endsWith(fallback)) {
            e.currentTarget.src = fallback;
        }
    };

    return (
        <article className="project-card">
            <div className="project-img">
                <Image
                    src={project.img}
                    alt={project.title}
                    width={1200}
                    height={800}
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
