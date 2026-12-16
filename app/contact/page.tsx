import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import ContactCards from "@/components/ContactCards";
import { L } from "@/components/Providers";
import { IMAGES, img } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Send ROAMRAHI a travel enquiry or chat on WhatsApp. Departures from Dhikoli, Baghpat, Baraut, Khekra and nearby areas.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" titleHi="संपर्क करें"
        text="Tell us where you want to go. WhatsApp is the quickest way to reach us." textHi="बताइए आप कहाँ जाना चाहते हैं। हमसे जुड़ने का सबसे तेज़ तरीका व्हाट्सऐप है।"
        image={img(IMAGES.lake, 1920)} />
      <section className="section">
        <div className="container contact-layout">
          <ContactCards />
          <div className="card form-card">
            <h2><L en="Send an enquiry" hi="पूछताछ भेजें" /></h2>
            <p className="muted"><L en="Fill in your details and we will get back to you." hi="अपनी जानकारी भरें, हम आपसे संपर्क करेंगे।" /></p>
            <EnquiryForm kind="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
