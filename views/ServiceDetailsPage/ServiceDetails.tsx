import Link from "next/link";
import PageHeader from "../../components/PageHeader/PageHeader";
import type { Service } from "../../types/servicesInterface";
import "./ServiceDetails.css";

export default function ServiceDetail({ service }: { service: Service }) {
    return (
        <>
            <PageHeader title={service.title} subtitle={service.short} crumb="Details"/>

            <section className="section container narrow-text">
                {service.body.map((p, i) => (
                    <p key={i}>{p}</p>
                ))}
                <Link href="/book" className="btn">
                    Book this service
                </Link>{" "}
                <Link href="/services">← All services</Link>
            </section>

            {service.faqs.length > 0 && (
                <section className="section alt">
                    <div className="container narrow-text">
                        <h2>Frequently Asked Questions</h2>
                        {service.faqs.map((f, i) => (
                            <details className="faq" key={i}>
                                <summary>{f.q}</summary>
                                <p>{f.a}</p>
                            </details>
                        ))}
                    </div>
                </section>
            )}
        </>
    );
}
