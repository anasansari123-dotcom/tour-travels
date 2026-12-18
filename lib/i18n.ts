export type Lang = "en" | "hi";

const dict = {
  home: { en: "Home", hi: "होम" },
  yatras: { en: "Yatras", hi: "यात्राएँ" },
  experiences: { en: "Experiences", hi: "एक्सपीरियंस" },
  travelCircle: { en: "Travel Circle", hi: "ट्रैवल सर्कल" },
  upcomingTrips: { en: "Upcoming Trips", hi: "आगामी यात्राएँ" },
  activities: { en: "Activities", hi: "एक्टिविटी" },
  customise: { en: "Customise Your Trip", hi: "अपनी यात्रा बनाएँ" },
  journal: { en: "Travel Journal", hi: "ट्रैवल जर्नल" },
  about: { en: "About Us", hi: "हमारे बारे में" },
  contact: { en: "Contact Us", hi: "संपर्क करें" },
  faq: { en: "FAQs", hi: "सामान्य प्रश्न" },
  delhi: { en: "Delhi Tours", hi: "दिल्ली टूर" },
  enquireNow: { en: "Enquire Now", hi: "पूछताछ करें" },
  whatsappEnquiry: { en: "Enquire on WhatsApp", hi: "व्हाट्सऐप पर पूछें" },
  viewItinerary: { en: "View Itinerary", hi: "यात्रा कार्यक्रम देखें" },
  viewDestination: { en: "View Destination", hi: "गंतव्य देखें" },
  viewAll: { en: "View all", hi: "सभी देखें" },
  perPerson: { en: "per person", hi: "प्रति व्यक्ति" },
  priceOnRequest: { en: "Price on enquiry", hi: "कीमत पूछताछ पर" },
  startingFrom: { en: "Starting from", hi: "शुरुआती कीमत" },
  approxPrice: { en: "approx. · final price on confirmation", hi: "अनुमानित · अंतिम कीमत यात्रा तय होने पर" },
  datesOnlySoon: { en: "Dates will be announced soon.", hi: "तारीख़ जल्द घोषित होंगी।" },
  datesSoon: { en: "Dates and prices will be announced soon.", hi: "तारीख़ और कीमत जल्द घोषित होंगी।" },
  registerInterest: { en: "Register Your Interest", hi: "अपनी रुचि दर्ज करें" },
  planYourTrip: { en: "Plan Your Trip", hi: "अपनी यात्रा प्लान करें" },
  viewDetails: { en: "View Details", hi: "विवरण देखें" },
  confirmedTrips: { en: "Confirmed Departures – Booking Open", hi: "तय यात्राएँ – बुकिंग खुली" },
  plannedTrips: { en: "Planned Trips – Coming Soon", hi: "योजनाबद्ध यात्राएँ – जल्द आ रही हैं" },
  customTrips: { en: "Custom & Private Trips", hi: "कस्टम और प्राइवेट यात्राएँ" },
  nextDeparture: { en: "Next departure", hi: "अगली रवानगी" },
  pickup: { en: "Pickup", hi: "पिकअप" },
  pickupTbc: { en: "To be confirmed", hi: "पुष्टि होना बाकी" },
  seatsLeft: { en: "seats left", hi: "सीटें बाकी" },
  days: { en: "Days", hi: "दिन" },
  nights: { en: "Nights", hi: "रातें" },
  searchTitle: { en: "Where Do You Want to Go?", hi: "आप कहाँ जाना चाहते हैं?" },
  searchPlaceholder: { en: "Search Khatu Shyam, Manali, Jaipur…", hi: "खाटू श्याम, मनाली, जयपुर खोजें…" },
  search: { en: "Search", hi: "खोजें" },
  overview: { en: "Overview", hi: "विवरण" },
  highlights: { en: "Trip highlights", hi: "मुख्य आकर्षण" },
  itinerary: { en: "Day-wise itinerary", hi: "दिन-वार कार्यक्रम" },
  inclusions: { en: "Inclusions", hi: "शामिल है" },
  exclusions: { en: "Exclusions", hi: "शामिल नहीं है" },
  bestTime: { en: "Best time to visit", hi: "घूमने का सही समय" },
  day: { en: "Day", hi: "दिन" },
  formSubmit: { en: "Send Enquiry", hi: "पूछताछ भेजें" },
  formSending: { en: "Sending…", hi: "भेजा जा रहा है…" },
  formSuccess: { en: "Thank you! We have received your enquiry and will contact you soon.", hi: "धन्यवाद! आपकी पूछताछ मिल गई है, हम जल्द संपर्क करेंगे।" },
  formSuccessWa: { en: "For a faster reply, you can also send these details on WhatsApp.", hi: "जल्दी जवाब के लिए यही जानकारी व्हाट्सऐप पर भी भेज सकते हैं।" },
  formError: { en: "Something went wrong. Please try WhatsApp or call us.", hi: "कुछ गड़बड़ हुई। कृपया व्हाट्सऐप या कॉल करें।" },
  quickLinks: { en: "Quick Links", hi: "त्वरित लिंक" },
  policies: { en: "Policies", hi: "नीतियाँ" },
  privacy: { en: "Privacy Policy", hi: "गोपनीयता नीति" },
  terms: { en: "Terms & Conditions", hi: "नियम और शर्तें" },
  refund: { en: "Cancellation & Refund Policy", hi: "रद्दीकरण और धनवापसी नीति" },
  readMore: { en: "Read more", hi: "और पढ़ें" },
  callUs: { en: "Call us", hi: "कॉल करें" },
  emailUs: { en: "Email us", hi: "ईमेल करें" },
  visitUs: { en: "Location", hi: "स्थान" },
  officeHours: { en: "Office hours", hi: "कार्यालय समय" },
  soloWelcome: { en: "Open for Solo Joiners", hi: "अकेले यात्रियों के लिए खुला" },
  talkTo: { en: "Talk to ROAMRAHI", hi: "रोमराही से बात करें" },
} as const;

export type DictKey = keyof typeof dict;

export function translate(key: DictKey, lang: Lang): string {
  return dict[key][lang];
}

export function formatINR(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

export const STATUS_LABEL: Record<string, { en: string; hi: string }> = {
  "booking-open": { en: "Booking Open", hi: "बुकिंग खुली" },
  planned: { en: "Coming Soon", hi: "जल्द आ रहा है" },
  custom: { en: "Custom & Private", hi: "कस्टम और प्राइवेट" },
  "fully-booked": { en: "Fully Booked", hi: "सभी सीटें भरीं" },
  completed: { en: "Trip Completed", hi: "यात्रा पूर्ण" },
};

export const CATEGORY_LABEL: Record<string, { en: string; hi: string }> = {
  yatras: { en: "Yatras", hi: "यात्राएँ" },
  experiences: { en: "Experiences", hi: "एक्सपीरियंस" },
  "travel-circle": { en: "Travel Circle", hi: "ट्रैवल सर्कल" },
};

export const TRIP_TYPE_LABEL: Record<string, { en: string; hi: string }> = {
  group: { en: "Group departure", hi: "ग्रुप डिपार्चर" },
  private: { en: "Private trip", hi: "प्राइवेट ट्रिप" },
  family: { en: "Family trip", hi: "फ़ैमिली ट्रिप" },
};

export function formatDate(iso: string, lang: Lang, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", opts);
}
