"use client";

import Link from "next/link";
import SmartImage from "./SmartImage";
import { DestinationGrid } from "./Grids";
import TripCard from "./TripCard";
import { useLang, useStore } from "./Providers";
import { sortTrips, visibleTrips } from "@/lib/trips";
import type { BlogPost } from "@/lib/types";

export default function BlogArticle({ post }: { post: BlogPost }) {
  const { pick, lang, t } = useLang();
  const { packages } = useStore();
  const relatedTrips = sortTrips(visibleTrips(packages.items)).filter((p) => p.destination && post.related.includes(p.destination)).slice(0, 3);
  const body = lang === "hi" ? post.bodyHi : post.body;
  const date = new Date(post.date).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <article className="section">
        <div className="container article">
          <div className="blog-meta"><Link href="/travel-journal">{t("journal")}</Link> · {post.category} · {pick("Last updated", "अंतिम अपडेट")}: {date} · {post.readMin} min</div>
          <h1>{pick(post.title, post.titleHi)}</h1>
          <p className="muted" style={{ fontSize: "1.15rem" }}>{pick(post.excerpt, post.excerptHi)}</p>
          <div className="article-cover"><SmartImage src={post.image} alt={post.title} sizes="(max-width: 800px) 100vw, 760px" priority /></div>
          {body.map((para, i) => <p key={i}>{para}</p>)}
          <p className="muted small">{pick("Timings, rules and road conditions change. Please check the latest information before you travel, or ask us on WhatsApp.", "समय, नियम और सड़क की स्थिति बदलती रहती है। यात्रा से पहले नवीनतम जानकारी जाँच लें, या हमसे व्हाट्सऐप पर पूछें।")}</p>
        </div>
      </article>
      {relatedTrips.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head"><h2>{pick("Related ROAMRAHI trips", "संबंधित रोमराही यात्राएँ")}</h2></div>
            <div className="grid grid-3">{relatedTrips.map((p) => <TripCard key={p.slug} pkg={p} />)}</div>
          </div>
        </section>
      )}
      {post.related.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <div className="section-head"><h2>{pick("Related destinations", "संबंधित गंतव्य")}</h2></div>
            <DestinationGrid slugs={post.related} />
          </div>
        </section>
      )}
    </>
  );
}
