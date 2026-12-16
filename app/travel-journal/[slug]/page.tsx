import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticle from "@/components/BlogArticle";
import { BLOGS } from "@/lib/blogs";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const b = BLOGS.find((x) => x.slug === slug);
  if (!b) return {};
  return {
    title: b.title,
    description: b.excerpt,
    alternates: { canonical: `/travel-journal/${b.slug}` },
    openGraph: { type: "article", title: b.title, description: b.excerpt, images: [{ url: b.image }], publishedTime: b.date },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOGS.find((x) => x.slug === slug);
  if (!post) notFound();
  return <BlogArticle post={post} />;
}
