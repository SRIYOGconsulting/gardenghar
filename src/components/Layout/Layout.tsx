import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import FloatingButtons from "../FloatingButtons/FloatingButtons";
import PopUp from "../PopUp/PopUp";

export default function Layout() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <>
            <PopUp />
            <Navbar />
            <main>
                <Outlet />
            </main>
            <Footer />
            <FloatingButtons />
        </>
    );
}
