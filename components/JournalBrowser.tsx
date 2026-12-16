"use client";

import { useRouter, useSearchParams } from "next/navigation";
import BlogCard from "./BlogCard";
import { useLang } from "./Providers";
import { BLOGS } from "@/lib/blogs";
import type { BlogCategory } from "@/lib/types";

/** All categories from the brief (Part 12); only those with posts are shown as filters. */
const ALL: BlogCategory[] = [
  "Religious Travel Guides", "Uttarakhand Travel Guides", "Himachal Travel Guides", "Rajasthan Travel Guides", "Delhi Travel Guides",
  "Weekend Travel Ideas", "Budget Travel Tips", "Solo Travel Guides", "Group Travel Experiences", "Travel Safety Tips", "Packing Guides", "Best Time to Visit",
];

export default function JournalBrowser() {
  const { pick } = useLang();
  const params = useSearchParams();
  const router = useRouter();
  const cat = params.get("category") ?? "";
  const used = ALL.filter((c) => BLOGS.some((b) => b.category === c));
  const list = cat ? BLOGS.filter((b) => b.category === cat) : BLOGS;

  return (
    <>
      <div className="chips" style={{ marginBottom: "1.6rem" }}>
        <button type="button" className={`chip ${!cat ? "on" : ""}`} onClick={() => router.replace("/travel-journal", { scroll: false })}>{pick("All", "सभी")}</button>
        {used.map((c) => (
          <button type="button" key={c} className={`chip ${cat === c ? "on" : ""}`} onClick={() => router.replace(`/travel-journal?category=${encodeURIComponent(c)}`, { scroll: false })}>{c}</button>
        ))}
      </div>
      <div className="grid grid-3">{list.map((b) => <BlogCard key={b.slug} post={b} />)}</div>
    </>
  );
}
