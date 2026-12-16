"use client";

import Link from "next/link";
import SmartImage from "./SmartImage";
import { useLang } from "./Providers";
import type { BlogPost } from "@/lib/types";

export default function BlogCard({ post }: { post: BlogPost }) {
  const { pick, t, lang } = useLang();
  const date = new Date(post.date).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" });
  const href = `/travel-journal/${post.slug}`;
  return (
    <article className="card blog-card">
      <Link href={href} className="blog-media"><SmartImage src={post.image} alt={post.title} /></Link>
      <div className="blog-body">
        <div className="blog-meta"><span className="mini-label">{post.category}</span> {date} · {post.readMin} min</div>
        <h3><Link href={href}>{pick(post.title, post.titleHi)}</Link></h3>
        <p className="muted">{pick(post.excerpt, post.excerptHi)}</p>
        <Link href={href} className="link-arrow">{t("readMore")} →</Link>
      </div>
    </article>
  );
}
