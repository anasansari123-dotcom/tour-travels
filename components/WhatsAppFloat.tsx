"use client";

import { usePathname } from "next/navigation";
import { useLang, usePackages } from "./Providers";
import { WhatsAppIcon } from "./Icons";
import { waLink } from "@/lib/site";

export default function WhatsAppFloat() {
  const pathname = usePathname();
  const { getBySlug } = usePackages();
  const { pick } = useLang();
  if (pathname.startsWith("/admin")) return null;

  // On a package page, pre-fill the message with that package's name.
  const match = pathname.match(/^\/packages\/([^/]+)/);
  const pkg = match ? getBySlug(decodeURIComponent(match[1])) : undefined;
  const message = pkg
    ? `Hello! I'm interested in the "${pkg.title}" package (${pkg.days}D/${pkg.nights}N). Please share details.`
    : "Hello! I'd like to plan a trip. Please share package details.";

  return (
    <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="wa-float" aria-label={pick("Chat on WhatsApp", "व्हाट्सऐप पर चैट करें")}>
      <WhatsAppIcon size={30} />
      <span className="wa-float-label">{pick("Chat with us", "हमसे बात करें")}</span>
    </a>
  );
}
