import { IMAGES, img } from "./site";
import type { Region } from "./types";

export interface RegionInfo {
  key: Region;
  name: string;
  nameHi: string;
  path: string;
  tagline: string;
  taglineHi: string;
  intro: string;
  introHi: string;
  image: string;
  places: string[];
  bestTime: string;
}

export const REGIONS: Record<Region, RegionInfo> = {
  uttarakhand: {
    key: "uttarakhand",
    name: "Uttarakhand",
    nameHi: "उत्तराखंड",
    path: "/uttarakhand-tours",
    tagline: "Devbhoomi — the Land of Gods",
    taglineHi: "देवभूमि — देवताओं की भूमि",
    intro:
      "Sacred Char Dham shrines, snow treks, the yoga capital Rishikesh and the lake towns of Kumaon. Uttarakhand blends spirituality with Himalayan adventure.",
    introHi:
      "पवित्र चार धाम, बर्फीले ट्रेक, योग नगरी ऋषिकेश और कुमाऊँ की झीलें — उत्तराखंड में आध्यात्म और हिमालयी रोमांच दोनों हैं।",
    image: img(IMAGES.snowTrek, 1600),
    places: ["Kedarnath", "Badrinath", "Rishikesh", "Mussoorie", "Nainital", "Auli", "Jim Corbett"],
    bestTime: "March – June, September – November",
  },
  himachal: {
    key: "himachal",
    name: "Himachal Pradesh",
    nameHi: "हिमाचल प्रदेश",
    path: "/himachal-tours",
    tagline: "Snow peaks, apple valleys & monasteries",
    taglineHi: "बर्फीली चोटियाँ, सेब की घाटियाँ और मठ",
    intro:
      "From Manali's Solang valley to the cold desert of Spiti and the colonial charm of Shimla, Himachal is India's favourite mountain getaway.",
    introHi:
      "मनाली की सोलंग घाटी से स्पीति के ठंडे रेगिस्तान और शिमला की औपनिवेशिक रौनक तक — हिमाचल भारत का पसंदीदा पहाड़ी सफ़र है।",
    image: img(IMAGES.manali, 1600),
    places: ["Manali", "Shimla", "Kasol", "Spiti", "Dharamshala", "Dalhousie", "Kullu"],
    bestTime: "March – June, October – February for snow",
  },
  rajasthan: {
    key: "rajasthan",
    name: "Rajasthan",
    nameHi: "राजस्थान",
    path: "/rajasthan-tours",
    tagline: "Forts, palaces & golden dunes",
    taglineHi: "किले, महल और सुनहरे टीले",
    intro:
      "Royal palaces of Jaipur and Udaipur, the blue lanes of Jodhpur and camel safaris in the Thar desert of Jaisalmer. Rajasthan is history you can walk through.",
    introHi:
      "जयपुर और उदयपुर के शाही महल, जोधपुर की नीली गलियाँ और जैसलमेर के थार रेगिस्तान में ऊँट सफ़ारी — राजस्थान जीवंत इतिहास है।",
    image: img(IMAGES.amerFort, 1600),
    places: ["Jaipur", "Udaipur", "Jodhpur", "Jaisalmer", "Pushkar", "Mount Abu", "Ranthambore"],
    bestTime: "October – March",
  },
};

export const REGION_LIST = Object.values(REGIONS);
