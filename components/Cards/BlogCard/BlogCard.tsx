"use client";

import Link from "next/link";
import Image from "next/image";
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
                <Image
                    src={`/images/blogImg/blog${(index % 6) + 1}.webp`}
                    alt={post.title}
                    width={1200}
                    height={800}
                    loading="lazy"
                />
            </Link>

            <div className="blog-body">
                <div className="blog-meta">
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
                </div>

                <h3>
                    <Link href={to}>{post.title}</Link>
                </h3>
                <span className="blog-date">{post.date}</span>
                <p>{post.excerpt}</p>

                <Link href={to} className="read-more">
                    Read More{" "}
                    <Image
                        src="/svg/BlogPage-svg/right-arrow.svg"
                        alt="a right arrow icon"
                        className="svg-img"
                        width={16}
                        height={16}
                    />
                </Link>
                <span className="blog-reading-time">
                    <Image
                        src="/svg/BlogPage-svg/clock.svg"
                        alt=""
                        className="svg-img"
                        width={16}
                        height={16}
                    />
                    {post.read}
                </span>
            </div>
        </article>
    );
}
