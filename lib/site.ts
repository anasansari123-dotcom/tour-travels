import type { Settings } from "./types";

export const site = {
  name: "ROAMRAHI",
  fullName: "ROAMRAHI – Travels & Experiences",
  nameHi: "रोमराही",
  tagline: "Har Safar, Ek Nayi Kahani.",
  taglineHi: "हर सफ़र, एक नई कहानी।",
  /**
   * Public address of the site, used for canonical links, the sitemap and share previews.
   * Set NEXT_PUBLIC_SITE_URL to the real domain (e.g. https://www.roamrahi.com). On Vercel the
   * production domain is used automatically when it is not set.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL
    || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "")
    || "http://localhost:3000").replace(/\/+$/, ""),
  hours: "Mon – Sat, 10:00 AM – 7:00 PM",
  /** Pickup / departure points (brief P0-A: Delhi | Baghpat | Baraut | Meerut). */
  pickupPoints: ["Delhi", "Baghpat", "Baraut", "Meerut"],
  /** Options in the forms' "Departure Location" field (brief Part 8). */
  departureOptions: ["Baghpat", "Meerut", "Delhi", "Baraut", "Other"],
  serviceArea: "Based in Baghpat, Uttar Pradesh | Serving Delhi NCR and beyond.",
  serviceAreaHi: "बागपत, उत्तर प्रदेश से | दिल्ली NCR और आगे तक सेवा।",
  logo: { src: "/logo.jpeg", width: 1280, height: 853 },
};

/** Defaults; the owner can change these in /admin → Settings. */
export const DEFAULT_SETTINGS: Settings = {
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919286590380",
  phone: "+91 92865 90380",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "roamrahi@gmail.com",
  address: "Baghpat, Uttar Pradesh, India",
  // Brief P0-F: only the real ROAMRAHI profiles. Leave empty until the owner adds them in /admin → Settings;
  // empty links are hidden everywhere on the site.
  instagram: "",
  facebook: "",
  youtube: "",
  tripsTitle: "Your Next Journey Starts Here.",
  tripsTitleHi: "आपका अगला सफ़र यहीं से शुरू होता है।",
  tripsText: "Confirmed departures show their dates and prices. Planned trips are coming soon — register your interest to be told first.",
  delhiPrices: {},
  categories: [],
  tripsTextHi: "तय यात्राओं की तारीख़ और कीमत दिखाई जाती है। योजनाबद्ध यात्राएँ जल्द आ रही हैं — सबसे पहले जानने के लिए अपनी रुचि दर्ज करें।",
};

export const VERTICALS = {
  yatras: {
    name: "ROAMRAHI YATRAS",
    short: "Yatras",
    shortHi: "यात्राएँ",
    tagline: "Safar Aastha Ka.",
    taglineHi: "सफ़र आस्था का।",
    path: "/yatras",
  },
  experiences: {
    name: "ROAMRAHI EXPERIENCES",
    short: "Experiences",
    shortHi: "एक्सपीरियंस",
    tagline: "Safar Zindagi Ka.",
    taglineHi: "सफ़र ज़िंदगी का।",
    path: "/experiences",
  },
  circle: {
    name: "ROAMRAHI TRAVEL CIRCLE",
    short: "Travel Circle",
    shortHi: "ट्रैवल सर्कल",
    tagline: "Strangers Today. Friends Tomorrow.",
    taglineHi: "आज अजनबी, कल दोस्त।",
    hindiLine: "Akele Aao, Naye Dost Banao, Yaadein Saath Le Jao.",
    path: "/travel-circle",
  },
} as const;

export function img(id: string, w = 1200) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
}

/**
 * Placeholder stock photos (Unsplash licence). Replace each destination's photo
 * with ROAMRAHI's own pictures from /admin as soon as they are available.
 */
export const IMAGES = {
  heroPeaks: "photo-1506905925346-21bda4d32df4",
  snowTrek: "photo-1626621341517-bbf3d9990a23",
  sunsetRange: "photo-1585409677983-0f6c41ca9c3b",
  riverValley: "photo-1609920658906-8223bd289001",
  manali: "photo-1605649487212-47bdab064df7",
  ghats: "photo-1561361058-c24cecae35ca",
  meadow: "photo-1598091383021-15ddea10925d",
  hawaMahal: "photo-1477587458883-47145ed94245",
  amerFort: "photo-1599661046289-e31897846e41",
  lake: "photo-1501785888041-af3ef285b470",
  alpine: "photo-1464822759023-fed622ff2c3b",
  udaipurPalace: "photo-1655999970996-e557e1ffe5f9",
  udaipurLake: "photo-1699949958644-64499c608946",
  thar: "photo-1603726378246-cabded0a2407",
  tharDunes: "photo-1564509261027-29e141e2c598",
  parvatiValley: "photo-1652379379235-652d2a6d65e8",
  kasolView: "photo-1580465874672-a34623c30beb",
  shimla: "photo-1597074866923-dc0589150358",
  shimlaToyTrain: "photo-1785651975023-2bae16114077",
  mussoorie: "photo-1591388667055-530d5f4defb3",
  mussoorieHills: "photo-1637387568999-92c68bdee212",
  nainitalLake: "photo-1667029838861-2fe3a590a1d2",
  nainitalBoats: "photo-1712201649803-ab1b13dae600",
  corbettTiger: "photo-1605132644090-8fc9356d25e6",
  safariJeep: "photo-1771922366300-3d6005c21f1f",
  indiaGate: "photo-1587474260584-136574528ed5",
  indiaGateDay: "photo-1688781298681-ae1f2d470b31",
  oldDelhiFood: "photo-1662101875545-0b0cb8b7795b",
  oldDelhiMarket: "photo-1760782065835-a6a5e06509c3",
  raftingGanga: "photo-1650551823793-6e358b9d74a4",
  raftingRiver: "photo-1718431108073-7f61fb5dfefb",
  paragliding: "photo-1769963608832-cc25836772e1",
  paraglidingSky: "photo-1769963608209-de44dbed19db",
  camelSilhouette: "photo-1611676152149-fdc1ca3584e9",
  camelSunset: "photo-1700756102943-fa388b2ed119",
  campNight: "photo-1639922957725-0c6ffd44a078",
  campSnow: "photo-1637419980533-1119de04312f",
  groupWalk: "photo-1790157992652-349fc8077f99",
  friendsStreet: "photo-1785701686306-2d5d9324e07b",
  solangSki: "photo-1676700118330-0bac2455c033",
  snowSlope: "photo-1648045863469-fc10fb97a76a",
  journalMap: "photo-1497302347632-904729bc24aa",
  mountainDrive: "photo-1641449825623-841ea8cefee1",
  groupJeep: "photo-1680759112815-5a8aae840c65",
};

export function waLinkFor(number: string, message: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export const WA_MESSAGES = {
  general: "Hello ROAMRAHI, I would like to plan a trip. Please share the details.",
  circle:
    "Hello ROAMRAHI, I am interested in joining a Travel Circle group trip. Please share the upcoming departures, itinerary, price and joining details.",
  destination: (name: string) =>
    `Hello ROAMRAHI, I am interested in ${name}. Please share the available dates, itinerary, package price, inclusions and booking details.`,
  activity: (name: string, location: string) =>
    `Hello ROAMRAHI, I am interested in ${name} (${location}). Please share the availability, duration, price, safety requirements and booking details.`,
  expert: "Hello ROAMRAHI, I am not sure where to go. Please help me plan a trip.",
};
