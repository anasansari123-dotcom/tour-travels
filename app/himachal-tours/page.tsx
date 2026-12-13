import type { Metadata } from "next";
import RegionPage from "@/components/RegionPage";
import { REGIONS } from "@/lib/regions";

export const metadata: Metadata = {
  title: "Himachal Pradesh Tour Packages – Manali, Shimla, Spiti",
  description: "Himachal tour packages for Manali, Shimla, Spiti Valley, Kasol and Dharamshala — honeymoon, family and adventure trips.",
  alternates: { canonical: "/himachal-tours" },
};

export default function Page() {
  return <RegionPage region={REGIONS.himachal} />;
}
