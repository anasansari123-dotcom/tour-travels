import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PolicyPage from "@/components/PolicyPage";
import { DEFAULT_SETTINGS as contact, site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/terms-and-conditions",
  title: "Terms & Conditions",
  description: "Terms for booking trips with ROAMRAHI – Travels & Experiences: bookings, payments, itinerary changes, traveller responsibilities, Travel Circle conduct and liability.",
});

export default function Page() {
  return (
    <PolicyPage title="Terms & Conditions" titleHi="नियम और शर्तें" updated="18 December 2026" sections={[
      { h: "1. About us", p: [`${site.fullName} ("ROAMRAHI", "we") plans and arranges trips. We are based in ${contact.address}. These terms apply to every booking made with us through WhatsApp, phone, email or this website.`] },
      { h: "2. Enquiries, quotes and booking", list: [
        "Prices, dates and availability on the website are for information. Your booking is based on the written quote we send you.",
        "A booking is confirmed only when you accept the quote and we receive the advance stated in it. We then send a written confirmation.",
        "There is no online payment on this website. Pay only to the bank account or UPI details sent from our official number or email, and keep the receipt.",
        "The balance is payable by the date stated in your quote. If it is not paid on time we may treat the booking as cancelled under the Cancellation & Refund Policy.",
        "Prices are per person unless stated otherwise. GST and other taxes are charged as applicable and shown in your quote.",
      ] },
      { h: "3. What is included", p: ["Only the services listed under inclusions in your quote are included. Anything else — for example entry tickets, activities, meals not listed, tips and personal expenses — is not included unless the quote says so."] },
      { h: "4. Itinerary changes", p: ["Travel in the hills and on long routes can be affected by weather, landslides, traffic, road closures and government orders. If a change is needed for safety or because a service becomes unavailable, we will offer the closest reasonable alternative. How changes before departure, force majeure events and extra costs are handled is set out in the Cancellation & Refund Policy."] },
      { h: "5. Your responsibilities", list: [
        "Carry a valid government photo ID for every traveller; hotels and permits require it.",
        "Tell us about any medical condition, mobility limits or dietary needs before booking, so we can advise you. Some activities have age, weight or health limits set by the operator.",
        "Be at the pickup point on time. We cannot hold a group vehicle for late arrivals.",
        "Follow the instructions of the trip coordinator, drivers, guides and activity operators, and respect local customs, religious places and the environment.",
        "Look after your own belongings and valuables.",
      ] },
      { h: "6. Travel Circle and group conduct", p: ["Travel Circle is a group-travel community, not a dating or matchmaking service. Travellers must follow the safety and conduct guidelines on the Travel Circle page. Anyone who harasses, threatens or endangers others, or uses drugs, may be removed from the trip; in that case the unused part of the trip is not refunded and any extra travel cost is theirs."] },
      { h: "7. Hotels, transport and activities", p: ["Many services are provided by independent hotels, transport operators and activity operators that we select and book for you. Check-in times, house rules and activity safety rules are set by them. We choose suppliers with reasonable care and will help you resolve any problem with a supplier during your trip."] },
      { h: "8. Our responsibility", p: [
        "We are responsible for providing the services we confirmed to you with reasonable care and skill, and for the accuracy of the information we give you.",
        "We are not responsible for loss, injury, damage or delay that is caused by your own actions, by events beyond our reasonable control (see force majeure in the Cancellation & Refund Policy), or by the acts of a third party not connected with the services we arranged — unless we or our suppliers were negligent.",
        "Nothing in these terms limits or excludes any liability that cannot be limited or excluded under Indian law, including liability for negligence, misrepresentation or deficiency in service, or your rights under the Consumer Protection Act, 2019.",
        "We strongly recommend travel insurance for trips to the hills and for adventure activities.",
      ] },
      { h: "9. Photos", p: ["We may take group photos during trips. We will ask before publishing any photo in which you can be recognised, and will remove it on request."] },
      { h: "10. Complaints", p: [`If something goes wrong during a trip, tell the trip coordinator or call ${contact.phone} straight away so we can try to fix it there and then. After the trip, write to ${contact.email}; we aim to reply within 7 working days.`] },
      { h: "11. Governing law", p: ["These terms are governed by the laws of India. This does not affect your right to approach a consumer commission under the Consumer Protection Act, 2019."] },
    ]} />
  );
}
