import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import ContactCards from "@/components/ContactCards";
import { L } from "@/components/Providers";
import { IMAGES, img } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/contact",
  title: "Contact Us",
  description: "Send ROAMRAHI a travel enquiry or chat on WhatsApp (+91 92865 90380). Based in Baghpat, Uttar Pradesh, serving Delhi NCR and beyond.",
});

type Props = { searchParams: Promise<{ destination?: string | string[] }> };

export default async function ContactPage({ searchParams }: Props) {
  const d = (await searchParams).destination;
  const destination = (Array.isArray(d) ? d[0] : d)?.slice(0, 200) ?? "";
  return (
    <>
      <PageHero title="Contact Us" titleHi="संपर्क करें"
        text="Based in Baghpat, Uttar Pradesh | Serving Delhi NCR and beyond. WhatsApp is the quickest way to reach us." textHi="बागपत, उत्तर प्रदेश से | दिल्ली NCR और आगे तक सेवा। हमसे जुड़ने का सबसे तेज़ तरीका व्हाट्सऐप है।"
        image={img(IMAGES.lake, 1920)} />
      <section className="section">
        <div className="container contact-layout">
          <ContactCards />
          <div className="card form-card">
            <h2><L en="Send an enquiry" hi="पूछताछ भेजें" /></h2>
            <p className="muted"><L en="Fill in your details and we will get back to you." hi="अपनी जानकारी भरें, हम आपसे संपर्क करेंगे।" /></p>
            <EnquiryForm kind="contact" defaultDestination={destination} />
          </div>
        </div>
      </section>
    </>
  );
}
