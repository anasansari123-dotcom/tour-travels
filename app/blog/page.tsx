import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BlogCard from "@/components/BlogCard";
import { BLOGS } from "@/lib/blogs";
import { IMAGES, img } from "@/lib/site";

export const metadata: Metadata = {
  title: "Travel Blogs",
  description: "Travel guides and tips for Char Dham Yatra, Manali, Spiti, Rajasthan and Himalayan treks.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero title="Travel Blogs" titleHi="यात्रा ब्लॉग"
        text="Guides, itineraries and honest tips from our team on the ground." textHi="हमारी टीम से गाइड, यात्रा योजनाएँ और सच्चे सुझाव।"
        image={img(IMAGES.riverValley, 1920)} />
      <section className="section">
        <div className="container grid grid-3">
          {BLOGS.map((b) => <BlogCard key={b.slug} post={b} />)}
        </div>
      </section>
    </>
  );
}
