export type PostGroup = "popular" | "featured" | "recent";

export interface BlogInterface {
    slug: string;
    group: PostGroup;
    author: string;
    date: string;
    read: string;
    title: string;
    excerpt: string;
    body: string[];
}

export type HomeBlogInterface = Omit<BlogInterface, "body">; 