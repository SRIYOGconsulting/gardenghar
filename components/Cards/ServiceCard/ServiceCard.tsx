"use client";

import Link from "next/link";
import type { Service } from "../../../types/servicesInterface";
import "./ServiceCard.css";
import { SyntheticEvent } from "react";

interface ServiceCardProps {
    service: Service;
    index: number;
    showText: boolean;
}

export default function ServiceCard({ service, index = 0, showText = false }: ServiceCardProps) {
    const fallback = `/images/blogImg/blog${(index % 6) + 1}.webp`;

    const handleError = (e: SyntheticEvent<HTMLImageElement>) => {
        if (!e.currentTarget.src.endsWith(fallback)) {
            e.currentTarget.src = fallback;
        }
    };

    return (
        <div className="card service-card">
            <img
                className="img"
                src={`/images/services/${service.slug}.webp`}
                alt={service.title}
                loading="lazy"
                onError={handleError}
            />
            <h3>{service.title}</h3>
            {showText && <p>{service.short}</p>}

            <Link
                className="btn cta-services-learn"
                href={`/services/${service.slug}`}
            >
                Learn More
            </Link>
        </div>
    );
}
