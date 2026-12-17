import { notFound } from "next/navigation";
import ServiceDetail from "@/views/ServiceDetailsPage/ServiceDetails";
import { services } from "@/data/services";

export default async function Page({
    params
}: {
    params : Promise<{ slug: string }>;
}){
    const { slug } = await params;
    const service = services.find((service) => service.slug === slug);
    if (!service) {
        notFound();
    }

    return <ServiceDetail service={service} />;
}