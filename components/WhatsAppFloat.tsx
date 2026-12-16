"use client";

import { usePathname } from "next/navigation";
import { useLang, useStore } from "./Providers";
import { WhatsAppIcon } from "./Icons";
import { WA_MESSAGES } from "@/lib/site";
import { tripWaMessage } from "@/lib/trips";

/** Smart WhatsApp button: the message names the trip or destination on its page. */
export default function WhatsAppFloat() {
  const pathname = usePathname();
  const { packages, destinations, wa } = useStore();
  const { pick } = useLang();
  if (pathname.startsWith("/admin")) return null;

  let message: string = WA_MESSAGES.general;
  const trip = pathname.match(/^\/trips\/([^/]+)/);
  const dest = pathname.match(/^\/destinations\/([^/]+)/);
  if (trip) {
    const p = packages.get(decodeURIComponent(trip[1]));
    if (p) message = tripWaMessage(p);
  } else if (dest) {
    const d = destinations.get(decodeURIComponent(dest[1]));
    if (d) message = WA_MESSAGES.destination(d.name);
  } else if (pathname.startsWith("/travel-circle")) {
    message = WA_MESSAGES.circle;
  } else if (pathname.startsWith("/delhi")) {
    message = WA_MESSAGES.destination("Delhi sightseeing");
  }

  return (
    <a href={wa(message)} target="_blank" rel="noopener noreferrer" className="wa-float" aria-label={pick("Chat on WhatsApp", "व्हाट्सऐप पर चैट करें")}>
      <WhatsAppIcon size={28} />
      <span className="wa-float-label">{pick("WhatsApp Enquiry", "व्हाट्सऐप पूछताछ")}</span>
    </a>
  );
}
