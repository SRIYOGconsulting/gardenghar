import { Link } from "react-router-dom";
import Hero from "../../components/Hero/Hero.jsx";
import { features, projects, posts, testimonials } from "../../data/content";
import { services } from "../../data/services";
import ProjectCard from "../../components/Cards/ProjectCard/ProjectCard.js";
import ServiceCard from "../../components/Cards/ServiceCard/ServiceCard.js";
import BlogCard from "../../components/Cards/BlogCard/BlogCard.js";
import { DEFAULT_PROFILE_PIC, getProfilePic } from "../../data/profilePics";

export default function Home() {
    return (
        <>
            <Hero />

            <section className="section container">
                <h2>Why Choose Us?</h2>
                <div className="grid4 home-feature-grid">
                    {features.map((f) => (
                        <div className="card" key={f.title}>
                            <div className="icon-circle">
                                <img src={f.image} alt={f.bgtext} />
                            </div>
                            <h3>{f.title}</h3>
                            <p>{f.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="section alt">
                <div className="container">
                    <div className="row">
                        <h2>Our Projects</h2>
                        <Link to="/projects">View All</Link>
                    </div>
                    <div className="project-grid">
                        {projects.map((p) => (
                            <ProjectCard key={p.slug} project={p} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="section container">
                <div className="row">
                    <h2>Our Services</h2>
                    <Link to="/services">View All</Link>
                </div>
                <div className="grid3">
                    {services.slice(0, 6).map((s, i) => (
                        <ServiceCard
                            key={s.slug}
                            service={s}
                            index={services.indexOf(s)}
                            showText
                        />
                    ))}
                </div>
            </section>

            <section className="section alt">
                <div className="container">
                    <div className="row">
                        <h2>Latest Updates</h2>
                        <Link to="/blog">View All</Link>
                    </div>
                    <div className="blog-grid3">
                        {posts.map((p, i) => (
                            <BlogCard key={p.slug} post={p} index={i + 3} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="section container">
                <h2>Testimonials</h2>
                <div className="grid3">
                    {testimonials.map((t) => (
                        <blockquote
                            className="card testimonial-card"
                            key={t.name}
                        >
                            <img
                                className="profile-pic"
                                src={getProfilePic(t.name)}
                                alt={`${t.name} profile`}
                                onError={(event) => {
                                    event.currentTarget.onerror = null;
                                    event.currentTarget.src =
                                        DEFAULT_PROFILE_PIC;
                                }}
                            />
                            <p>“{t.text}”</p>
                            <strong>{t.name}</strong>
                            <small>{t.place}</small>
                        </blockquote>
                    ))}
                </div>
            </section>
        </>
    );
}
