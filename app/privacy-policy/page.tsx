import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PolicyPage from "@/components/PolicyPage";
import { DEFAULT_SETTINGS as contact, site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/privacy-policy",
  title: "Privacy Policy",
  description: "How ROAMRAHI collects, uses, stores and protects enquiry and booking information, and your rights over your data.",
});

/** Google Analytics is mentioned only when it is actually installed (NEXT_PUBLIC_GA_ID set). */
const analyticsOn = !!process.env.NEXT_PUBLIC_GA_ID;

export default function Page() {
  return (
    <PolicyPage title="Privacy Policy" titleHi="गोपनीयता नीति" updated="18 December 2026" sections={[
      { h: "1. Who we are", p: [`${site.fullName}, ${contact.address}. Email: ${contact.email}. Phone / WhatsApp: ${contact.phone}. We decide how the information described here is used.`] },
      { h: "2. What we collect", list: [
        "Enquiry forms: name, mobile number, email (optional), destination or trip, departure location, preferred dates, number of adults and children, budget, trip type and anything you write in the message.",
        "WhatsApp, calls and email: the details you choose to share with us.",
        "Bookings: details needed to book hotels, transport, permits and activities for each traveller, which can include age, gender (for room-sharing), an emergency contact, and government ID details where a hotel or authority requires them.",
        "Technical: our hosting provider keeps standard server logs (such as IP address and browser type) for security. Our form system stores a one-way coded version of your IP address for a short time to block spam.",
      ] },
      { h: "3. How we use it", list: [
        "To reply to your enquiry, prepare a quote and stay in touch about that trip.",
        "To make and manage the bookings you ask for.",
        "To send trip information, changes and safety updates.",
        "To protect our forms from spam and misuse.",
        "We do not send marketing messages unless you ask to be told about future trips, and you can ask us to stop at any time.",
      ] },
      { h: "4. Sharing", p: ["We share only what is needed with the hotels, transport operators, activity operators and authorities that provide your booked services. Our website is hosted on Vercel and enquiries are stored in a MongoDB Atlas database; these providers process the data for us and do not use it for their own purposes. We never sell personal information."] },
      { h: "5. Storage, access and security", p: [
        "Enquiries are stored in a password-protected database. Only ROAMRAHI staff who handle bookings can see them through a password-protected admin area, and the website uses HTTPS.",
        "Copies of ID documents are requested only when a hotel or authority needs them, are shared only with that provider, are not uploaded to the website, and are deleted from our devices and chats once the trip is complete unless the law requires us to keep them.",
      ] },
      { h: "6. How long we keep it", p: ["Enquiries that do not become bookings are deleted within 24 months. Booking and payment records are kept for as long as tax and accounting laws require. You can ask us to delete your enquiry earlier."] },
      { h: "7. Cookies and analytics", p: analyticsOn
        ? ["This website uses Google Analytics, which sets cookies, to count visits and see which pages are used. It does not tell us who you are. You can block cookies in your browser and the site will still work. The site also stores your language choice (English/Hindi) in your browser."]
        : ["This website does not use advertising or analytics cookies. It stores your language choice (English/Hindi) in your browser, and the admin area uses a login cookie for ROAMRAHI staff only. If we add analytics in future, we will update this policy first."] },
      { h: "8. WhatsApp", p: ["If you contact us on WhatsApp, WhatsApp (Meta) processes those messages under its own privacy policy. We use the chat only to help you with your travel plans."] },
      { h: "9. Your rights", p: [`You can ask to see the personal data we hold about you, correct it, or have it deleted, and you can withdraw consent to being contacted. Write to ${contact.email} or message ${contact.phone}; we reply within 30 days. These rights are in line with India's Digital Personal Data Protection Act, 2023.`] },
      { h: "10. Changes", p: ["We will update this page if the way we handle data changes, and change the date at the top."] },
    ]} />
  );
}
