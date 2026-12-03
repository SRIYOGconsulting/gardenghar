import { Link } from "react-router-dom";
import "./ServiceCard.css";

export default function ServiceCard({ service, index = 0, showText = false }) {
    const fallback = `/images/blogImg/blog${(index % 6) + 1}.webp`;

    const handleError = (e) => {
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
                to={`/services/${service.slug}`}
            >
                Learn More
            </Link>
        </div>
    );
}
