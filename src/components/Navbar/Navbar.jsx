import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

const links = [
    ["/", "Home"],
    ["/about", "About"],
    ["/services", "Services"],
    ["/projects", "Projects"],
    ["/gallery", "Gallery"],
    ["/learn", "Learn"],
    ["/blog", "Blog"],
    ["/contact", "Contact"],
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";

        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [open]);

    return (
        <>
            <header className="nav">
                <div className="container nav-inner">
                    <Link to="/" className="logo">
                        <img
                            src="/favicon/favicon-64x64.png"
                            alt=""
                            className="logo-icon"
                        />
                        Gulf Gardening
                    </Link>

                    <div className="nav-actions">
                        <div className="phone-btn">
                            <a href="https://wa.me/9779802220030">
                                <img
                                    src="/svg/Layout-svg/phone2.svg"
                                    alt="A phone icon"
                                />
                            </a>
                        </div>
                        <button
                            className="menu-btn"
                            onClick={() => setOpen(true)}
                            aria-label="Menu"
                        >
                            <img src="/svg/Layout-svg/hamburger.svg" />
                        </button>
                    </div>

                    <div
                        className={open ? "overlay show" : "overlay"}
                        onClick={() => setOpen(false)}
                    />

                    <nav
                        className={open ? "links open" : "links"}
                        onClick={() => setOpen(false)}
                    >
                        <div className="links-top">
                            <Link to="/" className="logo">
                                <img
                                    src="/favicon/favicon-64x64.png"
                                    alt=""
                                    className="logo-icon"
                                />
                                Gulf Gardening
                            </Link>
                            <button
                                className="close-btn"
                                aria-label="Close menu"
                                onClick={() => setOpen(false)}
                            >
                                ✕
                            </button>
                        </div>

                        {links.map(([to, label]) => (
                            <NavLink key={to} to={to} end={to === "/"}>
                                {label}
                            </NavLink>
                        ))}
                        <Link to="/book" className="btn">
                            Book a Service
                        </Link>
                    </nav>
                </div>
            </header>
        </>
    );
}
