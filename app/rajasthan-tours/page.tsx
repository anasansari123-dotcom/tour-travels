import type { Metadata } from "next";
import RegionPage from "@/components/RegionPage";
import { REGIONS } from "@/lib/regions";

export const metadata: Metadata = {
  title: "Rajasthan Tour Packages – Jaipur, Udaipur, Jaisalmer",
  description: "Rajasthan tour packages covering Jaipur, Jodhpur, Jaisalmer desert camps and Udaipur lakes.",
  alternates: { canonical: "/rajasthan-tours" },
};

export default function Page() {
  return <RegionPage region={REGIONS.rajasthan} />;
}
