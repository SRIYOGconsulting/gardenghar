"use client";

import Link from "next/link";
import { DEFAULT_PROFILE_PIC, getProfilePic } from "../../../data/profilePics";
import type { PostPreview } from "../../../types/blogInterface";
import "./BlogCard.css";

interface BlogpostProps {
    post: PostPreview;
    variant?: string;
    index: number;
}

export default function BlogCard({ post, variant = "recent", index = 0 }: BlogpostProps) {
    const to = `/blog/${post.slug}`;

    return (
        <article className={`blog-card ${variant}`}>
            <Link href={to} className="blog-img-link">
                <img
                    src={`/images/blogImg/blog${(index % 6) + 1}.webp`}
                    alt={post.title}
                    loading="lazy"
                />
            </Link>

            <div className="blog-body">
                <div className="blog-meta">
                    <img
                        className="profile-pic"
                        src={getProfilePic(post.author)}
                        alt={`${post.author} profile`}
                        onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src = DEFAULT_PROFILE_PIC;
                        }}
                    />
                    <span>{post.author}</span>
                </div>

                <h3>
                    <Link href={to}>{post.title}</Link>
                </h3>
                <span className="blog-date">{post.date}</span>
                <p>{post.excerpt}</p>

                <Link href={to} className="read-more">
                    Read More{" "}
                    <img
                        src="/svg/BlogPage-svg/right-arrow.svg"
                        alt="a right arrow icon"
                        className="svg-img"
                    />
                </Link>
                <span className="blog-reading-time">
                    <img
                        src="/svg/BlogPage-svg/clock.svg"
                        alt=""
                        className="svg-img"
                    />
                    {post.read}
                </span>
            </div>
        </article>
    );
}
