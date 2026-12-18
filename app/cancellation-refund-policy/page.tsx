import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PolicyPage from "@/components/PolicyPage";
import { DEFAULT_SETTINGS as contact, site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/cancellation-refund-policy",
  title: "Cancellation & Refund Policy",
  description: "ROAMRAHI cancellation charges, supplier costs, cancellations by ROAMRAHI, force majeure, partial cancellations, date changes and refund timelines.",
});

export default function Page() {
  return (
    <PolicyPage title="Cancellation & Refund Policy" titleHi="रद्दीकरण और धनवापसी नीति" updated="18 December 2026" sections={[
      { h: "1. Scope", p: [`This policy applies to tours and packages booked with ${site.fullName}. If your quote or booking confirmation states different terms for a specific trip (for example a non-refundable hotel or a train booking), those trip-specific terms apply to that part of the booking and are shown to you before you pay.`] },
      { h: "2. How to cancel", p: [`Send your cancellation in writing on WhatsApp (${contact.phone}) or by email to ${contact.email}, with your name, trip and travel date. The date and time we receive your message is the cancellation date. We confirm every cancellation in writing.`] },
      { h: "3. Cancellation by you – charges", p: ["Charges are a percentage of the total package cost and depend on how many days before the departure date we receive your cancellation:"], table: [
        ["When you cancel", "Cancellation charge"],
        ["30 days or more before departure", "10% of package cost"],
        ["15 – 29 days before departure", "25% of package cost"],
        ["7 – 14 days before departure", "50% of package cost"],
        ["Less than 7 days before departure, or no-show", "100% of package cost"],
      ] },
      { h: "4. Supplier conditions and non-refundable costs", p: [
        "Some parts of a trip are paid to other suppliers in advance and follow their own cancellation rules — for example train, bus or flight tickets, safari and activity permits, festival-period or peak-season hotel bookings, and event tickets.",
        "How the two work together: the refund you receive is the amount you paid, minus whichever is higher — (a) the ROAMRAHI cancellation charge in section 3, or (b) the actual non-refundable supplier costs already paid for your booking. We show you the supplier costs that apply and give you the supplier's refund where they issue one.",
        "Non-refundable items are marked as such in your quote before you pay.",
      ] },
      { h: "5. Partial cancellation", p: ["If some travellers in a booking cancel and others travel, the charges in sections 3 and 4 apply to the cancelled travellers' share. If fewer travellers changes the per-person cost of shared items (such as a vehicle or a room), we tell you the revised price before the trip. Services you do not use once the trip has started (for example a missed meal, sightseeing or a night you choose not to stay) are not refundable."] },
      { h: "6. Date changes", p: ["You can ask to move your booking to another date or departure. Requests made 15 days or more before departure are free of ROAMRAHI charges, subject to availability and any price difference; supplier change fees, if any, are payable. A change requested less than 15 days before departure is treated as a cancellation under section 3 and a new booking."] },
      { h: "7. Cancellation or changes by ROAMRAHI", p: [
        "If we cancel a departure for reasons within our control — including not reaching the minimum group size — you choose between a full refund of the amount you paid us, or moving to another date or trip.",
        "If we must make a significant change before departure (for example a different hotel category or a shorter itinerary), we tell you as early as possible and you may accept the change or cancel with a full refund of the amount you paid us.",
      ] },
      { h: "8. Force majeure", p: ["Events outside our control — such as natural disasters, landslides, floods, severe weather, epidemics, strikes, road closures or government orders — may force us to cancel, shorten or change a trip. In that case we refund what we are able to recover from suppliers for the services not provided, or offer a travel credit of that value. Extra costs caused by such events during the trip (for example an extra night or an alternate route) are payable by the traveller; we will help arrange them and keep them as low as reasonably possible."] },
      { h: "9. Refund processing", p: ["Approved refunds are paid to the original payment method (or by bank transfer if paid in cash) within 7–10 working days from the date we confirm the refund amount. Where a part of the refund depends on a supplier, that part is paid within 7 working days of us receiving it from the supplier. Bank or payment-gateway charges, if any, are not refundable."] },
      { h: "10. Questions", p: [`Contact ${site.fullName}: ${contact.phone} (call or WhatsApp), ${contact.email}.`] },
    ]} />
  );
}
