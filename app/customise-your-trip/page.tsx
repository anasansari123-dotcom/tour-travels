import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import WaLink from "@/components/Wa";
import { L } from "@/components/Providers";
import { CalendarIcon, UsersIcon, WalletIcon } from "@/components/Icons";
import { IMAGES, img, WA_MESSAGES } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/customise-your-trip",
  title: "Customise Your Trip – Your Dates, Your Group, Your Budget",
  description: "Tell ROAMRAHI your destination, dates, group size and budget, and get a trip planned around you. Yatras, family holidays, weekend getaways and group trips.",
});

type Props = { searchParams: Promise<{ destination?: string | string[] }> };

export default async function CustomisePage({ searchParams }: Props) {
  const d = (await searchParams).destination;
  const destination = (Array.isArray(d) ? d[0] : d)?.slice(0, 200) ?? "";
  return (
    <>
      <PageHero title="Your Dates. Your Group. Your Budget." titleHi="आपकी तारीख़। आपका ग्रुप। आपका बजट।" crumb="Customise Your Trip" crumbHi="अपनी यात्रा बनाएँ"
        text="Have a destination in mind? Tell us your preferences, and we will help you plan a suitable journey."
        textHi="कोई जगह मन में है? अपनी पसंद बताइए, हम आपके लिए सही यात्रा की योजना बनाने में मदद करेंगे।"
        image={img(IMAGES.mountainDrive, 1920)} />
      <section className="section">
        <div className="container join-split">
          <div>
            <ul className="plan-steps">
              <li><CalendarIcon size={22} /><div><strong><L en="Your dates" hi="आपकी तारीख़" /></strong><p className="muted"><L en="Weekend, festival or a long holiday — tell us when you are free." hi="वीकेंड, त्योहार या लंबी छुट्टी — बताइए आप कब खाली हैं।" /></p></div></li>
              <li><UsersIcon size={22} /><div><strong><L en="Your group" hi="आपका ग्रुप" /></strong><p className="muted"><L en="Family, friends, elders or children — we plan the pace around them." hi="परिवार, दोस्त, बुज़ुर्ग या बच्चे — रफ़्तार उन्हीं के हिसाब से।" /></p></div></li>
              <li><WalletIcon size={22} /><div><strong><L en="Your budget" hi="आपका बजट" /></strong><p className="muted"><L en="Share a budget per person and we suggest what fits." hi="प्रति व्यक्ति बजट बताइए, हम उसके हिसाब से सुझाव देंगे।" /></p></div></li>
            </ul>
            <div className="card side-cta">
              <h3><L en="Not Sure Where to Go? Let's Plan It Together." hi="तय नहीं कहाँ जाएँ? चलिए साथ मिलकर तय करते हैं।" /></h3>
              <WaLink message={WA_MESSAGES.expert}><L en="Talk to ROAMRAHI" hi="रोमराही से बात करें" /></WaLink>
            </div>
          </div>
          <div className="card form-card">
            <h2><L en="Plan My Trip" hi="मेरी यात्रा बनाएँ" /></h2>
            <EnquiryForm kind="custom" defaultDestination={destination} />
          </div>
        </div>
      </section>
    </>
  );
}
