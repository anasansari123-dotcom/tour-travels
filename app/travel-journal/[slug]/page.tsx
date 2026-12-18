import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticle from "@/components/BlogArticle";
import { BLOGS } from "@/lib/blogs";
import { pageMeta, shortDescription } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const b = BLOGS.find((x) => x.slug === slug);
  if (!b) return {};
  const meta = pageMeta({ path: `/travel-journal/${b.slug}`, title: b.title, description: shortDescription(b.excerpt), keywords: [b.category, b.title], image: b.image, type: "article" });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: b.date } };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOGS.find((x) => x.slug === slug);
  if (!post) notFound();
  return <BlogArticle post={post} />;
}
