export interface Faq {
    q: string;
    a: string;
}

export interface Service {
    slug: string;
    title: string;
    category: string;
    short: string;
    body: string[];
    faqs: Faq[];
}