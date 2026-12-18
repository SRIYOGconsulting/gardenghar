import PageHeader from "../../components/PageHeader/PageHeader";
import Image from "next/image";
import { about } from "../../data/about";

export default function About() {
    return (
        <>
            <PageHeader
                title="About Us"
                crumb="About"
                image="/images/headers/about.webp"
                subtitle="Best Gardening Services in Dubai, Dubai, United Arab Emirates"
            />

            <section className="section container narrow-text">
                {about.intro.map((p, i) => (
                    <p key={i}>{p}</p>
                ))}
            </section>

            <section className="section alt">
                <div className="container grid3">
                    <div className="card">
                        <div className="icon-circle">
                            <Image
                                src="/svg/AboutPage-svg/dart.svg"
                                alt="A dart logo that represents mission of the company."
                                width={48}
                                height={48}
                            />
                        </div>
                        <h3>Mission</h3>
                        <p>{about.mission}</p>
                    </div>
                    <div className="card">
                        <div className="icon-circle">
                            <Image
                                src="/svg/AboutPage-svg/goal.svg"
                                alt="A goal logo that represents Motive of the company"
                                width={48}
                                height={48}
                            />
                        </div>
                        <h3>Motive</h3>
                        <p>{about.motive}</p>
                    </div>
                    <div className="card">
                        <div className="icon-circle">
                            <Image
                                src="/svg/AboutPage-svg/eye.svg"
                                alt="An eye logo that represnts vision of the company"
                                width={48}
                                height={48}
                            />
                        </div>
                        <h3>Vision</h3>
                        <p>{about.vision}</p>
                    </div>
                </div>
            </section>
        </>
    );
}
