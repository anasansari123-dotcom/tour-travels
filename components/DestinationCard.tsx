"use client";

import Link from "next/link";
import SmartImage from "./SmartImage";
import { useLang } from "./Providers";
import { destinationHref } from "@/lib/destinations";
import { VERTICALS, WA_MESSAGES } from "@/lib/site";
import WaLink from "./Wa";
import { FromPrice } from "./FromPrice";
import type { Destination } from "@/lib/types";

export default function DestinationCard({ d, showCategory = true }: { d: Destination; showCategory?: boolean }) {
  const { t, pick } = useLang();
  const v = VERTICALS[d.vertical];
  const href = destinationHref(d);
  return (
    <article className="card dest-card">
      <Link href={href} className="dest-media" aria-label={d.name}>
        <SmartImage src={d.image} alt={d.name} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
        {showCategory && <span className={`badge badge-cat cat-${d.vertical}`}>{pick(v.short, v.shortHi)}</span>}
      </Link>
      <div className="dest-body">
        <h3><Link href={href}>{pick(d.name, d.nameHi)}</Link></h3>
        <p>{pick(d.oneLine, d.oneLineHi)}</p>
        {d.startingPrice ? <FromPrice amount={d.startingPrice} /> : null}
        <div className="dest-actions">
          <Link href={href} className="link-arrow">{t("viewDestination")} →</Link>
          <WaLink message={WA_MESSAGES.destination(d.name)} className="btn btn-wa btn-xs" label={`WhatsApp enquiry: ${d.name}`}>{t("enquireNow")}</WaLink>
        </div>
      </div>
    </article>
  );
}
