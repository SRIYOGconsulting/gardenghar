import { Link } from "react-router-dom";
import { ReactNode, CSSProperties } from "react";
import "./PageHeader.css";

interface PageHeaderProps {
    title: string;
    subtitle: string;
    crumb: string;
    image?: string;
    imageMobile?: string;
    children?: ReactNode;
}

export default function PageHeader({
    title,
    subtitle,
    crumb,
    image = "/images/home/projects.webp",
    imageMobile,
    children,
}: PageHeaderProps ) {
    const style = {
        "--bg-desktop": `url(${image})`,
        "--bg-mobile": `url(${imageMobile || image})`,
    } as CSSProperties;

    return (
        <section className="page-header" style={style}>
            <div className="container">
                {crumb && (
                    <p className="crumbs">
                        <Link to="/">Home</Link>&#8594;<span>{crumb}</span>
                    </p>
                )}
                <h1>{title}</h1>
                {subtitle && <p className="sub">{subtitle}</p>}
                {children}
            </div>
        </section>
    );
}
