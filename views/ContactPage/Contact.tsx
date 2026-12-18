"use client";

import { ChangeEvent, SyntheticEvent, useState } from "react";
import PageHeader from "../../components/PageHeader/PageHeader";
import "./Contact.css";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [sent, setSent] = useState(false);

    const update = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [e.target.name]: e.target.value });

    const submit = (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(form);
        setSent(true);
    };

    return (
        <>
            <PageHeader
                title="Contact Us"
                subtitle="Please Contact us if you need a gardening service in Dubai, United Arab Emirates"
                crumb="Contact"
                image="/images/headers/contact.webp"
            />
            <section className="section container narrow">
                {sent ? (
                    <p>Thanks, {form.name}! We will reply soon.</p>
                ) : (
                    <form onSubmit={submit} className="form">
                        <input
                            name="name"
                            placeholder="Your name"
                            value={form.name}
                            onChange={update}
                            required
                        />
                        <input
                            name="email"
                            type="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={update}
                            required
                        />
                        <textarea
                            name="message"
                            rows={5}
                            placeholder="Message"
                            value={form.message}
                            onChange={update}
                            required
                        />
                        <button className="btn">Send</button>
                    </form>
                )}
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
