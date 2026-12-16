export type PostGroup = "popular" | "featured" | "recent";

export interface Post {
    slug: string;
    group: PostGroup;
    author: string;
    date: string;
    read: string;
    title: string;
    excerpt: string;
    body?: string[];
}

export type HomePost = Omit<Post, "body">; 