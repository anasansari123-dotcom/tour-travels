import type { Metadata } from "next";
import RegionPage from "@/components/RegionPage";
import { REGIONS } from "@/lib/regions";

export const metadata: Metadata = {
  title: "Uttarakhand Tour Packages – Char Dham, Rishikesh, Nainital",
  description: "Uttarakhand tour packages for Char Dham Yatra, Kedarnath, Rishikesh, Mussoorie, Nainital and Himalayan treks.",
  alternates: { canonical: "/uttarakhand-tours" },
};

export default function Page() {
  return <RegionPage region={REGIONS.uttarakhand} />;
}
