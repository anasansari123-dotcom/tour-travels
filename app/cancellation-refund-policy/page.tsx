import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { DEFAULT_SETTINGS as contact, site } from "@/lib/site";

export const metadata: Metadata = { title: "Cancellation & Refund Policy", alternates: { canonical: "/cancellation-refund-policy" } };

export default function Page() {
  return (
    <PolicyPage title="Cancellation & Refund Policy" titleHi="रद्दीकरण और धनवापसी नीति" updated="16 December 2026" sections={[
      { h: "1. How to cancel", p: [`Cancellations must be sent in writing to ${contact.email} or on WhatsApp. The date we receive your request is treated as the cancellation date.`] },
      { h: "2. Cancellation charges", table: [
        ["Days before departure", "Cancellation charge"],
        ["30 days or more", "10% of package cost"],
        ["15 – 29 days", "25% of package cost"],
        ["7 – 14 days", "50% of package cost"],
        ["Less than 7 days / no-show", "100% of package cost"],
      ] },
      { h: "3. Non-refundable items", list: [
        "Flight, train and helicopter tickets (refunds as per the carrier's rules)",
        "Permits and registration fees",
        "Peak-season / festival-period hotel bookings marked non-refundable in your quotation",
      ] },
      { h: "4. Refund process", p: ["Approved refunds are processed to the original payment method within 7–10 working days after deduction of applicable charges."] },
      { h: "5. Cancellation by us", p: ["If we cancel a tour due to insufficient bookings or reasons within our control, you receive a full refund. If a tour is cancelled or cut short due to natural calamities, road closures or government orders, we refund the unused portion after deducting non-refundable costs, or offer a credit note for future travel."] },
      { h: "6. Date changes", p: ["Date changes requested 15+ days before departure are free (subject to availability and price difference). Later changes are treated as a cancellation and fresh booking."] },
    ]} />
  );
}
