/** Field names used by the enquiry forms, with the English label used in emails, WhatsApp and the admin inbox. */
export const ENQUIRY_FIELD_LABELS: Record<string, string> = {
  name: "Name",
  phone: "Mobile",
  email: "Email",
  destination: "Destination / Trip",
  destinationOther: "Destination (other)",
  from: "Departure location",
  fromOther: "Departure location (other)",
  date: "Preferred travel date",
  flexible: "Flexible dates",
  adults: "Adults",
  children: "Children",
  travellers: "Number of travellers",
  budget: "Budget per person",
  tripType: "Trip type",
  joining: "Joining solo or with friends",
  ageGroup: "Age group",
  notes: "Message / special requirements",
};

/** Trip types for Customise Your Trip (brief Part 8). [English, Hindi] */
export const TRIP_TYPES: [string, string][] = [
  ["Spiritual / Pilgrimage", "आध्यात्मिक / तीर्थ यात्रा"],
  ["Family Holiday", "पारिवारिक छुट्टी"],
  ["Hill Station Holiday", "हिल स्टेशन हॉलिडे"],
  ["Weekend Getaway", "वीकेंड गेटअवे"],
  ["Adventure", "एडवेंचर"],
  ["Wildlife & Nature", "वाइल्डलाइफ और प्रकृति"],
  ["Heritage & Cultural Tour", "हेरिटेज और सांस्कृतिक टूर"],
  ["Solo Joiner / Travel Circle", "सोलो जॉइनर / ट्रैवल सर्कल"],
  ["Delhi Sightseeing", "दिल्ली दर्शन"],
  ["Other", "अन्य"],
];

export const BUDGETS: [string, string][] = [
  ["Under ₹5,000", "₹5,000 से कम"],
  ["₹5,000 – ₹10,000", "₹5,000 – ₹10,000"],
  ["₹10,000 – ₹20,000", "₹10,000 – ₹20,000"],
  ["₹20,000 – ₹40,000", "₹20,000 – ₹40,000"],
  ["Above ₹40,000", "₹40,000 से अधिक"],
  ["Not sure yet", "अभी तय नहीं"],
];

export const OTHER = "Other";
export const NOT_DECIDED = "Not Decided Yet";
