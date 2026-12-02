import { useState } from "react";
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
    return (
        <>
            <div className="topbar">
                <div className="container topbar-inner">
                    <span>
                        Helpline Number:{" "}
                        <a href="tel:  +9779852024365">+977-9852024365</a>
                    </span>
                    <div className="socials">
                        <a href="https://facebook.com" aria-label="Facebook">
                            f
                        </a>
                        <a
                            href="https://www.linkedin.com"
                            aria-label="LinkedIn"
                            target="_blank"
                            rel="noreferrer"
                        >
                            in
                        </a>
                        <a href="https://Pinterest.com" aria-label="Pinterest">
                            p
                        </a>
                    </div>
                </div>
            </div>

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
                                    src="/svg/Layout-svg/phone.svg"
                                    alt="A phone icon"
                                />
                            </a>
                        </div>
                        <button
                            className="menu-btn"
                            onClick={() => setOpen(!open)}
                            aria-label="Menu"
                        >
                            <img src="/svg/Layout-svg/hamburger.svg" />
                        </button>
                    </div>

                    <nav
                        className={open ? "links open" : "links"}
                        onClick={() => setOpen(false)}
                    >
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
