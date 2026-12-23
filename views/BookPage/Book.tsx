"use client";

import { useState } from "react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import PageHeader from "../../components/PageHeader/PageHeader";
import { services } from "../../data/services";
import "./Book.css";
import ServiceCard from "@/components/Cards/ServiceCard/ServiceCard";

export default function Book() {
    const [done, setDone] = useState(false);
    const [phone, setPhone] = useState<string | undefined>();

    const now = new Date();
    const minDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    return (
        <>
            <PageHeader
                title="Book a Service"
                subtitle="Book A gardening Service through Gulf Gardening."
                crumb="Projects"
                image="/images/headers/book.webp"
            />
            <section className="section container">
                {done ? (
                    <>
                        <div className="booking-confirmation" role="status">
                            <h2>Thank you for your request!</h2>
                            <p>
                                We will call you shortly to confirm your service and
                                preferred date.
                            </p>
                        </div>

                        <h2 className="booking-explore-title">Explore more</h2>
                        <div className="grid3">
                            {services.slice(0, 4).map((s) => (
                                <ServiceCard
                                    key={s.slug}
                                    service={s}
                                    index={services.indexOf(s)}
                                    showText
                                />
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="narrow">
                        <form
                            className="form"
                            onSubmit={(e) => {
                                e.preventDefault();
                                setDone(true);
                            }}
                        >
                            <input placeholder="Your name" required />
                            <PhoneInput
                                className="book-phone-input"
                                name="phone"
                                type="tel"
                                placeholder="Phone"
                                autoComplete="tel"
                                aria-label="Phone"
                                defaultCountry="AE"
                                value={phone}
                                onChange={setPhone}
                                required
                            />
                            <select required defaultValue="">
                                <option value="" disabled>
                                    Choose a service
                                </option>
                                {services.map((s) => (
                                    <option key={s.slug}>{s.title}</option>
                                ))}
                            </select>
                            <input type="date" min={minDate} required />
                            <textarea
                                rows={5}
                                placeholder="Inform us about your special requirements"
                            />
                            <button type="submit" className="btn book-btn">
                                Request booking
                            </button>
                        </form>
                    </div>
                )}
            </section>
        </>
    );
}
