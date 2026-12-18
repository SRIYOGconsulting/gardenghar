"use client";

import Link from "next/link";
import Image from "next/image";
import BlogCard from "../../components/Cards/BlogCard/BlogCard";
import { posts } from "../../data/blog";
import { DEFAULT_PROFILE_PIC, getProfilePic } from "../../data/profilePics";
import "./BlogPost.css";

export default function BlogPost({ slug }: { slug: string }) {
    const index = posts.findIndex((p) => p.slug === slug);

    const post = posts[index];
    const related = posts.filter((p) => p.slug !== slug).slice(0, 3);
    const image = `/images/blogImg/blog${(index % 6) + 1}.webp`;

    return (
        <>
            <section className="blog-hero">
                <div className="container">
                    <p className="blog-crumbs">
                        <Link href="/">Home</Link> › <Link href="/blog">Blog</Link>{" "}
                        › <span>Post</span>
                    </p>
                    <h1 className="post-title">{post.title}</h1>
                    <div className="blog-meta center">
                        <Image
                            className="profile-pic"
                            src={getProfilePic(post.author)}
                            alt={`${post.author} profile`}
                            width={40}
                            height={40}
                            onError={(event) => {
                                event.currentTarget.onerror = null;
                                event.currentTarget.src = DEFAULT_PROFILE_PIC;
                            }}
                        />
                        <span>{post.author}</span>
                        <span className="sep">•</span>
                        <span>{post.date}</span>
                        <span className="sep">•</span>
                        <span>
                            <Image
                                src="/svg/BlogPage-svg/clock.svg"
                                alt="a clock icon"
                                className="svg-img"
                                width={16}
                                height={16}
                            />{" "}
                            {post.read}
                        </span>
                    </div>
                </div>
            </section>

            <article className="section container narrow-text">
                <Image
                    className="post-img"
                    src={image}
                    alt={post.title}
                    width={1200}
                    height={800}
                />
                {post.body.map((para, i) => (
                    <p key={i}>{para}</p>
                ))}
                <Link href="/blog" className="read-more">
                    ← Back to Blog
                </Link>
            </article>

            <section className="section alt">
                <div className="container">
                    <h2 className="blog-title">More Posts</h2>
                    <div className="blog-grid3">
                        {related.map((p, i) => (
                            <BlogCard key={p.slug} post={p} index={i} />
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
