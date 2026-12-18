import { notFound } from "next/navigation";
import BlogPost from "@/views/BlogPostPage/BlogPost"
import { posts } from "@/data/blog";

export default async function Page({ 
    params,
}: {
    params : Promise<{ slug: string}>;
}) {
    const { slug } = await params;
    if (!posts.some((post) => post.slug === slug)) {
        notFound();
    }

    return <BlogPost slug={slug} />;
}