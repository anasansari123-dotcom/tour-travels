import type { Metadata, Viewport } from "next";
import { Poppins, Noto_Sans_Devanagari, Playfair_Display } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Analytics from "@/components/Analytics";
import { DEFAULT_SETTINGS, site } from "@/lib/site";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-latin", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "500", "600", "700"], variable: "--font-hindi", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.fullName} | Har Safar, Ek Nayi Kahani`, template: `%s | ${site.name}` },
  description:
    "ROAMRAHI – Travels & Experiences from Baghpat: religious yatras (Khatu Shyam, Kainchi Dham, Haridwar, Ayodhya), holidays and weekend getaways, and Travel Circle group trips for solo travellers.",
  keywords: ["ROAMRAHI", "Baghpat travel agency", "Baraut tour packages", "Khatu Shyam yatra", "Kainchi Dham tour", "Travel Circle group trips", "solo group travel India", "Haridwar Rishikesh trip"],
  openGraph: { type: "website", siteName: site.fullName, locale: "en_IN", alternateLocale: ["hi_IN"], images: [{ url: site.logo.src, width: site.logo.width, height: site.logo.height }] },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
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
  areaServed: ["Dhikoli", "Baghpat", "Baraut", "Khekra", "India"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable} ${devanagari.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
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
