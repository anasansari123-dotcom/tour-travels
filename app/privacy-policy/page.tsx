import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { DEFAULT_SETTINGS as contact, site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy-policy" } };

export default function Page() {
  return (
    <PolicyPage title="Privacy Policy" titleHi="गोपनीयता नीति" updated="16 December 2026" sections={[
      { h: "1. Information we collect", p: ["When you send an enquiry or book a tour we collect your name, phone number, email address, travel dates, number of travellers and any details you share in your message. For bookings we may also collect ID proof details required by hotels or government permit authorities."] },
      { h: "2. How we use it", list: [
        "To respond to your enquiry and prepare quotations",
        "To make hotel, transport, permit and activity reservations on your behalf",
        "To send booking confirmations, vouchers and trip updates",
        "To improve our website using anonymous analytics (Google Analytics)",
      ] },
      { h: "3. Sharing", p: ["We share only the details necessary with hotels, transport providers and government authorities to deliver your trip. We never sell your personal information to third parties."] },
      { h: "4. Cookies & analytics", p: ["Our website uses cookies and Google Analytics to understand how visitors use the site. You can disable cookies in your browser settings; the site will continue to work."] },
      { h: "5. WhatsApp communication", p: ["If you contact us on WhatsApp, your messages are processed by WhatsApp under its own privacy policy. We use these chats only to assist you with your travel plans."] },
      { h: "6. Data security & retention", p: ["The website is served over HTTPS (SSL). We keep enquiry and booking records only as long as necessary for service, legal and accounting purposes."] },
      { h: "7. Your rights", p: [`You may request access, correction or deletion of your personal data at any time by writing to ${contact.email}.`] },
      { h: "8. Contact", p: [`${site.fullName}, ${contact.address}. Email: ${contact.email}. Phone: ${contact.phone}.`] },
    ]} />
  );
}
