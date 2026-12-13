import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import { L, T } from "@/components/Providers";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { IMAGES, img, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Send us a travel enquiry or chat on WhatsApp. Our travel experts reply within 2 hours.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" titleHi="संपर्क करें"
        text="Tell us where you want to go — we'll reply with a custom itinerary within 2 hours." textHi="बताइए आप कहाँ जाना चाहते हैं — हम 2 घंटे में आपकी यात्रा योजना भेजेंगे।"
        image={img(IMAGES.lake, 1920)} />
      <section className="section">
        <div className="container contact-layout">
          <div className="contact-cards">
            <a className="contact-card" href={`tel:${site.phone.replace(/\s/g, "")}`}><PhoneIcon size={24} /><div><h3><T k="callUs" /></h3><p>{site.phone}</p></div></a>
            <a className="contact-card" href={waLink("Hello! I'd like to plan a trip.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={24} /><div><h3>WhatsApp</h3><p>+{site.whatsapp}</p></div></a>
            <a className="contact-card" href={`mailto:${site.email}`}><MailIcon size={24} /><div><h3><T k="emailUs" /></h3><p>{site.email}</p></div></a>
            <div className="contact-card"><PinIcon size={24} /><div><h3><T k="visitUs" /></h3><p>{site.address}</p></div></div>
            <div className="contact-card"><ClockIcon size={24} /><div><h3><T k="officeHours" /></h3><p>{site.hours}</p></div></div>
            <iframe className="map" title="Office location" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`} />
          </div>
          <div className="card" style={{ padding: "2rem" }}>
            <h2><T k="getInTouch" /></h2>
            <p className="muted"><L en="Fill in your details and our travel expert will get back to you." hi="अपनी जानकारी भरें, हमारे विशेषज्ञ आपसे संपर्क करेंगे।" /></p>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
