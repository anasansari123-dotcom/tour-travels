export const site = {
  name: "Devbhoomi Yatra",
  nameHi: "देवभूमि यात्रा",
  tagline: "Journeys through the Himalayas & the Land of Kings",
  taglineHi: "हिमालय और राजाओं की धरती की यादगार यात्राएँ",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  phone: "+91 99999 99999",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919999999999",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "info@example.com",
  address: "Rajpur Road, Dehradun, Uttarakhand 248001, India",
  hours: "Mon – Sat, 9:30 AM – 7:00 PM",
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
  },
};

export function img(id: string, w = 1200) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
}

export const IMAGES = {
  heroPeaks: "photo-1506905925346-21bda4d32df4",
  snowTrek: "photo-1626621341517-bbf3d9990a23",
  sunsetRange: "photo-1585409677983-0f6c41ca9c3b",
  riverValley: "photo-1609920658906-8223bd289001",
  manali: "photo-1605649487212-47bdab064df7",
  ghats: "photo-1561361058-c24cecae35ca",
  meadow: "photo-1598091383021-15ddea10925d",
  stupa: "photo-1544735716-392fe2489ffa",
  hawaMahal: "photo-1477587458883-47145ed94245",
  amerFort: "photo-1599661046289-e31897846e41",
  lake: "photo-1501785888041-af3ef285b470",
  alpine: "photo-1464822759023-fed622ff2c3b",
};

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
