"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import "./PopUp.css";
import FloatingButtons from "../FloatingButtons/FloatingButtons";

const monthNames = [
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "july",
    "august",
    "september",
    "october",
    "november",
    "december",
];

const getTodayKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

const PopUp = () => {
    const [seen] = useState(() => {
        try {
            return localStorage.getItem("PopUpSeenDate") === getTodayKey();
        } catch {
            return false;
        }
    });
    const [showPopUp, setShowPopUp] = useState(!seen);
    const [imageSrc, setImageSrc] = useState<string | null>(null);

    const handleClose = () => {
        document.body.style.overflow = "auto";
        setShowPopUp(false);
        sessionStorage.setItem("PopUpClosedAt", Date.now().toString());
        window.dispatchEvent(new Event("PopUp-closed"));
    };

    useEffect(() => {
        if (!seen) {
            try {
                localStorage.setItem("PopUpSeenDate", getTodayKey());
            } catch {}
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [seen]);

    const today = new Date();
    const dailySrc = `/roadblock/${monthNames[today.getMonth()]}/${today.getDate()}.jpg`;
    const fallbackSrc = "/roadblock/default/default.jpg";

    useEffect(() => {
        const img = new window.Image();
        img.src = dailySrc;
        img.onload = () => setImageSrc(dailySrc);
        img.onerror = () => setImageSrc(fallbackSrc);
    }, [dailySrc]);

    if (!imageSrc || !showPopUp) return null;

    return (
        <div className="PopUp-overlay">
            <div className="PopUp-box">
                <button
                    className="PopUp-close"
                    onClick={handleClose}
                    aria-label="Close popup"
                >
                    X
                </button>

                <Image
                    src={imageSrc}
                    alt="Advertisement"
                    className="PopUp-img"
                    width={1200}
                    height={1200}
                />
            </div>

            <FloatingButtons />
        </div>
    );
};

export default PopUp;
