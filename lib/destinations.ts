import { IMAGES, img } from "./site";
import type { Destination, Faq, ItineraryDay } from "./types";

/*
 * ROAMRAHI destination catalogue (from the website brief, Parts 4, 5 and 7).
 * One-line descriptions are the brief's original lines. Photos are placeholders:
 * replace them from /admin → Destinations with ROAMRAHI's own photos.
 * Pickup, hotel, transport, price and dates are never shown here: they appear only
 * on packages once confirmed.
 */

const YATRA_INFO = [
  "Carry a government photo ID for every traveller.",
  "Dress modestly at temples; some temples do not allow leather items or photography inside.",
  "Darshan timings and crowd levels change on festivals and weekends. We share current timings with your itinerary.",
];
const HILL_INFO = [
  "Carry a government photo ID for every traveller.",
  "Mountain roads can close because of rain, landslides or snow. Itineraries may change for safety.",
  "Keep warm layers even in summer; evenings in the hills are cold.",
];
const CITY_INFO = [
  "Carry a government photo ID for every traveller.",
  "Monuments have their own entry tickets and weekly closing days. We share them with your itinerary.",
];

function faqs(name: string, extra: Faq[] = []): Faq[] {
  return [
    ...extra,
    {
      q: `Where does the ${name} trip start from?`,
      a: "Trips are planned to depart from Delhi, Baghpat, Baraut and Meerut, subject to the package. The exact pickup points are listed on each confirmed departure. Ask us on WhatsApp for the current plan.",
    },
    {
      q: "Can you plan a private or family trip here?",
      a: "Yes. Share your dates, group size and budget through Customise Your Trip or WhatsApp, and we will suggest a suitable plan.",
    },
    {
      q: "What is included in the price?",
      a: "Inclusions and exclusions are listed on every package. Hotels, transport and meals are shown only after they are confirmed for that departure.",
    },
  ];
}

type Seed = Omit<Destination, "travelInfo" | "faqs" | "published" | "vertical"> & {
  travelInfo?: string[];
  faqs?: Faq[];
  published?: boolean;
};

const day = (title: string, desc: string): ItineraryDay => ({ title, desc });

function make(s: Seed & { vertical: Destination["vertical"] }, info: string[]): Destination {
  return { ...s, travelInfo: s.travelInfo ?? info, faqs: faqs(s.name, s.faqs), published: s.published ?? true };
}

const yatra = (s: Seed) => make({ ...s, vertical: "yatras" }, YATRA_INFO);
const hills = (s: Seed) => make({ ...s, vertical: "experiences" }, HILL_INFO);
const city = (s: Seed) => make({ ...s, vertical: "experiences" }, CITY_INFO);

const RAJ = { group: "Rajasthan", groupHi: "राजस्थान" };
const UK = { group: "Uttarakhand", groupHi: "उत्तराखंड" };
const BAGHPAT = { group: "Baghpat – Spiritual & Heritage", groupHi: "बागपत – आध्यात्मिक और विरासत" };
const OTHER = { group: "Other Spiritual Destinations", groupHi: "अन्य आध्यात्मिक स्थल" };
const RAJ_EXP = { group: "Rajasthan – Royal Experiences", groupHi: "राजस्थान – शाही अनुभव" };
const HP_EXP = { group: "Himachal Pradesh – Mountain Escapes", groupHi: "हिमाचल प्रदेश – पहाड़ी सफ़र" };
const UK_EXP = { group: "Uttarakhand – Nature & Mountains", groupHi: "उत्तराखंड – प्रकृति और पहाड़" };
const DELHI = { group: "Delhi – The Capital Experience", groupHi: "दिल्ली – राजधानी का अनुभव" };

export const DEFAULT_DESTINATIONS: Destination[] = [
  /* ---------------- ROAMRAHI YATRAS ---------------- */
  yatra({
    slug: "khatu-shyam-ji", name: "Khatu Shyam Ji", nameHi: "खाटू श्याम जी", ...RAJ,
    oneLine: "Seek blessings at the sacred temple of Shyam Baba and experience the devotion of Khatu Dham.",
    oneLineHi: "श्याम बाबा के पावन मंदिर में आशीर्वाद लें और खाटू धाम की भक्ति का अनुभव करें।",
    about: "Khatu Shyam Ji in Sikar district, Rajasthan, is one of the most visited temples of North India. Devotees worship Shyam Baba, and the town comes alive during the Phalgun mela and on Ekadashi.",
    aboutHi: "राजस्थान के सीकर ज़िले में स्थित खाटू श्याम जी उत्तर भारत के सबसे अधिक दर्शन किए जाने वाले मंदिरों में से एक है। फाल्गुन मेले और एकादशी पर यहाँ विशेष रौनक रहती है।",
    attractions: ["Shri Khatu Shyam Ji Temple", "Shyam Kund", "Shyam Bagichi", "Evening aarti"],
    bestTime: "October – March; Phalgun mela (Feb–March) is the busiest time",
    duration: "2 days / 1 night (often combined with Salasar Balaji)",
    itinerary: [day("Travel to Khatu", "Depart early, reach Khatu, check in and attend the evening aarti."), day("Darshan and return", "Morning darshan, visit Shyam Kund, return journey (or continue to Salasar Balaji).")],
    image: img(IMAGES.ghats),
  }),
  yatra({
    slug: "salasar-balaji", name: "Salasar Balaji", nameHi: "सालासर बालाजी", ...RAJ,
    oneLine: "Visit the revered Hanuman temple and experience the spiritual atmosphere of Salasar.",
    oneLineHi: "प्रसिद्ध हनुमान मंदिर के दर्शन करें और सालासर के आध्यात्मिक वातावरण का अनुभव करें।",
    about: "Salasar Balaji in Churu district, Rajasthan, is a famous Hanuman temple. It is often visited on the same journey as Khatu Shyam Ji.",
    aboutHi: "राजस्थान के चूरू ज़िले में स्थित सालासर बालाजी प्रसिद्ध हनुमान मंदिर है। अक्सर इसे खाटू श्याम जी की यात्रा के साथ जोड़ा जाता है।",
    attractions: ["Salasar Balaji Temple", "Anjani Mata Temple", "Mohandas Ji ki Samadhi"],
    bestTime: "October – March; Hanuman Jayanti and Sharad Purnima are busy",
    duration: "2 days / 1 night, or 3 days / 2 nights with Khatu Shyam Ji",
    itinerary: [day("Travel to Salasar", "Depart early and reach Salasar, check in, evening darshan."), day("Darshan and return", "Morning darshan, Anjani Mata Temple, return journey.")],
    image: img(IMAGES.ghats),
  }),
  yatra({
    slug: "kainchi-dham", name: "Kainchi Dham", nameHi: "कैंची धाम", ...UK,
    oneLine: "Discover the peaceful Neem Karoli Baba Ashram surrounded by the beautiful Kumaon hills.",
    oneLineHi: "कुमाऊँ की सुंदर पहाड़ियों से घिरे नीम करोली बाबा आश्रम की शांति का अनुभव करें।",
    about: "Kainchi Dham, on the Nainital–Almora road beside the Shipra river, is the ashram of Neem Karoli Baba. The foundation day on 15 June draws very large crowds.",
    aboutHi: "नैनीताल–अल्मोड़ा मार्ग पर शिप्रा नदी के किनारे स्थित कैंची धाम नीम करोली बाबा का आश्रम है। 15 जून के स्थापना दिवस पर यहाँ बहुत भीड़ होती है।",
    attractions: ["Neem Karoli Baba Ashram", "Hanuman Temple at the ashram", "Nainital (about 1 hour)", "Bhowali fruit market"],
    bestTime: "March – June and September – November",
    duration: "3 days / 2 nights (with Nainital or Mukteshwar)",
    itinerary: [day("Travel to Kumaon", "Drive to Bhowali / Nainital and check in."), day("Kainchi Dham darshan", "Morning visit to the ashram, afternoon in Nainital."), day("Return", "Return journey to the plains.")],
    image: img(IMAGES.meadow),
  }),
  yatra({
    slug: "golu-devta-temple", name: "Golu Devta Temple", nameHi: "गोलू देवता मंदिर", ...UK,
    oneLine: "Visit the revered temple of Golu Devta, known for its unique traditions and deep-rooted faith.",
    oneLineHi: "गोलू देवता के प्रसिद्ध मंदिर के दर्शन करें, जो अपनी अनोखी परंपराओं और गहरी आस्था के लिए जाना जाता है।",
    about: "Golu Devta is revered across Kumaon as the god of justice. At the Chitai temple near Almora, devotees tie bells and leave written petitions asking for his help.",
    aboutHi: "गोलू देवता को कुमाऊँ में न्याय के देवता के रूप में पूजा जाता है। अल्मोड़ा के पास चितई मंदिर में भक्त घंटियाँ बाँधते हैं और अर्ज़ियाँ लिखकर चढ़ाते हैं।",
    attractions: ["Chitai Golu Devta Temple", "Thousands of temple bells", "Almora town", "Nearby Jageshwar"],
    bestTime: "March – June and September – November",
    duration: "3–4 days with Almora and Jageshwar",
    itinerary: [day("Travel to Almora", "Drive to Almora and check in."), day("Chitai and Jageshwar", "Morning darshan at Chitai, afternoon at Jageshwar."), day("Return", "Return journey.")],
    image: img(IMAGES.sunsetRange),
  }),
  yatra({
    slug: "jageshwar-temple", name: "Jageshwar Dham", nameHi: "जागेश्वर धाम", ...UK,
    oneLine: "Explore the ancient cluster of Shiva temples surrounded by beautiful deodar forests.",
    oneLineHi: "देवदार के जंगलों से घिरे शिव मंदिरों के प्राचीन समूह के दर्शन करें।",
    about: "Jageshwar, about 35 km from Almora, is a group of more than a hundred old stone temples dedicated to Lord Shiva, set in a valley of deodar trees.",
    aboutHi: "अल्मोड़ा से लगभग 35 किमी दूर जागेश्वर में भगवान शिव के सौ से अधिक प्राचीन पत्थर के मंदिर देवदार की घाटी में स्थित हैं।",
    attractions: ["Jageshwar temple complex", "Dandeshwar temples", "Vriddh Jageshwar", "Archaeological museum"],
    bestTime: "March – June and September – November; Shravan month is busy",
    duration: "3–4 days with Almora",
    itinerary: [day("Travel to Almora", "Drive to Almora."), day("Jageshwar", "Full day at the temple complex and museum."), day("Return", "Return journey.")],
    image: img(IMAGES.meadow),
  }),
  yatra({
    slug: "mukteshwar-temple", name: "Mukteshwar Temple", nameHi: "मुक्तेश्वर मंदिर", ...UK,
    oneLine: "Seek blessings at the historic Shiva temple and enjoy the peaceful Himalayan surroundings.",
    oneLineHi: "ऐतिहासिक शिव मंदिर में आशीर्वाद लें और शांत हिमालयी वातावरण का आनंद लें।",
    about: "Mukteshwar Dham is an old Shiva temple on a hilltop in Nainital district, with wide views of the Himalayan range on clear days.",
    aboutHi: "मुक्तेश्वर धाम नैनीताल ज़िले की एक पहाड़ी पर स्थित प्राचीन शिव मंदिर है। साफ़ मौसम में यहाँ से हिमालय की चोटियाँ दिखती हैं।",
    attractions: ["Mukteshwar Dham", "Chauli ki Jali", "Himalayan viewpoints", "Orchards"],
    bestTime: "March – June and October – December",
    duration: "3 days / 2 nights",
    itinerary: [day("Travel to Mukteshwar", "Drive via Bhowali."), day("Temple and viewpoints", "Morning darshan, Chauli ki Jali."), day("Return", "Return journey.")],
    image: img(IMAGES.heroPeaks),
  }),
  yatra({
    slug: "kasar-devi-temple", name: "Kasar Devi Temple", nameHi: "कसार देवी मंदिर", ...UK,
    oneLine: "Experience spiritual serenity at this famous hilltop temple overlooking the Kumaon valleys.",
    oneLineHi: "कुमाऊँ की घाटियों को निहारते इस प्रसिद्ध पहाड़ी मंदिर में आध्यात्मिक शांति पाएँ।",
    about: "Kasar Devi is a hilltop temple of the Goddess just outside Almora, known for its calm surroundings and valley views.",
    aboutHi: "कसार देवी अल्मोड़ा के पास पहाड़ी पर स्थित देवी का मंदिर है, जो शांत वातावरण और घाटी के दृश्यों के लिए जाना जाता है।",
    attractions: ["Kasar Devi Temple", "Sunset viewpoint", "Almora market"],
    bestTime: "March – June and September – November",
    duration: "3–4 days with Almora",
    itinerary: [day("Travel to Almora", "Drive to Almora."), day("Kasar Devi", "Temple visit and sunset."), day("Return", "Return journey.")],
    image: img(IMAGES.sunsetRange),
  }),
  yatra({
    slug: "trilok-tirth-dham", name: "Trilok Tirth Dham, Bada Gaon", nameHi: "त्रिलोक तीर्थ धाम, बड़ा गाँव", ...BAGHPAT,
    oneLine: "Discover the magnificent Jain pilgrimage destination and its spiritual significance.",
    oneLineHi: "भव्य जैन तीर्थ और उसके आध्यात्मिक महत्व को जानें।",
    about: "Trilok Tirth Dham at Bada Gaon in Baghpat district is a large Jain pilgrimage temple, close to ROAMRAHI's home area. It makes an easy one-day spiritual outing.",
    aboutHi: "बागपत ज़िले के बड़ा गाँव में स्थित त्रिलोक तीर्थ धाम एक विशाल जैन तीर्थ है। यह एक दिन की आसान आध्यात्मिक यात्रा के लिए उपयुक्त है।",
    attractions: ["Trilok Tirth Dham temple", "Bada Gaon Jain temples"],
    bestTime: "All year; October – March is most pleasant",
    duration: "Day trip",
    itinerary: [day("Day visit", "Morning departure, darshan and return the same day.")],
    image: img(IMAGES.ghats),
  }),
  yatra({
    slug: "barnawa", name: "Barnawa – Lakshagriha", nameHi: "बरनावा – लाक्षागृह", ...BAGHPAT,
    oneLine: "The village traditionally identified with Varnavrat and the Lakshagriha of the Mahabharata.",
    oneLineHi: "महाभारत के वारणावत और लाक्षागृह से पारंपरिक रूप से जुड़ा गाँव।",
    about: "Barnawa, near the meeting of the Hindon and Krishna rivers in Baghpat district, is traditionally identified with Varnavrat, where the Mahabharata places the Lakshagriha, the house of lac built to trap the Pandavas. The Lakshagriha mound is a local heritage site and has been excavated by the Archaeological Survey of India.",
    aboutHi: "बागपत ज़िले में हिंडन और कृष्णा नदियों के संगम के पास स्थित बरनावा को पारंपरिक रूप से वारणावत माना जाता है, जहाँ महाभारत के अनुसार पांडवों को फँसाने के लिए लाक्षागृह बनाया गया था। लाक्षागृह टीला एक स्थानीय धरोहर स्थल है, जिसकी भारतीय पुरातत्व सर्वेक्षण ने खुदाई की है।",
    attractions: ["Lakshagriha mound", "Local temples and ashram", "Hindon–Krishna river confluence"],
    bestTime: "October – March",
    duration: "Day trip",
    itinerary: [day("Day visit", "Morning departure, heritage visit and return.")],
    image: img(IMAGES.ghats),
    note: "Corrected: Barnawa is linked with Lakshagriha (Mahabharata). The Luv-Kush / Valmiki Ashram tradition belongs to Balaini, Baghpat. Owner to confirm the wording.",
  }),
  yatra({
    slug: "bageshwar-yatra", name: "Bageshwar", nameHi: "बागेश्वर", ...OTHER,
    oneLine: "Explore the sacred temples and spiritual heritage of the Kumaon region.",
    oneLineHi: "कुमाऊँ क्षेत्र के पवित्र मंदिरों और आध्यात्मिक विरासत को जानें।",
    about: "Bageshwar in Uttarakhand sits where the Saryu and Gomti rivers meet. The Bagnath temple of Lord Shiva stands at the confluence, and the Uttarayani fair is held here in January. (This is Bageshwar in Uttarakhand, not Bageshwar Dham in Madhya Pradesh.)",
    aboutHi: "उत्तराखंड का बागेश्वर सरयू और गोमती नदियों के संगम पर बसा है। यहाँ भगवान शिव का बागनाथ मंदिर है और जनवरी में उत्तरायणी मेला लगता है। (यह उत्तराखंड का बागेश्वर है, मध्य प्रदेश का बागेश्वर धाम नहीं।)",
    attractions: ["Bagnath Temple", "Saryu–Gomti confluence", "Baijnath Temple (nearby)", "Chandika Temple"],
    bestTime: "March – June and September – November; Uttarayani fair in January",
    duration: "4 days / 3 nights",
    itinerary: [day("Travel to Kumaon", "Drive towards Almora."), day("Bageshwar", "Bagnath Temple and the confluence."), day("Baijnath", "Baijnath temple group."), day("Return", "Return journey.")],
    image: img(IMAGES.riverValley),
  }),
  yatra({
    slug: "haridwar", name: "Haridwar", nameHi: "हरिद्वार", ...OTHER,
    oneLine: "Experience the sacred Ganga, Har Ki Pauri and the divine atmosphere of Ganga Aarti.",
    oneLineHi: "पवित्र गंगा, हर की पौड़ी और गंगा आरती के दिव्य वातावरण का अनुभव करें।",
    about: "Haridwar is where the Ganga enters the plains. The evening Ganga Aarti at Har Ki Pauri is one of India's best-known spiritual sights.",
    aboutHi: "हरिद्वार में गंगा मैदानों में प्रवेश करती है। हर की पौड़ी की संध्या गंगा आरती भारत के सबसे प्रसिद्ध आध्यात्मिक दृश्यों में से एक है।",
    attractions: ["Har Ki Pauri and Ganga Aarti", "Mansa Devi Temple", "Chandi Devi Temple", "Daksh Mahadev Temple"],
    bestTime: "All year; October – April is most comfortable",
    duration: "2 days / 1 night, or with Rishikesh",
    itinerary: [day("Haridwar", "Arrive, Ganga snan and evening aarti at Har Ki Pauri."), day("Temples and return", "Mansa Devi and Chandi Devi by ropeway, return.")],
    image: img(IMAGES.ghats),
  }),
  yatra({
    slug: "rishikesh-yatra", name: "Rishikesh", nameHi: "ऋषिकेश", ...OTHER,
    oneLine: "Discover temples, ashrams, sacred ghats and the peaceful atmosphere along the Ganga.",
    oneLineHi: "गंगा किनारे मंदिरों, आश्रमों, पवित्र घाटों और शांत वातावरण का अनुभव करें।",
    about: "Rishikesh, on the banks of the Ganga, is known for its ashrams, ghats and evening aartis, and for Neelkanth Mahadev in the hills nearby.",
    aboutHi: "गंगा के तट पर बसा ऋषिकेश अपने आश्रमों, घाटों और संध्या आरती के लिए प्रसिद्ध है। पास ही पहाड़ों में नीलकंठ महादेव मंदिर है।",
    attractions: ["Triveni Ghat aarti", "Parmarth Niketan aarti", "Neelkanth Mahadev Temple", "Ram Jhula area"],
    bestTime: "September – June",
    duration: "2 days / 1 night, or with Haridwar",
    itinerary: [day("Rishikesh", "Arrive, ghats and evening aarti."), day("Neelkanth and return", "Morning darshan at Neelkanth Mahadev, return.")],
    image: img(IMAGES.riverValley),
  }),
  yatra({
    slug: "mathura-vrindavan", name: "Mathura–Vrindavan", nameHi: "मथुरा–वृंदावन", ...OTHER,
    oneLine: "Explore the sacred land of Shri Krishna through its famous temples and devotional traditions.",
    oneLineHi: "श्री कृष्ण की पावन भूमि को उसके प्रसिद्ध मंदिरों और भक्ति परंपराओं के माध्यम से जानें।",
    about: "Mathura is the birthplace of Shri Krishna and Vrindavan the land of his childhood. Holi and Janmashtami here are celebrated on a grand scale.",
    aboutHi: "मथुरा श्री कृष्ण की जन्मभूमि है और वृंदावन उनकी बाल-लीलाओं की भूमि। यहाँ होली और जन्माष्टमी बड़े उत्सव के साथ मनाई जाती है।",
    attractions: ["Shri Krishna Janmabhoomi", "Banke Bihari Temple", "Prem Mandir", "ISKCON Vrindavan", "Vishram Ghat"],
    bestTime: "October – March; Holi and Janmashtami are very crowded",
    duration: "2 days / 1 night",
    itinerary: [day("Mathura", "Janmabhoomi and Vishram Ghat aarti."), day("Vrindavan", "Banke Bihari, Prem Mandir and ISKCON, return.")],
    image: img(IMAGES.ghats),
  }),
  yatra({
    slug: "ayodhya-dham", name: "Ayodhya Dham", nameHi: "अयोध्या धाम", ...OTHER,
    oneLine: "Experience the spiritual heritage of Ayodhya and visit the sacred Ram Mandir.",
    oneLineHi: "अयोध्या की आध्यात्मिक विरासत का अनुभव करें और पावन राम मंदिर के दर्शन करें।",
    about: "Ayodhya, on the banks of the Saryu, is the birthplace of Shri Ram. Pilgrims visit the Ram Mandir, Hanuman Garhi and the Saryu ghats.",
    aboutHi: "सरयू के तट पर बसी अयोध्या श्री राम की जन्मभूमि है। श्रद्धालु राम मंदिर, हनुमानगढ़ी और सरयू घाटों के दर्शन करते हैं।",
    attractions: ["Shri Ram Janmabhoomi Mandir", "Hanuman Garhi", "Kanak Bhawan", "Saryu aarti at Ram ki Paidi"],
    bestTime: "October – March",
    duration: "3 days / 2 nights",
    itinerary: [day("Travel to Ayodhya", "Overnight or early journey to Ayodhya."), day("Darshan", "Ram Mandir, Hanuman Garhi, Kanak Bhawan, Saryu aarti."), day("Return", "Return journey.")],
    image: img(IMAGES.ghats),
  }),

  /* ---------------- ROAMRAHI EXPERIENCES ---------------- */
  city({
    slug: "udaipur", name: "Udaipur", nameHi: "उदयपुर", ...RAJ_EXP,
    oneLine: "Experience beautiful lakes, royal palaces and the timeless charm of the City of Lakes.",
    oneLineHi: "सुंदर झीलों, शाही महलों और झीलों की नगरी के अनोखे आकर्षण का अनुभव करें।",
    about: "Udaipur, the City of Lakes, is known for the City Palace on Lake Pichola, sunset boat rides and its old havelis.",
    aboutHi: "झीलों की नगरी उदयपुर पिछोला झील पर बने सिटी पैलेस, सूर्यास्त की नाव सवारी और पुरानी हवेलियों के लिए प्रसिद्ध है।",
    attractions: ["City Palace", "Lake Pichola boat ride", "Saheliyon ki Bari", "Fateh Sagar Lake", "Bagore ki Haveli"],
    bestTime: "September – March", duration: "3 days / 2 nights",
    itinerary: [day("Arrive Udaipur", "Check in, evening at Lake Pichola."), day("City sightseeing", "City Palace, Saheliyon ki Bari, Fateh Sagar."), day("Departure", "Morning free, return.")],
    image: img(IMAGES.udaipurPalace),
  }),
  city({
    slug: "jaipur", name: "Jaipur", nameHi: "जयपुर", ...RAJ_EXP,
    oneLine: "Explore the Pink City's magnificent forts, palaces, colourful markets and Rajasthani culture.",
    oneLineHi: "गुलाबी नगरी के भव्य किलों, महलों, रंगीन बाज़ारों और राजस्थानी संस्कृति को जानें।",
    about: "Jaipur, the Pink City, is home to Amer Fort, Hawa Mahal, the City Palace and busy bazaars full of handicrafts.",
    aboutHi: "गुलाबी नगरी जयपुर में आमेर किला, हवा महल, सिटी पैलेस और हस्तशिल्प से भरे बाज़ार हैं।",
    attractions: ["Amer Fort", "Hawa Mahal", "City Palace", "Jantar Mantar", "Nahargarh Fort", "Johari & Bapu Bazaar"],
    bestTime: "October – March", duration: "2 days / 1 night or 3 days / 2 nights",
    itinerary: [day("Forts", "Amer Fort, Jal Mahal, Nahargarh sunset."), day("Old city", "Hawa Mahal, City Palace, Jantar Mantar, bazaars.")],
    image: img(IMAGES.hawaMahal),
  }),
  city({
    slug: "jaisalmer", name: "Jaisalmer", nameHi: "जैसलमेर", ...RAJ_EXP,
    oneLine: "Discover golden sand dunes, desert safaris, historic forts and magical desert nights.",
    oneLineHi: "सुनहरे रेत के टीले, रेगिस्तानी सफ़ारी, ऐतिहासिक किले और जादुई रेगिस्तानी रातों का अनुभव करें।",
    about: "Jaisalmer, the Golden City, rises from the Thar desert around a living fort. Evenings are spent on the dunes at Sam or Khuri.",
    aboutHi: "स्वर्ण नगरी जैसलमेर थार रेगिस्तान में एक जीवंत किले के चारों ओर बसा है। शामें सम या खुरी के टीलों पर बीतती हैं।",
    attractions: ["Jaisalmer Fort (Sonar Qila)", "Patwon ki Haveli", "Gadisar Lake", "Sam Sand Dunes", "Kuldhara"],
    bestTime: "October – February", duration: "3 days / 2 nights",
    itinerary: [day("Arrive Jaisalmer", "Gadisar Lake at sunset."), day("Fort and dunes", "Fort and havelis, evening at the dunes with a desert camp."), day("Departure", "Kuldhara on the way out.")],
    image: img(IMAGES.thar),
  }),
  hills({
    slug: "manali", name: "Manali", nameHi: "मनाली", ...HP_EXP,
    oneLine: "Enjoy scenic mountain valleys, snow-covered landscapes and exciting adventure experiences.",
    oneLineHi: "सुंदर पहाड़ी घाटियों, बर्फ से ढके नज़ारों और रोमांचक एडवेंचर का आनंद लें।",
    about: "Manali in the Kullu valley is a favourite mountain holiday, with Solang valley for snow and adventure, and the Atal Tunnel towards Lahaul.",
    aboutHi: "कुल्लू घाटी का मनाली पसंदीदा पहाड़ी सफ़र है। सोलंग घाटी में बर्फ और एडवेंचर, और अटल टनल से लाहौल की ओर रास्ता।",
    attractions: ["Solang Valley", "Hadimba Temple", "Old Manali", "Atal Tunnel & Sissu", "Mall Road", "Rohtang Pass (permit, seasonal)"],
    bestTime: "March – June; December – February for snow", duration: "4 days / 3 nights",
    itinerary: [day("Arrive Manali", "Overnight journey, check in, Mall Road."), day("Solang & Atal Tunnel", "Snow point and Sissu (weather permitting)."), day("Local sightseeing", "Hadimba Temple, Vashisht, Old Manali."), day("Departure", "Return journey.")],
    image: img(IMAGES.manali),
  }),
  hills({
    slug: "kasol", name: "Kasol", nameHi: "कसोल", ...HP_EXP,
    oneLine: "Escape to the beautiful Parvati Valley, famous for its riverside cafés and mountain trails.",
    oneLineHi: "सुंदर पार्वती घाटी की ओर चलें, जो नदी किनारे कैफ़े और पहाड़ी रास्तों के लिए प्रसिद्ध है।",
    about: "Kasol sits beside the Parvati river, a base for easy walks to Chalal and visits to Manikaran Sahib.",
    aboutHi: "पार्वती नदी के किनारे बसा कसोल चलाल तक आसान पैदल रास्तों और मणिकरण साहिब के दर्शन का आधार है।",
    attractions: ["Parvati riverside", "Chalal village walk", "Manikaran Sahib", "Tosh (seasonal)"],
    bestTime: "March – June and September – November", duration: "3 days / 2 nights",
    itinerary: [day("Arrive Kasol", "Overnight journey, riverside evening."), day("Chalal & Manikaran", "Morning walk to Chalal, Manikaran Sahib."), day("Departure", "Return journey.")],
    image: img(IMAGES.parvatiValley),
  }),
  hills({
    slug: "shimla", name: "Shimla", nameHi: "शिमला", ...HP_EXP,
    oneLine: "Experience colonial charm, pine forests, beautiful viewpoints and the famous Mall Road.",
    oneLineHi: "औपनिवेशिक आकर्षण, चीड़ के जंगल, सुंदर व्यू-पॉइंट और प्रसिद्ध मॉल रोड का अनुभव करें।",
    about: "Shimla, the old summer capital, is known for the Ridge, Mall Road, Jakhu temple and nearby Kufri.",
    aboutHi: "पुरानी ग्रीष्मकालीन राजधानी शिमला रिज, मॉल रोड, जाखू मंदिर और पास के कुफ़री के लिए जाना जाता है।",
    attractions: ["The Ridge & Mall Road", "Jakhu Temple", "Kufri", "Christ Church", "Kalka–Shimla toy train (optional)"],
    bestTime: "March – June; December – January for snow", duration: "3 days / 2 nights",
    itinerary: [day("Arrive Shimla", "Mall Road and the Ridge."), day("Kufri & Jakhu", "Kufri, Jakhu Temple."), day("Departure", "Return journey.")],
    image: img(IMAGES.shimla),
  }),
  hills({
    slug: "almora", name: "Almora", nameHi: "अल्मोड़ा", ...UK_EXP,
    oneLine: "Discover Kumaoni culture, peaceful mountain landscapes and breathtaking Himalayan views.",
    oneLineHi: "कुमाऊँनी संस्कृति, शांत पहाड़ी नज़ारों और हिमालय के मनमोहक दृश्यों को जानें।",
    about: "Almora is a cultural town of Kumaon, a good base for Kasar Devi, Chitai Golu Devta and Jageshwar.",
    aboutHi: "अल्मोड़ा कुमाऊँ का सांस्कृतिक नगर है, जहाँ से कसार देवी, चितई गोलू देवता और जागेश्वर जाना आसान है।",
    attractions: ["Bright End Corner", "Kasar Devi", "Chitai Golu Devta", "Jageshwar", "Lala Bazaar"],
    bestTime: "March – June and September – November", duration: "4 days / 3 nights",
    itinerary: [day("Arrive Almora", "Drive via Kathgodam."), day("Temples", "Chitai and Kasar Devi."), day("Jageshwar", "Day trip."), day("Departure", "Return journey.")],
    image: img(IMAGES.sunsetRange),
  }),
  hills({
    slug: "mukteshwar", name: "Mukteshwar", nameHi: "मुक्तेश्वर", ...UK_EXP,
    oneLine: "Enjoy panoramic mountain views, peaceful surroundings, orchards and relaxing hill stays.",
    oneLineHi: "पहाड़ों के मनोरम दृश्य, शांत वातावरण, बाग़ों और आरामदायक पहाड़ी ठहराव का आनंद लें।",
    about: "Mukteshwar is a quiet hill village with fruit orchards, Himalayan views and the old Mukteshwar Dham.",
    aboutHi: "मुक्तेश्वर फलों के बाग़ों, हिमालय के दृश्यों और प्राचीन मुक्तेश्वर धाम वाला शांत पहाड़ी गाँव है।",
    attractions: ["Mukteshwar Dham", "Chauli ki Jali", "Orchard walks", "Bhalu Gaad waterfall"],
    bestTime: "March – June and October – December", duration: "3 days / 2 nights",
    itinerary: [day("Arrive Mukteshwar", "Check in, sunset."), day("Explore", "Temple, Chauli ki Jali, orchards."), day("Departure", "Return journey.")],
    image: img(IMAGES.heroPeaks),
  }),
  hills({
    slug: "jim-corbett", name: "Jim Corbett National Park", nameHi: "जिम कॉर्बेट नेशनल पार्क", ...UK_EXP,
    oneLine: "Discover wildlife and nature through authorised jungle safari experiences.",
    oneLineHi: "अधिकृत जंगल सफ़ारी से वन्यजीव और प्रकृति को करीब से देखें।",
    about: "Jim Corbett is India's oldest national park. Safaris run in different zones with permits booked through the official forest department system.",
    aboutHi: "जिम कॉर्बेट भारत का सबसे पुराना राष्ट्रीय उद्यान है। सफ़ारी अलग-अलग ज़ोन में आधिकारिक परमिट से होती है।",
    attractions: ["Jeep safari (Bijrani, Jhirna, Dhela and other zones)", "Garjia Devi Temple", "Corbett Falls", "Kosi river"],
    bestTime: "November – June; core zones close in the monsoon", duration: "2 days / 1 night or 3 days / 2 nights",
    itinerary: [day("Arrive Corbett", "Check in, Garjia Temple."), day("Safari", "Morning jeep safari, return.")],
    image: img(IMAGES.corbettTiger),
    faqs: [{ q: "Are wildlife sightings guaranteed?", a: "No. Safaris are in the wild and sightings depend on nature. Safari permits are booked through the official forest department system." }],
  }),
  hills({
    slug: "bageshwar", name: "Bageshwar", nameHi: "बागेश्वर", ...UK_EXP,
    oneLine: "Explore the natural beauty, mountain landscapes and river valleys of Kumaon.",
    oneLineHi: "कुमाऊँ की प्राकृतिक सुंदरता, पहाड़ी नज़ारों और नदी घाटियों को जानें।",
    about: "Bageshwar district in Kumaon has river valleys, the Baijnath temples and the viewpoints of Kausani. (Bageshwar in Uttarakhand, not Bageshwar Dham in Madhya Pradesh.)",
    aboutHi: "कुमाऊँ का बागेश्वर ज़िला नदी घाटियों, बैजनाथ मंदिरों और कौसानी के व्यू-पॉइंट के लिए जाना जाता है।",
    attractions: ["Kausani viewpoints", "Baijnath Temple", "Saryu river valley", "Tea gardens"],
    bestTime: "March – June and September – November", duration: "4 days / 3 nights",
    itinerary: [day("Travel to Kumaon", "Drive towards Almora."), day("Kausani", "Sunrise and tea gardens."), day("Bageshwar & Baijnath", "Temples and river valley."), day("Return", "Return journey.")],
    image: img(IMAGES.snowTrek),
  }),
  hills({
    slug: "mussoorie", name: "Mussoorie", nameHi: "मसूरी", ...UK_EXP,
    oneLine: "Discover the Queen of Hills with scenic viewpoints, waterfalls and beautiful mountain roads.",
    oneLineHi: "पहाड़ों की रानी मसूरी के सुंदर व्यू-पॉइंट, झरनों और पहाड़ी सड़कों का आनंद लें।",
    about: "Mussoorie, the Queen of Hills, is a short drive from Dehradun, with Mall Road, Landour and Kempty Falls.",
    aboutHi: "पहाड़ों की रानी मसूरी देहरादून से थोड़ी दूरी पर है, जहाँ मॉल रोड, लंढौर और केम्प्टी फ़ॉल्स हैं।",
    attractions: ["Mall Road", "Kempty Falls", "Landour", "Gun Hill", "Company Garden"],
    bestTime: "March – June and September – December", duration: "2 days / 1 night",
    itinerary: [day("Arrive Mussoorie", "Mall Road and Gun Hill."), day("Kempty & Landour", "Kempty Falls, Landour, return.")],
    image: img(IMAGES.mussoorie),
  }),
  hills({
    slug: "nainital", name: "Nainital", nameHi: "नैनीताल", ...UK_EXP,
    oneLine: "Enjoy boating, lake views and the charming atmosphere of this famous hill station.",
    oneLineHi: "इस प्रसिद्ध हिल स्टेशन में नौका विहार, झील के नज़ारे और सुहावने माहौल का आनंद लें।",
    about: "Nainital is built around Naini Lake, with boating, the Naina Devi temple and viewpoints over the Kumaon hills.",
    aboutHi: "नैनीताल नैनी झील के चारों ओर बसा है — नौका विहार, नैना देवी मंदिर और कुमाऊँ की पहाड़ियों के व्यू-पॉइंट।",
    attractions: ["Naini Lake boating", "Naina Devi Temple", "Snow View Point", "Tiffin Top", "Bhimtal & Sattal"],
    bestTime: "March – June and September – December", duration: "3 days / 2 nights",
    itinerary: [day("Arrive Nainital", "Mall Road, boating."), day("Lakes", "Bhimtal, Sattal, Naukuchiatal."), day("Departure", "Return (Kainchi Dham on the way).")],
    image: img(IMAGES.nainitalLake),
  }),
  hills({
    slug: "rishikesh", name: "Rishikesh Experiences", nameHi: "ऋषिकेश एक्सपीरियंस", ...UK_EXP,
    oneLine: "Enjoy riverside camping, rafting, nature escapes and adventure activities through authorised operators.",
    oneLineHi: "अधिकृत ऑपरेटरों के साथ नदी किनारे कैंपिंग, राफ्टिंग और एडवेंचर का आनंद लें।",
    about: "Beyond its ashrams, Rishikesh is North India's favourite weekend adventure base: river rafting, riverside camps and cafés.",
    aboutHi: "आश्रमों के अलावा ऋषिकेश उत्तर भारत का पसंदीदा वीकेंड एडवेंचर ठिकाना है — राफ्टिंग, नदी किनारे कैंप और कैफ़े।",
    attractions: ["River rafting (seasonal)", "Riverside camping", "Ganga Aarti", "Cafés", "Waterfall walks"],
    bestTime: "September – June; rafting usually pauses in the monsoon", duration: "2 days / 1 night",
    itinerary: [day("Camp", "Reach camp, evening bonfire and aarti."), day("Rafting", "Morning rafting (optional), return.")],
    image: img(IMAGES.raftingRiver),
  }),
  city({
    slug: "delhi", name: "Delhi Sightseeing", nameHi: "दिल्ली दर्शन", ...DELHI,
    oneLine: "Discover the history, culture, architecture and vibrant spirit of India's capital.",
    oneLineHi: "भारत की राजधानी के इतिहास, संस्कृति, वास्तुकला और जीवंत माहौल को जानें।",
    about: "Discover the history, culture, architecture and vibrant spirit of India's capital through carefully planned sightseeing experiences.",
    attractions: ["Red Fort", "Qutub Minar", "India Gate", "Akshardham", "Chandni Chowk"],
    bestTime: "October – March", duration: "1–2 days",
    itinerary: [day("Delhi sightseeing", "Choose from six Delhi Tours on the Delhi Tours page.")],
    image: img(IMAGES.indiaGate),
    href: "/delhi",
  }),
];

/** Destination names customers can search (brief Part 11-A). */
export const SEARCH_SUGGESTIONS = [
  "Khatu Shyam", "Salasar Balaji", "Kainchi Dham", "Jageshwar", "Haridwar", "Rishikesh", "Mathura–Vrindavan", "Ayodhya",
  "Udaipur", "Jaipur", "Jaisalmer", "Manali", "Kasol", "Shimla", "Almora", "Mukteshwar", "Jim Corbett", "Bageshwar",
  "Mussoorie", "Nainital", "Delhi",
];

export function destinationHref(d: Destination) {
  return d.href ?? `/destinations/${d.slug}`;
}

/** Group destinations by their region heading, keeping catalogue order. */
export function groupDestinations(list: Destination[]) {
  const map = new Map<string, { group: string; groupHi?: string; items: Destination[] }>();
  for (const d of list) {
    if (!map.has(d.group)) map.set(d.group, { group: d.group, groupHi: d.groupHi, items: [] });
    map.get(d.group)!.items.push(d);
  }
  return [...map.values()];
}
