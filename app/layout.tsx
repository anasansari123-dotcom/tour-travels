import type { Metadata, Viewport } from "next";
import { Poppins, Noto_Sans_Devanagari, Playfair_Display } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Analytics from "@/components/Analytics";
import { DEFAULT_SETTINGS, site } from "@/lib/site";
import { keywordsFor, OG_IMAGE } from "@/lib/seo";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-latin", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "500", "600", "700"], variable: "--font-hindi", display: "swap" });

const HOME_TITLE = "ROAMRAHI Travels – Yatra, Tour Packages & Group Trips from Delhi NCR";
const HOME_DESCRIPTION =
  "ROAMRAHI – Travels & Experiences, Baghpat: Khatu Shyam, Kainchi Dham, Haridwar & Ayodhya yatras, Manali, Jaipur & Nainital trips, Delhi tours and solo group trips from Delhi NCR.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: HOME_TITLE, template: `%s | ${site.name}` },
  description: HOME_DESCRIPTION,
  applicationName: site.fullName,
  keywords: keywordsFor("/"),
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  publisher: site.fullName,
  category: "travel",
  formatDetection: { telephone: true, email: true, address: false },
  openGraph: { type: "website", url: "/", siteName: site.fullName, title: HOME_TITLE, description: HOME_DESCRIPTION, locale: "en_IN", alternateLocale: ["hi_IN"], images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: HOME_TITLE, description: HOME_DESCRIPTION, images: [OG_IMAGE.url] },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: {
    // Google Search Console ownership tag (public by design). An env value overrides it.
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "07GbMa5witBO9q1SOfDKnI4mbTf68izpiRCKeSeLEoA",
    ...(process.env.NEXT_PUBLIC_BING_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } } : {}),
  },
};

export const viewport: Viewport = { themeColor: "#1b5e20", width: "device-width", initialScale: 1 };

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: site.fullName,
  slogan: site.tagline,
  url: site.url,
  logo: `${site.url}${site.logo.src}`,
  email: DEFAULT_SETTINGS.email,
  telephone: DEFAULT_SETTINGS.phone,
  address: { "@type": "PostalAddress", addressLocality: "Baghpat", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
  areaServed: ["Delhi NCR", "Delhi", "Baghpat", "Baraut", "Meerut"],
  image: `${site.url}/og-image.jpg`,
  priceRange: "₹₹",
  openingHours: "Mo-Sa 10:00-19:00",
  knowsAbout: ["Religious yatras", "Group tours", "Weekend trips", "Delhi sightseeing", "Uttarakhand tours", "Himachal tours", "Rajasthan tours"],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.fullName,
  alternateName: ["ROAMRAHI", "Roam Rahi", "RoamRahi Travels"],
  url: site.url,
  inLanguage: ["en-IN", "hi-IN"],
  potentialAction: { "@type": "SearchAction", target: `${site.url}/search?q={search_term_string}`, "query-input": "required name=search_term_string" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable} ${devanagari.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <Providers>
          <a href="#main" className="skip-link">Skip to content</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
