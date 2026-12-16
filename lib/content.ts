import { IMAGES, img } from "./site";
import type { Faq } from "./types";

/* ---------------- Activities (brief Part 8) ----------------
 * The brief says: list activities only after confirming the operator,
 * availability and safety arrangements. Until then each one is shown as
 * "on enquiry" with operator and price marked as confirmed on request.
 */
export interface Activity {
  slug: string;
  name: string;
  nameHi: string;
  location: string;
  icon: "waves" | "wind" | "camel" | "binoculars" | "tent" | "mountain" | "sailboat" | "snowflake" | "landmark" | "coffee";
  duration: string;
  season: string;
  safety: string[];
  image: string;
  /** Set to the operator name once a suitable, authorised operator is confirmed. */
  operator?: string;
  /** Approximate price in ₹, only once confirmed. */
  price?: number;
}

export const ACTIVITIES: Activity[] = [
  { slug: "river-rafting", name: "River Rafting", nameHi: "रिवर राफ्टिंग", location: "Rishikesh", icon: "waves", duration: "2–4 hours (by stretch)", season: "September – June (pauses in monsoon)", safety: ["Authorised operator with certified guides", "Life jacket and helmet compulsory", "Minimum age and health rules apply"], image: img(IMAGES.raftingGanga) },
  { slug: "paragliding", name: "Paragliding", nameHi: "पैराग्लाइडिंग", location: "Manali (Solang)", icon: "wind", duration: "10–20 minutes flight", season: "Mainly March – June and September – November, weather permitting", safety: ["Tandem flight with a licensed pilot", "Weight and health limits apply", "Flights stop in bad weather"], image: img(IMAGES.paragliding) },
  { slug: "camel-safari", name: "Camel Safari", nameHi: "ऊँट सफ़ारी", location: "Jaisalmer", icon: "camel", duration: "30 minutes – half day", season: "October – February", safety: ["Ride with the camel handler", "Carry water and sun protection"], image: img(IMAGES.camelSilhouette) },
  { slug: "jungle-safari", name: "Jungle Safari", nameHi: "जंगल सफ़ारी", location: "Jim Corbett", icon: "binoculars", duration: "3–4 hours per safari", season: "November – June (zone-wise)", safety: ["Official forest department permits", "Stay inside the vehicle", "Follow the naturalist's instructions"], image: img(IMAGES.safariJeep) },
  { slug: "camping", name: "Camping", nameHi: "कैंपिंग", location: "Rishikesh and Uttarakhand", icon: "tent", duration: "1–2 nights", season: "September – June", safety: ["Registered campsites", "Separate tents and washrooms information shared in advance"], image: img(IMAGES.campNight) },
  { slug: "trekking", name: "Trekking", nameHi: "ट्रेकिंग", location: "Uttarakhand and Himachal", icon: "mountain", duration: "Day hikes to multi-day treks", season: "March – June and September – November", safety: ["Experienced trek leader", "Fitness level shared before booking", "Weather-based route changes"], image: img(IMAGES.snowTrek) },
  { slug: "boating", name: "Boating", nameHi: "नौका विहार", location: "Nainital and Udaipur", icon: "sailboat", duration: "30–60 minutes", season: "All year, weather permitting", safety: ["Authorised boat operators", "Life jackets"], image: img(IMAGES.nainitalBoats) },
  { slug: "snow-activities", name: "Snow Activities", nameHi: "स्नो एक्टिविटी", location: "Suitable Himachal destinations", icon: "snowflake", duration: "Half day", season: "December – February, depending on snowfall", safety: ["Proper snow clothing", "Activities depend on snow and road conditions"], image: img(IMAGES.snowSlope) },
  { slug: "heritage-walks", name: "Heritage Walks", nameHi: "हेरिटेज वॉक", location: "Delhi and Jaipur", icon: "landmark", duration: "2–3 hours", season: "October – March (early mornings in summer)", safety: ["Comfortable shoes and water"], image: img(IMAGES.oldDelhiMarket) },
  { slug: "food-experiences", name: "Local Food Experiences", nameHi: "लोकल फ़ूड एक्सपीरियंस", location: "Delhi, Jaipur and other cities", icon: "coffee", duration: "2–3 hours", season: "All year", safety: ["Tell us about allergies and dietary needs"], image: img(IMAGES.oldDelhiFood) },
];

/* ---------------- Delhi (brief Part 7) ---------------- */
export const DELHI_ATTRACTIONS: { group: string; groupHi: string; items: [string, string][] }[] = [
  {
    group: "Historical Attractions", groupHi: "ऐतिहासिक स्थल",
    items: [
      ["Red Fort", "Explore the magnificent Mughal fort and its historical significance."],
      ["Qutub Minar", "Discover the iconic UNESCO World Heritage monument."],
      ["Humayun's Tomb", "Experience beautiful Mughal architecture and historic gardens."],
      ["Purana Qila", "Explore one of Delhi's famous historic forts."],
      ["Raj Ghat", "Visit the memorial dedicated to Mahatma Gandhi."],
    ],
  },
  {
    group: "New Delhi Attractions", groupHi: "नई दिल्ली के आकर्षण",
    items: [
      ["India Gate", "Visit the iconic national war memorial."],
      ["Rashtrapati Bhavan", "Admire the grand Presidential Estate from permitted viewing areas."],
      ["Kartavya Path", "Experience the grand ceremonial boulevard of New Delhi."],
      ["National War Memorial", "Pay tribute to India's fallen soldiers."],
      ["Parliament House", "View the Parliament complex from permitted public areas."],
    ],
  },
  {
    group: "Spiritual & Cultural Attractions", groupHi: "आध्यात्मिक और सांस्कृतिक स्थल",
    items: [
      ["Akshardham Temple", "Discover magnificent architecture and spiritual heritage."],
      ["Lotus Temple", "Experience the peaceful atmosphere of this unique house of worship."],
      ["Gurudwara Bangla Sahib", "Experience serenity, seva and community service."],
      ["Jama Masjid", "Discover one of Delhi's prominent historic mosques."],
    ],
  },
  {
    group: "Shopping & Lifestyle", groupHi: "शॉपिंग और लाइफ़स्टाइल",
    items: [
      ["Chandni Chowk", "Explore Old Delhi's famous markets and food streets."],
      ["Connaught Place", "Enjoy shopping, cafés and the vibrant city atmosphere."],
      ["Dilli Haat", "Discover Indian handicrafts, regional food and cultural traditions."],
      ["Lodhi Garden", "Enjoy a peaceful green escape among historic monuments."],
    ],
  },
];

export const DELHI_TOURS: { name: string; nameHi: string; covers: string }[] = [
  { name: "Full Day Delhi Sightseeing", nameHi: "फ़ुल डे दिल्ली दर्शन", covers: "Red Fort, Raj Ghat, India Gate, Humayun's Tomb, Qutub Minar, Lotus Temple" },
  { name: "Old Delhi Heritage Tour", nameHi: "पुरानी दिल्ली हेरिटेज टूर", covers: "Red Fort, Jama Masjid, Chandni Chowk, Raj Ghat" },
  { name: "New Delhi Sightseeing", nameHi: "नई दिल्ली दर्शन", covers: "India Gate, Kartavya Path, National War Memorial, Rashtrapati Bhavan (outside view), Humayun's Tomb" },
  { name: "Spiritual Delhi Tour", nameHi: "आध्यात्मिक दिल्ली टूर", covers: "Akshardham, Lotus Temple, Gurudwara Bangla Sahib, Jama Masjid" },
  { name: "Delhi Shopping & Food Experience", nameHi: "दिल्ली शॉपिंग और फ़ूड", covers: "Chandni Chowk, Connaught Place, Dilli Haat" },
  { name: "Customised Delhi Tour", nameHi: "कस्टमाइज़्ड दिल्ली टूर", covers: "Choose your own places, timings and pickup" },
];

/* ---------------- Experiences categories (brief Part 1) ---------------- */
export const EXPERIENCE_CATEGORIES: [string, string][] = [
  ["Destination Holidays", "डेस्टिनेशन हॉलिडे"],
  ["Weekend Getaways", "वीकेंड गेटअवे"],
  ["Family Holidays", "फ़ैमिली हॉलिडे"],
  ["Adventure & Activities", "एडवेंचर और एक्टिविटी"],
  ["Group Departures", "ग्रुप डिपार्चर"],
  ["ROAMRAHI Travel Circle", "रोमराही ट्रैवल सर्कल"],
];

/* ---------------- Why choose (brief Part 3, Section 8) ---------------- */
export const WHY_CHOOSE: [string, string][] = [
  ["Two travel verticals under one brand.", "एक ब्रांड के तहत दो यात्रा श्रेणियाँ।"],
  ["Religious and leisure travel options.", "धार्मिक और घूमने-फिरने, दोनों तरह की यात्राएँ।"],
  ["Solo joiner and group travel options.", "अकेले जुड़ने और ग्रुप यात्रा के विकल्प।"],
  ["Local departure enquiries.", "स्थानीय जगहों से रवानगी की जानकारी।"],
  ["Customised travel planning.", "आपके हिसाब से यात्रा की योजना।"],
  ["Clear package inclusions and exclusions.", "पैकेज में क्या शामिल है और क्या नहीं, साफ़-साफ़।"],
  ["Personal assistance during trip planning.", "यात्रा की योजना में व्यक्तिगत सहायता।"],
];

/* ---------------- Travel Circle (brief Part 6) ---------------- */
export const CIRCLE_FEATURES: [string, string][] = [
  ["Solo travellers welcome", "अकेले यात्रियों का स्वागत"],
  ["Join a group departure", "ग्रुप डिपार्चर से जुड़ें"],
  ["Meet new people", "नए लोगों से मिलें"],
  ["Group adventures and activities", "ग्रुप एडवेंचर और एक्टिविटी"],
  ["Weekend trips and holidays", "वीकेंड ट्रिप और छुट्टियाँ"],
  ["Travel with a dedicated trip coordinator", "समर्पित ट्रिप कोऑर्डिनेटर के साथ यात्रा"],
];

export const CIRCLE_CATEGORIES: { name: string; nameHi: string; text: string }[] = [
  { name: "Solo Joiner Trips", nameHi: "सोलो जॉइनर ट्रिप", text: "Register individually and join an organised group departure without needing to bring a travel partner." },
  { name: "Strangers to Friends Group Trips", nameHi: "अजनबी से दोस्त ग्रुप ट्रिप", text: "People who may not know each other before the journey travel together, take part in group activities and share experiences." },
  { name: "Weekend Social Getaways", nameHi: "वीकेंड सोशल गेटअवे", text: "Short group trips for people who want a break from their regular routine and to explore nearby destinations." },
  { name: "Adventure & Group Experiences", nameHi: "एडवेंचर और ग्रुप एक्सपीरियंस", text: "Group adventures such as trekking, camping, rafting and sightseeing through suitable authorised operators." },
  { name: "Community & Special Interest Trips", nameHi: "कम्युनिटी और स्पेशल इंटरेस्ट ट्रिप", text: "Future trips around interests such as photography, nature, heritage, food exploration and outdoor experiences." },
];

export const CIRCLE_SAFETY: [string, string][] = [
  ["Basic participant registration and identity verification as per the trip policy.", "ट्रिप पॉलिसी के अनुसार प्रतिभागी पंजीकरण और पहचान की जाँच।"],
  ["Emergency contact details for every traveller.", "हर यात्री के आपातकालीन संपर्क विवरण।"],
  ["Verified transport and accommodation arrangements.", "जाँची-परखी परिवहन और ठहरने की व्यवस्था।"],
  ["A designated trip coordinator.", "एक निर्धारित ट्रिप कोऑर्डिनेटर।"],
  ["Clear group conduct and anti-harassment guidelines.", "ग्रुप आचरण और उत्पीड़न-विरोधी स्पष्ट नियम।"],
  ["A clear process for reporting safety concerns.", "सुरक्षा संबंधी शिकायत करने का स्पष्ट तरीका।"],
  ["Transparent accommodation and room-sharing arrangements.", "ठहरने और रूम-शेयरिंग की पारदर्शी व्यवस्था।"],
  ["Special attention to women travellers' safety and privacy.", "महिला यात्रियों की सुरक्षा और निजता पर विशेष ध्यान।"],
  ["Clear cancellation and refund conditions.", "रद्दीकरण और धनवापसी की स्पष्ट शर्तें।"],
  ["Insurance information and emergency arrangements, where available.", "जहाँ उपलब्ध हो, बीमा जानकारी और आपातकालीन व्यवस्था।"],
];

/* ---------------- FAQs (brief Part 12) ----------------
 * Answers are written to stay true for Phase 1 (enquiry-based bookings).
 * Update them in this file when policies are finalised.
 */
export const FAQS: { topic: string; topicHi: string; items: Faq[] }[] = [
  {
    topic: "Booking & departures", topicHi: "बुकिंग और रवानगी",
    items: [
      { q: "How do I book a trip?", a: "Send an enquiry on WhatsApp or through any form on this website. We share the itinerary, price and booking steps. There is no online payment on the website at the moment." },
      { q: "Where do trips depart from?", a: "Pickup points are confirmed for each departure and shown on the trip card. Local pickups such as Dhikoli, Baghpat, Baraut, Khekra and Delhi are planned where possible." },
      { q: "Why do some trips say 'Dates announced soon'?", a: "We publish dates, prices and seats only after the trip arrangements are confirmed. Send an enquiry to be told when they are announced." },
      { q: "Can you plan a customised trip?", a: "Yes. Use Customise Your Trip with your dates, group size and budget, and we will suggest a plan." },
    ],
  },
  {
    topic: "Yatras & family tours", topicHi: "यात्राएँ और परिवार",
    items: [
      { q: "Are the religious yatras suitable for elderly family members?", a: "Many are. Tell us about walking ability and health needs when you enquire and we will advise on the right destination and pace." },
      { q: "Do you arrange family tours?", a: "Yes, both as part of group departures and as private family trips." },
    ],
  },
  {
    topic: "Travel Circle & solo travellers", topicHi: "ट्रैवल सर्कल और अकेले यात्री",
    items: [
      { q: "Do I need a travel partner?", a: "No. Travel Circle departures marked 'Open for Solo Joiners' can be joined individually." },
      { q: "How do I join a Travel Circle trip?", a: "Fill in the Travel Circle form or message us on WhatsApp. We share the departure details, participation criteria and joining steps." },
      { q: "How does room-sharing work?", a: "Room-sharing details are listed on each trip. Rooms are normally shared with travellers of the same gender unless you are travelling with your own friends or family." },
      { q: "Is Travel Circle a dating service?", a: "No. Travel Circle is a travel and community experience focused on destinations, friendships and shared memories." },
    ],
  },
  {
    topic: "Hotels, meals & inclusions", topicHi: "होटल, भोजन और शामिल सेवाएँ",
    items: [
      { q: "Which hotels and meals are included?", a: "Hotels, transport and meals are listed on each package once confirmed. Inclusions and exclusions are always shown clearly." },
    ],
  },
  {
    topic: "Cancellation & safety", topicHi: "रद्दीकरण और सुरक्षा",
    items: [
      { q: "What is the cancellation and refund policy?", a: "See our Cancellation & Refund Policy page. Any trip-specific terms are shared with your booking." },
      { q: "What support is there during the trip?", a: "Group departures have a trip coordinator. Emergency contact details and the process for reporting a concern are shared before departure." },
    ],
  },
];
