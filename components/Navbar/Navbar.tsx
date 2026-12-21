"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import "./Navbar.css";
import Image from "next/image";

const links = [
    ["/", "Home"],
    ["/about", "About"],
    ["/services", "Services"],
    ["/projects", "Projects"],
    ["/blog", "Blog"],
    ["/contact", "Contact"],
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";

        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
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
                    <Link href="/" className="logo">
                        <Image
                            src="/favicon/favicon-64x64.png"
                            alt=""
                            className="logo-icon"
                            width={64}
                            height={64}
                        />
                        Gulf Gardening
                    </Link>

                    <div className="nav-actions">
                        <div className="phone-btn">
                            <a href="https://wa.me/9779802220030">
                                <Image
                                    src="/svg/Layout-svg/phone1.svg"
                                    alt="A phone icon"
                                    width={24}
                                    height={24}
                                />
                            </a>
                        </div>
                        <button
                            className="menu-btn"
                            onClick={() => setOpen(true)}
                            aria-label="Menu"
                        >
                            <Image
                                src="/svg/Layout-svg/hamburger.svg"
                                alt="A menu button"
                                width={24}
                                height={24}
                            />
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
                            <Link href="/" className="logo">
                                <Image
                                    src="/favicon/favicon-64x64.png"
                                    alt=""
                                    className="logo-icon"
                                    width={64}
                                    height={64}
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
                            <NavLink key={to} href={to}>
                                {label}
                            </NavLink>
                        ))}
                        <Link href="/book" className="btn">
                            Book a Service
                        </Link>
                    </nav>
                </div>
            </header>
        </>
    );
}
