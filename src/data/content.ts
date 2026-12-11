import { HomeBlogInterface } from "../types/blogInterface"
import { slide, feature, HomeProject, testimonial } from "../types/contentInterface";

export const slides: slide[] = [
    {
        title: "Gardening services in Dubai, United Arab Emirates",
        text: "One-time cleanups to regular maintenance, tailored to keep your garden fresh and vibrant.",
        image: "/images/home/hero1.webp",
    },
    {
        title: "Services for Hotels and Resorts",
        text: "Plant care, landscaping and seasonal upkeep that enhance the guest experience.",
        image: "/images/home/hero2.webp",
    },
    {
        title: "Best Gardening services in Dubai",
        text: "We design, plant and maintain your garden so you can enjoy it every day.",
        image: "/images/home/hero3.webp",
    },
];

export const features: feature[] = [
    {
        title: "Trusted Gardeners",
        text: "All gardeners are verified and experienced.",
        image: "/svg/HomePage-svg/guard.svg",
        bgtext: "A Guard logo that represents security",
    },
    {
        title: "Expert Professionals",
        text: "Garden landscaping and design services.",
        image: "/svg/HomePage-svg/professional.svg",
        bgtext: "A people logo that represents workers",
    },
    {
        title: "Hire a Gardener",
        text: "Hire a gardener for your home.",
        image: "/svg/HomePage-svg/gardener.svg",
        bgtext: "A persons logo that represents gardener",
    },
    {
        title: "Landscaping",
        text: "Landscaping and park planning.",
        image: "/svg/HomePage-svg/landscaping.svg",
        bgtext: "A shovel logo that represents services",
    },
];

export const projects: HomeProject[] = [
    {
        slug: "al-barari",
        title: "Al Barari",
        text: "Developed a private residential community with botanical landscaping.",
        img: "/images/projects/properties/Private residential community.webp",
    },
    {
        slug: "emirates-hills",
        title: "Emirates Hills",
        text: "Designed a private villa community with large gardens.",
        img: "/images/projects/properties/Private villa community with large gardens.webp",
    },
    {
        slug: "madinat-jumeirah",
        title: "Madinat Jumeirah",
        text: "Maintained a resort with landscaped grounds and waterways.",
        img: "/images/projects/properties/Resort with landscaped grounds and waterways.webp",
    },
];

export const posts: HomeBlogInterface[] = [
   {
        slug: "why-every-home-deserves-a-garden",
        group: "popular",
        author: "Ian dooley",
        date: "29/07/2025",
        read: "5 min",
        title: "Why Every Home Deserves a Garden",
        excerpt:
            "A garden adds colour, fresh air and calm to any home, no matter how small the space is …",
    },
    {
        slug: "flowers-that-bring-colour-to-any-space",
        group: "featured",
        author: "Jakie Neckos",
        date: "29/07/2025",
        read: "5 min",
        title: "Flowers That Bring Colour to Any Space",
        excerpt:
            "From roses to marigolds, the right flowers can lift the mood of any garden, terrace or entrance …",
    },
    {
        slug: "why-green-spaces-matter",
        group: "featured",
        author: "Vince Fleming",
        date: "29/07/2025",
        read: "5 min",
        title: "Why Green Spaces Matter for Every Community",
        excerpt:
            "Parks and gardens clean the air, calm the mind and bring neighbours together …",
    },
];

export const testimonials: testimonial[] = [
    {
        name: "Mohmmed Hashimy",
        place: "Al Barari",
        text: "They manage our garden, and I am very satisfied with their work. They cleaned everything, planted new flowers, and even gave tips on how to take care of plants.",
    },
    {
        name: "Ali Maktoum",
        place: "Emirates Hills",
        text: "We renovated our garden with Gulf Gardening. The team was friendly and understood exactly what we wanted. Now it feels like a resort. Highly recommended!",
    },
    {
        name: "Sara Al Hashimy",
        place: "Madinat Jumeriah",
        text: "Our lawn was in good condition. Gulf Gardening handled turfing and care. Within weeks, everything turned green and fresh again.",
    },
];
