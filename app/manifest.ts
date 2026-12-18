import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.fullName,
    short_name: site.name,
    description: "Yatras, tour packages, Delhi tours and group trips from Delhi NCR, Baghpat, Baraut and Meerut.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1b5e20",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
