import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { DEFAULT_SETTINGS as contact, site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms & Conditions", alternates: { canonical: "/terms-and-conditions" } };

export default function Page() {
  return (
    <PolicyPage title="Terms & Conditions" titleHi="नियम और शर्तें" updated="16 December 2026" sections={[
      { h: "1. Booking & payment", list: [
        "A booking is confirmed only after receipt of the advance amount stated in your quotation. There is no online payment on the website.",
        "The balance is payable as stated in your quotation.",
        "Prices are per person on twin-sharing basis unless mentioned otherwise and are subject to availability.",
        "GST and government taxes are charged as applicable.",
      ] },
      { h: "2. Itinerary changes", p: ["Mountain travel is affected by weather, landslides, road closures and government orders. We may change the itinerary, hotels or sightseeing order for your safety. Additional costs arising from such events (extra nights, alternate routes) are payable by the traveller."] },
      { h: "3. Traveller responsibilities", list: [
        "Carry valid government photo ID for all travellers.",
        "Complete mandatory registrations (for example temple or yatra registrations) — we assist with these.",
        "Inform us of any medical conditions before booking high-altitude tours.",
        "Respect local customs, religious places and the environment.",
      ] },
      { h: "4. Hotels & vehicles", p: ["Hotel check-in/check-out times follow each property's policy. Vehicles are provided as per the itinerary; AC may be switched off on hill climbs. Vehicles are not at disposal beyond the planned sightseeing."] },
      { h: "5. Liability", p: [`${site.fullName} acts as an agent for hotels, transporters and other service providers and is not liable for any injury, loss, damage, delay or irregularity caused by them or by events beyond our control (natural disasters, strikes, pandemics, etc.).`] },
      { h: "6. Jurisdiction", p: ["All disputes are subject to the jurisdiction of courts in Baghpat, Uttar Pradesh."] },
    ]} />
  );
}
