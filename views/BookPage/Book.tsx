"use client";

import { useState, ChangeEvent, SyntheticEvent } from "react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import PageHeader from "../../components/PageHeader/PageHeader";
import { services } from "../../data/services";
import "./Book.css";
import ThankYou from "../../components/ThankYouMessage/ThankYou";

export default function Book() {
    const [form, setForm ] = useState({ 
        name: "", 
        phone: "",
        service: "",
        date: "",
        notes: "",
    });
    const [status, setStatus] = useState<"success" | "error" | "idle" | "loading">("idle");
    const [errors, setErrors] = useState<Record<string, string[]>>({});

    async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("loading");
        setErrors({});

         try{
            const res = await fetch("/api/bookings",{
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

    const update = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setForm({
            ...form, [e.target.name] : e.target.value
        });
    }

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
                {status === "success" &&
                    <>
                        <ThankYou />
                    </>
                }
                
                <div className="narrow">
                    <form
                        className="form"
                        onSubmit={handleSubmit}
                    >
                        <input 
                            placeholder="Your name"
                            name="name"
                            value={form.name}
                            onChange={update}
                            required 
                        />
                        {errors.name && <p className="error">Expected Name to have greater than or equal to 2 words.</p>}

                        <PhoneInput
                            className="book-phone-input"
                            name="phone"
                            type="tel"
                            placeholder="Phone"
                            autoComplete="tel"
                            aria-label="Phone"
                            defaultCountry="AE"
                            value={form.phone || undefined}
                            onChange={
                                (value) => setForm((f) => ({ ...f, phone: value ?? ""})
                            )}
                            required
                        />
                        {errors.phone && <p className="error">{errors.phone[0]}</p>}

                        <select 
                            name="service"   
                            value={form.service}
                            onChange={update}
                            required
                        >
                            <option value="" disabled>
                                Choose a service
                            </option>

                            {services.map((s) => (
                                <option 
                                    key={s.slug}
                                    value={s.title}
                                >
                                    {s.title}
                                </option>
                            ))}
                        </select>

                        <input 
                            type="date" 
                            min={minDate}
                            name="date"
                            value={form.date}
                            onChange={update}
                            required 
                        />
                        {errors.date && <p className="error">{errors.date[0]}</p>}

                        <textarea
                            rows={5}
                            placeholder="Inform us about your special requirements"
                            name="notes"
                            value={form.notes}
                            onChange={update}
                        />
                        {errors.notes && <p className="error">{errors.notes[0]}</p>}

                        <button type="submit" className="btn book-btn">
                            Request booking
                        </button>
                    </form>
                </div>
            </section>
        </>
    );
}
