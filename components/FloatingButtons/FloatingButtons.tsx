import Image from "next/image";
import "./FloatingButtons.css";

export default function FloatingButtons() {
    return (
        <div className="floating">
            <a
                href="tel:+9779802220030"
                className="fab call"
                aria-label="Call us"
            >
                <Image
                    src="/svg/Layout-svg/phone2.svg"
                    alt="a phone icon"
                    className="svg-img"
                    width={37}
                    height={37}
                />
            </a>
            <a
                href="https://wa.me/9779802220030"
                className="fab whatsapp"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
            >
                <Image
                    src="/svg/Layout-svg/whatsapp.svg"
                    alt="a whatsapp icon"
                    className="svg-img"
                    width={37}
                    height={37}
                />
            </a>
        </div>
    );
}
