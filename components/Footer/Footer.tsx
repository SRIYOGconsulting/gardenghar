import Link from "next/link";
import "./Footer.css";
import Image from "next/image";

export default function Footer() {
    return (
        <div className="footer-wrap">
            <section className="cta">
                <div className="container cta-inner">
                    <div>
                        <h2>Join as a Gardener and start earning.</h2>
                        <p>
                            Connect with customers and grow your professional
                            opportunities.
                        </p>
                    </div>
                    <Link href="/contact" className="btn outline">
                        We are Hiring
                    </Link>
                </div>
            </section>

            <footer className="footer">
                <div className="container grid4">
                    <div>
                        <div className="footer-brand">
                            <Image
                                src="/favicon/favicon-64x64.png"
                                alt=""
                                className="logo-icon"
                                width={64}
                                height={64}
                            />
                            <h3>Gulf Gardening</h3>
                        </div>
                        <p>
                            Professional gardening services. Plants, people and
                            nature together.
                        </p>
                    </div>
                    <div>
                        <h4>Quick Links</h4>
                        <Link href="/blog">Blog</Link>
                        <Link href="/projects">Projects</Link>
                        <Link href="/book">Book a Service</Link>
                    </div>
                    <div>
                        <h4>Explore</h4>
                        <Link href="/about">About</Link>
                        <Link href="/learn">Learn</Link>
                        <Link href="/gallery">Gallery</Link>
                    </div>
                    <div>
                        <h4>Contact</h4>
                        <p>
                            907, Gold Crest Executive - Cluster C - Al Thanyah
                            Fifth - Jumeirah Lakes Towers - Dubai - United Arab
                            Emirates
                        </p>
                        <p>dubai@gulfgardening.com</p>
                        <Link href="/contact" className="btn outline">
                            Contact Us
                        </Link>
                    </div>
                </div>
                <p className="copy">
                    © {new Date().getFullYear()} Gulf Gardening. All Rights
                    Reserved.
                </p>
            </footer>
        </div>
    );
}
