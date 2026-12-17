"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { slides } from "../../data/content";
import "./Hero.css";

export default function Hero() {
    const [i, setI] = useState(0);
    useEffect(() => {
        const id = setInterval(
            () => setI((n) => (n + 1) % slides.length),
            5000,
        );
        return () => clearInterval(id);
    }, []);
    const s = slides[i];
    const heroStyle = {
        backgroundImage: `linear-gradient(rgba(20,48,26,0.6), rgba(20,48,26,0.6)), url(${s.image})`,
    };
    return (
        <section className="hero" style={heroStyle}>
            <div className="container">
                <div className="hero-copy">
                    {slides.map((slide, n) => (
                        <div
                            key={n}
                            className={n === i ? "hero-slide on" : "hero-slide"}
                            aria-hidden={n !== i}
                        >
                            <h1>{slide.title}</h1>
                            <h2>{slide.text}</h2>
                        </div>
                    ))}
                </div>
                <div className="link-buttons">
                    <Link href="/about" className="btn ghost">
                        About Us
                    </Link>
                    <Link href="/book" className="btn">
                        Book a Service
                    </Link>
                </div>
                <div className="dots">
                    {slides.map((_, n) => (
                        <button
                            key={n}
                            className={n === i ? "dot on" : "dot"}
                            onClick={() => setI(n)}
                            aria-label={`Slide ${n + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
