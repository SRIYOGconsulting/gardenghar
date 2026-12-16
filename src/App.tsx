import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/HomePage/Home";
import About from "./pages/AboutPage/About";
import Services from "./pages/ServicesPage/Services";
import ServiceDetail from "./pages/ServiceDetailsPage/ServiceDetails";
import Projects from "./pages/ProjectsPage/Projects";
import Gallery from "./pages/GalleryPage/Gallery";
import Learn from "./pages/LearnPage/Learn";
import Blog from "./pages/BlogPage/Blog";
import Contact from "./pages/ContactPage/Contact";
import Book from "./pages/BookPage/Book";
import NotFound from "./pages/NotFoundPage/NotFound";
import BlogPost from "./pages/BlogPostPage/BlogPost";

export default function App() {
    return (
        <>
            <Routes>
                <Route element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="about" element={<About />} />
                    <Route path="services" element={<Services />} />
                    <Route path="services/:slug" element={<ServiceDetail />} />
                    <Route path="projects" element={<Projects />} />
                    <Route path="gallery" element={<Gallery />} />
                    <Route path="learn" element={<Learn />} />
                    <Route path="blog" element={<Blog />} />
                    <Route path="blog/:slug" element={<BlogPost />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="book" element={<Book />} />
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </>
    );
}
