import { L } from "./Providers";
import { CalendarIcon, CarIcon, HeadsetIcon, InfoIcon, LeafIcon, RupeeIcon, ShieldIcon, UsersIcon } from "./Icons";

const WHY = [
  { icon: UsersIcon, en: "Local experts", hi: "स्थानीय विशेषज्ञ", d: "Our team is born and raised in the mountains and deserts we sell.", dh: "हमारी टीम उन्हीं पहाड़ों और रेगिस्तानों में पली-बढ़ी है।" },
  { icon: RupeeIcon, en: "Best price, no hidden cost", hi: "सर्वोत्तम कीमत, कोई छुपा शुल्क नहीं", d: "Transparent quotes with every inclusion listed upfront.", dh: "हर शामिल चीज़ पहले से स्पष्ट बताई जाती है।" },
  { icon: ShieldIcon, en: "Safe & verified", hi: "सुरक्षित और सत्यापित", d: "Registered operator, verified hotels and experienced hill drivers.", dh: "पंजीकृत ऑपरेटर, सत्यापित होटल और अनुभवी पहाड़ी ड्राइवर।" },
  { icon: HeadsetIcon, en: "24×7 trip support", hi: "24×7 सहायता", d: "A real person on call from pickup to drop.", dh: "पिकअप से ड्रॉप तक हर समय सहायता।" },
  { icon: CarIcon, en: "Private vehicles", hi: "निजी वाहन", d: "Clean, sanitised cabs — no shared transfers unless you want them.", dh: "साफ़-सुथरी निजी गाड़ियाँ।" },
  { icon: LeafIcon, en: "Responsible travel", hi: "ज़िम्मेदार पर्यटन", d: "We support local homestays and leave-no-trace treks.", dh: "हम स्थानीय होमस्टे और स्वच्छ ट्रेक का समर्थन करते हैं।" },
];

const INFO = [
  { icon: CalendarIcon, en: "Best time to visit", hi: "घूमने का सही समय", d: "Hills: March–June & Sept–Nov. Snow: Dec–Feb. Rajasthan: Oct–March. Avoid hill travel in peak monsoon (July–Aug).", dh: "पहाड़: मार्च–जून व सितंबर–नवंबर। बर्फ: दिसंबर–फरवरी। राजस्थान: अक्टूबर–मार्च। जुलाई–अगस्त में पहाड़ी यात्रा से बचें।" },
  { icon: ShieldIcon, en: "Char Dham registration", hi: "चार धाम पंजीकरण", d: "Biometric/online registration with Uttarakhand Tourism is mandatory for every pilgrim. We help you complete it.", dh: "हर श्रद्धालु के लिए उत्तराखंड पर्यटन में पंजीकरण अनिवार्य है। हम इसमें आपकी मदद करते हैं।" },
  { icon: InfoIcon, en: "ID & permits", hi: "पहचान पत्र और परमिट", d: "Carry a government photo ID. Spiti, Rohtang and some border areas need permits — arranged by us in advance.", dh: "सरकारी फोटो पहचान पत्र साथ रखें। स्पीति, रोहतांग आदि के परमिट हम पहले से बनवाते हैं।" },
  { icon: HeadsetIcon, en: "Health at altitude", hi: "ऊँचाई पर स्वास्थ्य", d: "Kedarnath, Spiti & treks go above 3,500 m. Consult a doctor if you have heart or breathing conditions.", dh: "केदारनाथ, स्पीति और ट्रेक 3,500 मी. से ऊपर हैं। हृदय या साँस की समस्या हो तो डॉक्टर से सलाह लें।" },
];

export function WhyChooseUs() {
  return (
    <div className="grid grid-3">
      {WHY.map(({ icon: Icon, ...w }) => (
        <div className="feature" key={w.en}>
          <div className="feature-icon"><Icon size={26} /></div>
          <h3><L en={w.en} hi={w.hi} /></h3>
          <p><L en={w.d} hi={w.dh} /></p>
        </div>
      ))}
    </div>
  );
}

export function TravelInfo() {
  return (
    <div className="info-grid">
      {INFO.map(({ icon: Icon, ...i }) => (
        <div className="info-item" key={i.en}>
          <Icon size={24} />
          <div>
            <h3><L en={i.en} hi={i.hi} /></h3>
            <p><L en={i.d} hi={i.dh} /></p>
          </div>
        </div>
      ))}
    </div>
  );
}
