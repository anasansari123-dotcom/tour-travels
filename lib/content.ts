import { IMAGES, img } from "./site";
import type { Faq } from "./types";

/* ---------------- Activities (brief Part 7) ----------------
 * Activities are arranged only through suitable operators, with availability and safety
 * confirmed before they are offered. Price is always "on enquiry" until confirmed.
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
  /** Age, weight, health or fitness limits, where applicable. */
  restrictions: string;
  image: string;
}

export const ACTIVITIES: Activity[] = [
  {
    slug: "river-rafting", name: "River Rafting", nameHi: "रिवर राफ्टिंग", location: "Rishikesh", icon: "waves",
    duration: "About 2–4 hours, depending on the stretch", season: "Usually September – June; stops during the monsoon",
    safety: ["Run by a licensed rafting operator with trained guides", "Life jacket and helmet must be worn", "Follow the guide's briefing at all times"],
    restrictions: "Minimum age and health rules are set by the operator (usually 14+ for longer stretches). Not advised during pregnancy or for serious heart, back or epilepsy conditions.",
    image: img(IMAGES.raftingGanga),
  },
  {
    slug: "paragliding", name: "Paragliding", nameHi: "पैराग्लाइडिंग", location: "Manali / Solang", icon: "wind",
    duration: "Flight of about 5–20 minutes (plus waiting and transfer time)", season: "Mainly March – June and September – November, weather permitting",
    safety: ["Tandem flight with a trained pilot of the operator", "Flights are stopped in bad weather or strong wind", "Wear closed shoes and secure loose items"],
    restrictions: "Weight and age limits apply as per the operator. Not suitable during pregnancy or with recent injuries, heart or back problems.",
    image: img(IMAGES.paragliding),
  },
  {
    slug: "camel-safari", name: "Camel Safari", nameHi: "ऊँट सफ़ारी", location: "Jaisalmer (Sam / Khuri dunes)", icon: "camel",
    duration: "30 minutes to half a day", season: "October – March (very hot in summer)",
    safety: ["Ride with the camel handler", "Hold on while the camel stands up and sits down", "Carry water, sun protection and a scarf for sand"],
    restrictions: "Small children ride with an adult. Not advised with back problems or during pregnancy.",
    image: img(IMAGES.camelSilhouette),
  },
  {
    slug: "jungle-safari", name: "Jungle Safari", nameHi: "जंगल सफ़ारी", location: "Jim Corbett National Park", icon: "binoculars",
    duration: "About 3–4 hours per safari", season: "Zone-wise; core zones are mostly open mid-November to June. Wildlife sightings are never guaranteed.",
    safety: ["Safari permits are booked through the official forest department system", "Stay inside the vehicle and follow the naturalist", "No loud noise, littering or feeding animals"],
    restrictions: "ID details of every traveller are needed for the permit. Permits are limited and sell out in peak season.",
    image: img(IMAGES.safariJeep),
  },
  {
    slug: "camping", name: "Camping", nameHi: "कैंपिंग", location: "Rishikesh and Uttarakhand", icon: "tent",
    duration: "1–2 nights", season: "Mostly September – June, depending on the site",
    safety: ["Campsites chosen for basic facilities and safe location", "Tent-sharing and washroom details shared before booking", "No camping near the river bank in high water"],
    restrictions: "Suitable for most ages; tell us about elderly travellers or small children so we choose a suitable site.",
    image: img(IMAGES.campNight),
  },
  {
    slug: "trekking", name: "Trekking", nameHi: "ट्रेकिंग", location: "Uttarakhand and Himachal", icon: "mountain",
    duration: "Day hikes to multi-day treks", season: "Mainly March – June and September – November",
    safety: ["Trek led by an experienced local trek leader", "Route may change with weather", "Proper shoes, layers and water are essential"],
    restrictions: "Fitness level depends on the trek and is shared before booking. Not advised for people with heart or breathing conditions at altitude without a doctor's advice.",
    image: img(IMAGES.snowTrek),
  },
  {
    slug: "boating", name: "Boating", nameHi: "नौका विहार", location: "Nainital, Bhimtal and Udaipur", icon: "sailboat",
    duration: "About 30–60 minutes", season: "Most of the year, weather permitting",
    safety: ["Authorised boat operators only", "Wear the life jacket provided"],
    restrictions: "Children must be accompanied by an adult.",
    image: img(IMAGES.nainitalBoats),
  },
  {
    slug: "snow-activities", name: "Snow Activities", nameHi: "स्नो एक्टिविटी", location: "Solang / suitable Himachal destinations", icon: "snowflake",
    duration: "Half day", season: "Roughly December – February, only when there is snow",
    safety: ["Hire proper snow clothing and boots", "Activities depend on snow and road conditions", "Use authorised activity counters only"],
    restrictions: "Some rides have age and weight limits. Snow is never guaranteed on a date.",
    image: img(IMAGES.snowSlope),
  },
  {
    slug: "heritage-walks", name: "Heritage Walks", nameHi: "हेरिटेज वॉक", location: "Delhi and Jaipur", icon: "landmark",
    duration: "About 2–3 hours", season: "October – March is most comfortable (early mornings in summer)",
    safety: ["Comfortable shoes, water and a cap", "Keep valuables safe in crowded markets"],
    restrictions: "Involves walking on uneven surfaces; tell us about senior travellers so we can adjust the route.",
    image: img(IMAGES.oldDelhiMarket),
  },
  {
    slug: "food-experiences", name: "Local Food Experiences", nameHi: "लोकल फ़ूड एक्सपीरियंस", location: "Delhi, Jaipur and other cities", icon: "coffee",
    duration: "About 2–3 hours", season: "All year",
    safety: ["Tell us about allergies and dietary needs (Jain, vegetarian, etc.)", "Drink bottled water"],
    restrictions: "Food is paid at the outlet unless included in your quote.",
    image: img(IMAGES.oldDelhiFood),
  },
];

/* ---------------- Delhi Tours (brief Part 5) ---------------- */
export const DELHI_ATTRACTIONS: { group: string; groupHi: string; items: [string, string][] }[] = [
  {
    group: "Historical Attractions", groupHi: "ऐतिहासिक स्थल",
    items: [
      ["Red Fort", "The Mughal fort built by Shah Jahan; a UNESCO World Heritage Site. Closed on Mondays."],
      ["Qutub Minar", "The 12th-century minaret and complex; a UNESCO World Heritage Site."],
      ["Humayun's Tomb", "Mughal garden-tomb and a UNESCO World Heritage Site."],
      ["Purana Qila", "The old fort by the Delhi Zoo, linked with Sher Shah Suri and Humayun."],
      ["Raj Ghat", "The memorial to Mahatma Gandhi on the banks of the Yamuna."],
    ],
  },
  {
    group: "New Delhi Attractions", groupHi: "नई दिल्ली के आकर्षण",
    items: [
      ["India Gate", "The All India War Memorial arch on Kartavya Path."],
      ["Kartavya Path", "The ceremonial boulevard from India Gate towards Rashtrapati Bhavan."],
      ["National War Memorial", "Memorial to soldiers who died for India after Independence, near India Gate."],
      ["Rashtrapati Bhavan", "Seen from outside; visits inside are subject to public access and prior booking rules."],
      ["Parliament House", "Seen from permitted public areas only; subject to access restrictions."],
    ],
  },
  {
    group: "Spiritual & Cultural Attractions", groupHi: "आध्यात्मिक और सांस्कृतिक स्थल",
    items: [
      ["Akshardham", "Swaminarayan Akshardham temple complex. Closed on Mondays; phones and bags are not allowed inside."],
      ["Lotus Temple", "The Bahá'í House of Worship, open to people of all faiths. Closed on Mondays."],
      ["Gurudwara Bangla Sahib", "Historic Sikh gurudwara near Connaught Place, with langar and the sarovar."],
      ["Jama Masjid", "Delhi's great Mughal-era mosque; visitors are not allowed in during prayer times."],
    ],
  },
  {
    group: "Shopping & Lifestyle", groupHi: "शॉपिंग और लाइफ़स्टाइल",
    items: [
      ["Chandni Chowk", "Old Delhi's markets and food lanes; many shops close on Sundays."],
      ["Connaught Place", "Central Delhi's shopping and café district."],
      ["Dilli Haat", "Handicraft and regional food market (small entry ticket)."],
      ["Lodhi Garden", "Green park with 15th–16th century tombs; free entry."],
    ],
  },
];

export interface DelhiTour {
  slug: string;
  name: string;
  nameHi: string;
  duration: string;
  places: string[];
  pickup: string;
  transport: string;
  inclusions: string[];
  exclusions: string[];
  tickets: string;
}

const DELHI_PICKUP = "Delhi, Baghpat, Baraut or Meerut, subject to the package (confirmed in your quote)";
const DELHI_TRANSPORT = "Private car or tempo traveller sized to your group, with driver. Vehicle type confirmed in your quote.";
const DELHI_INCL = ["Transport for the planned route", "Driver allowance, fuel, tolls and parking for the planned route", "Help planning the order of visits"];
const DELHI_EXCL = ["Monument and attraction entry tickets", "Meals and snacks", "Guide, unless added to your quote", "Personal expenses and shopping", "Anything not listed under inclusions"];

/** Delhi Tours packages. No fixed prices until transport, entry fees and operating costs are calculated. */
export const DELHI_TOURS: DelhiTour[] = [
  {
    slug: "full-day-delhi-sightseeing", name: "Full Day Delhi Sightseeing", nameHi: "फ़ुल डे दिल्ली दर्शन",
    duration: "1 day, about 9–10 hours",
    places: ["Red Fort (outside or inside)", "Raj Ghat", "India Gate & Kartavya Path", "Humayun's Tomb", "Lotus Temple (outside view on Mondays)", "Qutub Minar"],
    pickup: DELHI_PICKUP, transport: DELHI_TRANSPORT, inclusions: DELHI_INCL, exclusions: DELHI_EXCL,
    tickets: "Red Fort, Humayun's Tomb and Qutub Minar have ASI entry tickets (online or at the counter). Raj Ghat, India Gate and the Lotus Temple are free. Red Fort and the Lotus Temple are closed on Mondays.",
  },
  {
    slug: "old-delhi-heritage-tour", name: "Old Delhi Heritage Tour", nameHi: "पुरानी दिल्ली हेरिटेज टूर",
    duration: "Half day, about 4–5 hours",
    places: ["Red Fort", "Jama Masjid", "Chandni Chowk", "Raj Ghat"],
    pickup: DELHI_PICKUP, transport: `${DELHI_TRANSPORT} Inside Chandni Chowk lanes you walk or take a cycle-rickshaw (paid locally).`,
    inclusions: DELHI_INCL, exclusions: [...DELHI_EXCL, "Cycle-rickshaw ride"],
    tickets: "Red Fort has an ASI entry ticket and is closed on Mondays. Jama Masjid entry is free, but a camera fee may apply and visitors are not allowed in during prayers. Many Chandni Chowk shops close on Sundays.",
  },
  {
    slug: "new-delhi-sightseeing", name: "New Delhi Sightseeing", nameHi: "नई दिल्ली दर्शन",
    duration: "Half day, about 4–5 hours",
    places: ["India Gate", "Kartavya Path", "National War Memorial", "Rashtrapati Bhavan (outside view, subject to public access)", "Parliament House (outside view, subject to access restrictions)", "Gurudwara Bangla Sahib", "Humayun's Tomb"],
    pickup: DELHI_PICKUP, transport: DELHI_TRANSPORT, inclusions: DELHI_INCL, exclusions: DELHI_EXCL,
    tickets: "India Gate, Kartavya Path, the National War Memorial and Gurudwara Bangla Sahib are free. Humayun's Tomb has an ASI entry ticket. Rashtrapati Bhavan and Parliament House are seen from permitted public areas; inside visits need separate bookings where offered.",
  },
  {
    slug: "spiritual-delhi-tour", name: "Spiritual Delhi Tour", nameHi: "आध्यात्मिक दिल्ली टूर",
    duration: "1 day, about 8–9 hours",
    places: ["Akshardham", "Lotus Temple", "Gurudwara Bangla Sahib", "Jama Masjid"],
    pickup: DELHI_PICKUP, transport: DELHI_TRANSPORT, inclusions: DELHI_INCL, exclusions: DELHI_EXCL,
    tickets: "Akshardham, the Lotus Temple, Bangla Sahib and Jama Masjid are free to enter (Akshardham's exhibitions and water show are ticketed). Akshardham and the Lotus Temple are closed on Mondays; phones and bags are not allowed inside Akshardham. Dress modestly and cover your head at the gurudwara.",
  },
  {
    slug: "delhi-shopping-food", name: "Delhi Shopping & Food Experience", nameHi: "दिल्ली शॉपिंग और फ़ूड एक्सपीरियंस",
    duration: "Half day to full day",
    places: ["Chandni Chowk", "Connaught Place", "Dilli Haat", "Lodhi Garden"],
    pickup: DELHI_PICKUP, transport: DELHI_TRANSPORT, inclusions: DELHI_INCL, exclusions: DELHI_EXCL,
    tickets: "Dilli Haat has a small entry ticket; Lodhi Garden, Connaught Place and Chandni Chowk are free. Food and shopping are paid by you at the outlet. Many Chandni Chowk shops close on Sundays.",
  },
  {
    slug: "customised-delhi-tour", name: "Customised Delhi Tour", nameHi: "कस्टमाइज़्ड दिल्ली टूर",
    duration: "Your choice: half day, full day or two days",
    places: ["Choose any places above, plus Purana Qila, Lodhi Garden, museums or markets"],
    pickup: DELHI_PICKUP, transport: DELHI_TRANSPORT, inclusions: DELHI_INCL, exclusions: DELHI_EXCL,
    tickets: "Entry tickets depend on the places you choose. We tell you which are ticketed and which are closed on your travel day before you confirm.",
  },
];

/* ---------------- Experiences categories ---------------- */
export const EXPERIENCE_CATEGORIES: [string, string][] = [
  ["Destination Holidays", "डेस्टिनेशन हॉलिडे"],
  ["Weekend Getaways", "वीकेंड गेटअवे"],
  ["Family Holidays", "फ़ैमिली हॉलिडे"],
  ["Adventure & Activities", "एडवेंचर और एक्टिविटी"],
  ["Group Departures", "ग्रुप डिपार्चर"],
  ["ROAMRAHI Travel Circle", "रोमराही ट्रैवल सर्कल"],
];

/* ---------------- Why choose ---------------- */
export const WHY_CHOOSE: [string, string][] = [
  ["Yatras, holidays and group trips under one local brand.", "यात्राएँ, छुट्टियाँ और ग्रुप ट्रिप — एक स्थानीय ब्रांड के तहत।"],
  ["Departures planned from Delhi, Baghpat, Baraut and Meerut.", "दिल्ली, बागपत, बड़ौत और मेरठ से रवानगी की योजना।"],
  ["Solo joiner and group travel options through Travel Circle.", "ट्रैवल सर्कल के ज़रिए अकेले जुड़ने और ग्रुप यात्रा के विकल्प।"],
  ["Trips customised to your dates, group and budget.", "आपकी तारीख़, ग्रुप और बजट के हिसाब से यात्रा।"],
  ["Clear inclusions and exclusions before you pay.", "भुगतान से पहले साफ़ बताया जाता है कि क्या शामिल है और क्या नहीं।"],
  ["Dates and prices published only once they are confirmed.", "तारीख़ और कीमत तय होने के बाद ही प्रकाशित की जाती हैं।"],
  ["Personal help on WhatsApp and phone while you plan.", "योजना बनाते समय व्हाट्सऐप और फ़ोन पर व्यक्तिगत मदद।"],
];

/* ---------------- Travel Circle (brief Part 6) ---------------- */
export const CIRCLE_FEATURES: [string, string][] = [
  ["Solo travellers welcome", "अकेले यात्रियों का स्वागत"],
  ["Join a group departure", "ग्रुप डिपार्चर से जुड़ें"],
  ["Meet new people", "नए लोगों से मिलें"],
  ["Group adventures and activities", "ग्रुप एडवेंचर और एक्टिविटी"],
  ["Weekend trips and holidays", "वीकेंड ट्रिप और छुट्टियाँ"],
  ["A trip coordinator with every group departure", "हर ग्रुप यात्रा के साथ ट्रिप कोऑर्डिनेटर"],
];

export const CIRCLE_CATEGORIES: { name: string; nameHi: string; text: string; textHi: string }[] = [
  { name: "Solo Joiner Trips", nameHi: "सोलो जॉइनर ट्रिप", text: "Register on your own and join an organised group departure. You do not need to bring a travel partner.", textHi: "अकेले रजिस्टर करें और एक तय ग्रुप यात्रा से जुड़ें। किसी साथी को लाने की ज़रूरत नहीं।" },
  { name: "Group Trips", nameHi: "ग्रुप ट्रिप", text: "Travel with people you may not have met before, share the activities and the memories along the way.", textHi: "उन लोगों के साथ यात्रा करें जिनसे आप पहले नहीं मिले, साथ में एक्टिविटी करें और यादें बनाएँ।" },
  { name: "Weekend Social Getaways", nameHi: "वीकेंड सोशल गेटअवे", text: "Short group trips to nearby hills and riverside spots for a break from the weekly routine.", textHi: "हफ़्ते की भागदौड़ से ब्रेक के लिए पास के पहाड़ों और नदी किनारे की छोटी ग्रुप यात्राएँ।" },
  { name: "Adventure & Group Experiences", nameHi: "एडवेंचर और ग्रुप एक्सपीरियंस", text: "Trekking, camping, rafting and sightseeing in a group, arranged through suitable operators.", textHi: "ग्रुप में ट्रेकिंग, कैंपिंग, राफ्टिंग और घूमना — उपयुक्त ऑपरेटरों के ज़रिए।" },
  { name: "Community & Special Interest Trips", nameHi: "कम्युनिटी और स्पेशल इंटरेस्ट ट्रिप", text: "Planned trips around shared interests such as photography, nature, heritage and food.", textHi: "फ़ोटोग्राफ़ी, प्रकृति, विरासत और खाने जैसी साझा रुचियों पर आधारित यात्राएँ।" },
];

/** How Travel Circle works (brief Part 6). Written to describe only what ROAMRAHI actually does. */
export const CIRCLE_HOW: { title: string; titleHi: string; text: string; textHi: string }[] = [
  {
    title: "How a solo traveller can join", titleHi: "अकेले यात्री कैसे जुड़ें",
    text: "Fill in the Travel Circle form or message us on WhatsApp with the trip you like. We call or message you to explain the itinerary, price, stay and rules. Your seat is booked once you confirm and pay the advance stated in your quote.",
    textHi: "Travel Circle फ़ॉर्म भरें या पसंद की यात्रा के बारे में व्हाट्सऐप करें। हम आपको कार्यक्रम, कीमत, ठहराव और नियम समझाएँगे। पुष्टि करने और कोटेशन में बताई गई अग्रिम राशि देने पर आपकी सीट बुक होती है।",
  },
  {
    title: "How group departures work", titleHi: "ग्रुप डिपार्चर कैसे काम करते हैं",
    text: "Each departure has fixed dates, a fixed route, a pickup plan and a minimum group size. A trip shows 'Booking Open' only when dates, price, transport and stay are confirmed. If the minimum group size is not reached, we offer another date or a full refund of what you paid us.",
    textHi: "हर यात्रा की तारीख़, रूट, पिकअप और न्यूनतम ग्रुप साइज़ तय होता है। 'बुकिंग खुली' तभी दिखता है जब तारीख़, कीमत, परिवहन और ठहराव तय हों। न्यूनतम संख्या पूरी न होने पर हम दूसरी तारीख़ या आपकी दी गई पूरी राशि वापस करते हैं।",
  },
  {
    title: "Who can participate", titleHi: "कौन भाग ले सकता है",
    text: "Adults aged 18 and above who agree to the group conduct guidelines. Some trips or activities have their own age or fitness limits, which are written on the trip page. Under-18s can travel only with a parent or guardian.",
    textHi: "18 वर्ष या उससे अधिक उम्र के वयस्क जो ग्रुप आचरण नियम मानते हैं। कुछ यात्राओं या एक्टिविटी की अपनी उम्र या फ़िटनेस सीमा होती है, जो ट्रिप पेज पर लिखी होती है। 18 से कम उम्र के लोग केवल माता-पिता या अभिभावक के साथ जा सकते हैं।",
  },
  {
    title: "How the coordinator supports the group", titleHi: "कोऑर्डिनेटर कैसे मदद करता है",
    text: "A ROAMRAHI trip coordinator travels with every group departure. They handle the pickup roll-call, hotel check-ins, timings and daily plan, introduce the group, and are your first contact for any problem during the trip.",
    textHi: "हर ग्रुप यात्रा के साथ रोमराही का एक ट्रिप कोऑर्डिनेटर रहता है। वह पिकअप, होटल चेक-इन, समय और रोज़ का कार्यक्रम संभालता है, ग्रुप का परिचय कराता है और यात्रा में किसी भी समस्या के लिए आपका पहला संपर्क होता है।",
  },
  {
    title: "Room-sharing arrangements", titleHi: "रूम-शेयरिंग व्यवस्था",
    text: "Solo joiners share rooms with travellers of the same gender. Friends or family booking together can share with each other. The sharing (2, 3 or 4 per room) is stated in your quote. A private room is offered only where available, at an extra cost.",
    textHi: "अकेले यात्री समान जेंडर के यात्रियों के साथ कमरा साझा करते हैं। साथ बुक करने वाले दोस्त या परिवार आपस में साझा कर सकते हैं। प्रति कमरा कितने लोग (2, 3 या 4) होंगे, यह कोटेशन में लिखा होता है। अलग कमरा उपलब्धता पर, अतिरिक्त शुल्क के साथ दिया जाता है।",
  },
  {
    title: "Emergency contact arrangements", titleHi: "आपातकालीन संपर्क व्यवस्था",
    text: "Before departure you get the coordinator's mobile number and the ROAMRAHI number (+91 92865 90380). We ask every traveller for one emergency contact. In an emergency the coordinator helps you reach the nearest hospital or police station and informs your emergency contact.",
    textHi: "रवानगी से पहले आपको कोऑर्डिनेटर का मोबाइल नंबर और रोमराही का नंबर (+91 92865 90380) दिया जाता है। हर यात्री से एक आपातकालीन संपर्क लिया जाता है। आपात स्थिति में कोऑर्डिनेटर नज़दीकी अस्पताल या पुलिस स्टेशन तक पहुँचने में मदद करता है और आपके आपातकालीन संपर्क को सूचित करता है।",
  },
];

/** Safety and conduct guidelines. No claims of ID verification, verified vendors or women-only trips. */
export const CIRCLE_SAFETY: [string, string][] = [
  ["Respect every traveller. Harassment, unwanted advances or discrimination of any kind are not tolerated.", "हर यात्री का सम्मान करें। किसी भी तरह का उत्पीड़न, अनचाही हरकत या भेदभाव बर्दाश्त नहीं किया जाएगा।"],
  ["No alcohol or drugs on the bus or in shared rooms, and no smoking in vehicles. Drugs are not allowed at any time.", "बस या साझा कमरों में शराब या नशा नहीं, वाहन में धूम्रपान नहीं। नशीले पदार्थ किसी भी समय अनुमत नहीं।"],
  ["Follow the coordinator's instructions on timings, routes and activities.", "समय, रूट और एक्टिविटी पर कोऑर्डिनेटर के निर्देश मानें।"],
  ["Tell the coordinator before leaving the group, and stay with the group at night.", "ग्रुप से अलग होने से पहले कोऑर्डिनेटर को बताएँ और रात में ग्रुप के साथ रहें।"],
  ["Report any concern to the coordinator or directly to ROAMRAHI on +91 92865 90380, at any time.", "कोई भी चिंता कोऑर्डिनेटर को या सीधे रोमराही को +91 92865 90380 पर कभी भी बताएँ।"],
  ["Anyone who breaks these rules may be asked to leave the trip, without a refund for the unused part.", "नियम तोड़ने वाले को यात्रा छोड़ने के लिए कहा जा सकता है, बचे हिस्से का रिफ़ंड नहीं मिलेगा।"],
  ["Carry a government photo ID. Hotels ask for it at check-in.", "सरकारी फ़ोटो आईडी साथ रखें। होटल चेक-इन पर इसे माँगते हैं।"],
  ["Share any medical condition with us before the trip so we can plan for it.", "कोई भी स्वास्थ्य समस्या यात्रा से पहले बताएँ ताकि हम उसके अनुसार योजना बना सकें।"],
];

/* ---------------- FAQs (brief P0-E) ----------------
 * Answers describe what ROAMRAHI does today (enquiry-based booking, no online payment).
 */
export const FAQS: { topic: string; topicHi: string; items: Faq[] }[] = [
  {
    topic: "Booking & departures", topicHi: "बुकिंग और रवानगी",
    items: [
      { q: "How can I book a trip?", a: "Send an enquiry on WhatsApp (+91 92865 90380), call us, or fill in any form on this website. We share the itinerary, price, inclusions and payment details. Your booking is confirmed once you accept the quote and pay the advance stated in it. There is no online payment on the website at the moment." },
      { q: "Where do ROAMRAHI trips depart from?", a: "Trips are planned to depart from Delhi, Baghpat, Baraut and Meerut. The exact pickup points depend on the trip and are listed on each confirmed departure and in your quote. For private trips we can arrange pickup from your location where possible." },
      { q: "Why are some trip dates announced soon?", a: "We publish dates and prices only after the transport, stay and costs for that departure are confirmed, so you never book on a guess. These trips are listed under Planned Trips – Coming Soon. Register your interest and we will message you when the dates are announced." },
      { q: "Can I customise my trip?", a: "Yes. Use Customise Your Trip and tell us your destination, dates, departure city, number of travellers and budget. We suggest a plan and send a quote you can change before confirming." },
    ],
  },
  {
    topic: "Yatras & family tours", topicHi: "यात्राएँ और परिवार",
    items: [
      { q: "Are trips suitable for senior citizens?", a: "Many yatras and holidays are. Some places involve long walks, steps or hill roads, so please tell us about walking ability, health needs and medicines when you enquire. We will suggest a suitable destination, pace and hotel. We do not provide medical staff on trips." },
      { q: "Do you arrange family tours?", a: "Yes. Families can join a group departure or book a private family trip with their own vehicle and plan, from Delhi, Baghpat, Baraut, Meerut or another pickup we agree on." },
    ],
  },
  {
    topic: "Travel Circle & solo travellers", topicHi: "ट्रैवल सर्कल और अकेले यात्री",
    items: [
      { q: "Can I join Travel Circle alone?", a: "Yes. Travel Circle is made for people who want to travel even when friends are not free. Adults (18+) can join a group departure on their own." },
      { q: "How does solo joining work?", a: "Choose a Travel Circle trip, fill in the form or message us on WhatsApp. We explain the plan, price, room-sharing and group rules. Once you confirm and pay the advance, your seat is booked and you are added to the trip's group for updates before departure." },
      { q: "What is the room-sharing policy?", a: "Solo joiners share rooms with travellers of the same gender. Friends or family booking together can share with each other. The number of people per room (2, 3 or 4) is written in your quote. A private room is available only where the hotel has one, at an extra cost." },
      { q: "Is Travel Circle a dating service?", a: "No. Travel Circle is a group-travel community for exploring destinations with new travel companions. It is not a dating or matchmaking service, and anyone who behaves inappropriately may be asked to leave the trip." },
    ],
  },
  {
    topic: "Packages, cancellation & support", topicHi: "पैकेज, रद्दीकरण और सहायता",
    items: [
      { q: "What is included in the package?", a: "It depends on the package. Each confirmed trip and every quote lists its inclusions (for example transport, stay, meals, sightseeing) and exclusions (for example entry tickets, activities, personal expenses). Anything not listed under inclusions is not included." },
      { q: "What is the cancellation and refund policy?", a: "Cancellation charges depend on how many days before departure you cancel: 10% at 30 days or more, 25% at 15–29 days, 50% at 7–14 days and 100% at less than 7 days or no-show. Non-refundable supplier costs (like train tickets or permits) are also deducted. See the Cancellation & Refund Policy page for full details." },
      { q: "Whom should I contact during a trip?", a: "On group departures, contact your trip coordinator first; you get their number before departure. You can also reach ROAMRAHI on +91 92865 90380 (call or WhatsApp). In a medical or police emergency, call 112 first." },
    ],
  },
];
