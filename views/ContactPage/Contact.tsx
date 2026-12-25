"use client";

import { ChangeEvent, SyntheticEvent, useState } from "react";
import PageHeader from "../../components/PageHeader/PageHeader";
import "./Contact.css";
import ThankYou from "@/components/ThankYouMessage/ThankYou";


export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errors, setErrors] = useState<Record<string, string[]>>({});

    async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("loading");
        setErrors({});

        try {
            const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        if (res.ok) {
            setStatus("success");
            return;
        } 
            
            const data = await res.json();
            setErrors(data.errors ?? {});
            setStatus("error");
        } catch {
            setStatus("error");
        }
    }

    const update = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [e.target.name]: e.target.value });

    return (
        <>
            <PageHeader
                title="Contact Us"
                subtitle="Please Contact us if you need a gardening service in Dubai, United Arab Emirates"
                crumb="Contact"
                image="/images/headers/contact.webp"
            />
            <section className="section container narrow">
                {status === "success" &&
                    <>
                        <ThankYou />
                    </>
                }
                    <form onSubmit={handleSubmit} className="form">
                        <input
                            name="name"
                            placeholder="Your name"
                            value={form.name}
                            onChange={update}
                            required
                        />
                        {errors.name && <p className="error">Expected Name to have greater than or equal to 2 words.</p>}
                        <input
                            name="email"
                            type="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={update}
                            required
                        />
                        {errors.email && <p className="error">{errors.email[0]}</p>}
                        <textarea
                            name="message"
                            rows={5}
                            placeholder="Message"
                            value={form.message}
                            onChange={update}
                            required
                        />
                        {errors.message && <p className="error">Expected Message to be greater than or equal to 5 words.</p>}

                        <button className="btn" disabled={status === "loading"}>
                            {status === "loading" ? "Sending..." : "Send"}
                        </button>
                        {status === "error" && Object.keys(errors).length === 0 && (
                        <p className="error">Something went wrong. Please try again.</p>
                        )}
                    </form>
            </section>
            <section className="section alt">
                <div className="container">
                    <h2 style={{ textAlign: "center" }}>Our Location</h2>
                    <div className="map-wrap">
                        <iframe
                            title="Gulf Gardening location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d468584.5957018401!2d55.22748795!3d25.076022449999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e1!3m2!1sen!2snp!4v1796274211097!5m2!1sen!2snp"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            </section>
        </>
    );
}
