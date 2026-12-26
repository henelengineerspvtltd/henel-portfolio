import 'server-only';
import type { Locale } from './config';

/**
 * Hand-crafted SEO overrides (title, description, and optional H1) per route and locale.
 *
 * - English (`en`): CTR-focused titles & descriptions informed by Google Search Console data.
 * - Tamil (`ta`): Bilingual Tamil + English keywords using real everyday search terms
 *   (e.g. இடிதாங்கி / Lightning Arrester, எர்த்திங் / Chemical Earthing, காற்றாலை / Windmill).
 * - Hindi (`hi`): Bilingual Hindi + English keywords using real everyday search terms
 *   (e.g. तड़ित चालक / Lightning Arrester, अर्थिंग / Chemical Earthing, पवनचक्की / Windmill).
 *
 * Server-only so this table never ships to the browser bundle.
 */

export interface SeoEntry {
  title: string;
  description: string;
  h1?: string;
}

type LocalizedSeo = Record<Locale, SeoEntry>;

const SEO: Record<string, LocalizedSeo> = {
  // ─────────────────────────────── Core static pages (10) ───────────────────────────────
  '/': {
    en: {
      title: 'Henel Engineers | Lightning Arrester, Earthing & Windmill Services India',
      description:
        'Est. 1999 in Kanyakumari, Tamil Nadu. Authorised TOPBAS ESE lightning arrester, chemical earthing, Type 1+2 SPD & 24x7 windmill O&M (30+ CMCs) across India. Call +91 94432 82312.',
    },
    ta: {
      title: 'ஹெனல் இன்ஜினியர்ஸ் | இடிதாங்கி (Lightning Arrester), எர்த்திங் & காற்றாலை சேவைகள்',
      description:
        '1999 முதல் கன்னியாகுமரி, தமிழ்நாடு. இடிதாங்கி (TOPBAS ESE Lightning Arrester), கெமிக்கல் எர்த்திங் (Earthing), SPD & 24x7 காற்றாலை பராமரிப்பு (Windmill Maintenance) — இந்தியா முழுவதும். அழைக்க: +91 94432 82312.',
    },
    hi: {
      title: 'हेनेल इंजीनियर्स | तड़ित चालक (Lightning Arrester), अर्थिंग और पवनचक्की रखरखाव',
      description:
        '1999 से तमिलनाडु व पूरे भारत में। तड़ित चालक (TOPBAS ESE Lightning Arrester), केमिकल अर्थिंग (Earthing), SPD और 24x7 पवनचक्की रखरखाव (Windmill Maintenance, 30+ CMCs)। कॉल: +91 94432 82312।',
    },
  },

  '/lightning-protection': {
    en: {
      title: 'Lightning Protection & TOPBAS ESE Arresters India',
      description:
        'Authorised TOPBAS supplier across India: SIRIUS (107 m) & UMBRAECO (51 m) ESE lightning arresters, copper & GI earth rods, CARBOMAXX compound & Type 1+2 SPDs. Est. 1999. +91 94432 82312.',
    },
    ta: {
      title: 'இடிதாங்கி & மின்னல் பாதுகாப்பு (TOPBAS ESE Lightning Arrester) | தமிழ்நாடு',
      description:
        'TOPBAS அங்கீகாரம் பெற்ற விநியோகஸ்தர்: SIRIUS (107m) & UMBRAECO (51m) ESE இடிதாங்கி (Lightning Arrester), காப்பர் & GI எர்த் ராட் (Earthing), CARBOMAXX & Type 1+2 SPD. 1999 முதல். +91 94432 82312.',
      h1: 'இடிதாங்கி & மின்னல் பாதுகாப்பு அமைப்புகள் (Lightning Protection & ESE Arresters)',
    },
    hi: {
      title: 'तड़ित चालक और लाइटनिंग प्रोटेक्शन (TOPBAS ESE Lightning Arrester) | India',
      description:
        'अधिकृत TOPBAS सप्लायर: SIRIUS (107m) और UMBRAECO (51m) ESE तड़ित चालक (Lightning Arrester), कॉपर व GI अर्थ रॉड (Earthing), CARBOMAXX और Type 1+2 SPD — पूरे भारत में। +91 94432 82312।',
      h1: 'तड़ित चालक और लाइटनिंग प्रोटेक्शन सिस्टम (Lightning Protection & ESE Arresters)',
    },
  },

  '/windmill': {
    en: {
      title: 'Windmill Maintenance Tamil Nadu (225 kW–5 MW) | 500+ WTGs, MCR & Crane',
      description:
        '500+ WTGs serviced (225 kW–5 MW) from Aralvaimozhi (Muppandal): COAMC/AOMC, gearbox overhaul, MCR crane team, E-Lab PCB & blade repair for Vestas, NEG Micon, Suzlon, Gamesa & Enercon. +91 94432 82312.',
    },
    ta: {
      title: 'காற்றாலை பராமரிப்பு தமிழ்நாடு (225 kW–5 MW) | 500+ WTGs, MCR & கிரேன்',
      description:
        'ஆரல்வாய்மொழி (முப்பந்தல்) தலைமையகம்: 500+ காற்றாலைகள் (225 kW–5 MW), COAMC/AOMC, கியர்பாக்ஸ், MCR கிரேன் குழு, E-Lab PCB & பிளேடு பழுதுநீக்கம் — Vestas, NEG Micon, Suzlon, Gamesa. +91 94432 82312.',
      h1: 'காற்றாலை இயக்கம் & பராமரிப்பு (Windmill Operation & Maintenance — 225 kW–5 MW)',
    },
    hi: {
      title: 'पवनचक्की रखरखाव तमिलनाडु व भारत (225 kW–5 MW) | 500+ WTGs, MCR व क्रेन',
      description:
        '500+ WTG सेवा (225 kW–5 MW): COAMC/AOMC, गियरबॉक्स ओवरहॉल, इन-हाउस MCR क्रेन टीम, E-Lab PCB और ब्लेड मरम्मत — Vestas, NEG Micon, Suzlon, Gamesa व Enercon के लिए 24x7 सहायता। +91 94432 82312।',
      h1: 'पवनचक्की संचालन और रखरखाव (Windmill Operation & Maintenance — 225 kW–5 MW)',
    },
  },

  '/solar-panel-installation': {
    en: {
      title: 'Solar Panel Installation, Maintenance & Solar Earthing India',
      description:
        'Rooftop & commercial solar panel installation, cleaning, maintenance, plus built-in solar earthing & TOPBAS lightning protection across India. Engineering since 1999. Call +91 94432 82312.',
    },
    ta: {
      title: 'சோலார் பேனல் நிறுவல் & பராமரிப்பு (Solar Panel Installation) | தமிழ்நாடு',
      description:
        'வீடு & வணிக கூரை சோலார் (Rooftop Solar Panel Installation), சோலார் பராமரிப்பு, சுத்தம் மற்றும் சோலார் எர்த்திங் & இடிதாங்கி பாதுகாப்பு — 1999 முதல் பொறியியல் அனுபவம். +91 94432 82312.',
      h1: 'சோலார் பேனல் நிறுவல் & சேவைகள் (Solar Panel Installation & Services)',
    },
    hi: {
      title: 'सोलर पैनल इंस्टॉलेशन और रखरखाव (Solar Panel Installation) | India',
      description:
        'घरों व उद्योगों के लिए रूफ़टॉप सोलर (Rooftop Solar Panel Installation), कमर्शियल सोलर प्लांट, सोलर सफ़ाई और इन-बिल्ट सोलर अर्थिंग व लाइटनिंग प्रोटेक्शन। स्थापना 1999। +91 94432 82312।',
      h1: 'सोलर पैनल इंस्टॉलेशन और सेवाएँ (Solar Panel Installation & Services)',
    },
  },

  '/products-and-services': {
    en: {
      title: 'Lightning Arrester, Earthing Products & Windmill Services',
      description:
        'Full catalogue of TOPBAS ESE lightning arresters, Type 1+2 SPDs, copper & GI earth rods, CARBOMAXX compound, earth pit covers, windmill O&M & solar services across India.',
    },
    ta: {
      title: 'இடிதாங்கி, எர்த்திங் தயாரிப்புகள் & காற்றாலை சேவைகள் (Products & Services)',
      description:
        'TOPBAS ESE இடிதாங்கி (Lightning Arrester), Type 1+2 SPD, காப்பர் & GI எர்த் ராட் (Earth Rod), CARBOMAXX, எர்த் பிட் மூடி, காற்றாலை O&M மற்றும் சோலார் சேவைகள் — இந்தியா முழுவதும்.',
      h1: 'தயாரிப்புகள் & சேவைகள் (Lightning, Earthing & Windmill Services)',
    },
    hi: {
      title: 'तड़ित चालक, अर्थिंग उत्पाद और पवनचक्की सेवाएँ (Products & Services)',
      description:
        'TOPBAS ESE लाइटनिंग अरेस्टर (Lightning Arrester), Type 1+2 SPD, कॉपर व GI अर्थ रॉड, CARBOMAXX कंपाउंड, अर्थ पिट कवर, पवनचक्की O&M और सोलर सेवाएँ — पूरे भारत में।',
      h1: 'उत्पाद और सेवाएँ (Lightning, Earthing & Windmill Services)',
    },
  },

  '/service-areas': {
    en: {
      title: 'Pan-India Service Areas: Lightning, Earthing & Windmill O&M',
      description:
        'Based in Kanyakumari, Tamil Nadu — serving Tamil Nadu, Kerala, Karnataka, Gujarat, Maharashtra, Rajasthan & all of India for lightning arresters, earthing, solar & windmill O&M.',
    },
    ta: {
      title: 'சேவைப் பகுதிகள் (Service Areas) — தமிழ்நாடு, கேரளா & இந்தியா முழுவதும்',
      description:
        'கன்னியாகுமரியை மையமாகக் கொண்டு தமிழ்நாடு, கேரளா, கர்நாடகா மற்றும் இந்தியா முழுவதும் இடிதாங்கி (Lightning Arrester), எர்த்திங் (Earthing), சோலார் & காற்றாலை பராமரிப்பு (Windmill O&M).',
      h1: 'இந்தியா முழுவதும் சேவைப் பகுதிகள் (Service Areas Across India)',
    },
    hi: {
      title: 'सेवा क्षेत्र (Service Areas) — तमिलनाडु, गुजरात, महाराष्ट्र और पूरा भारत',
      description:
        'कन्याकुमारी (तमिलनाडु) से पूरे भारत में तड़ित चालक (Lightning Arrester), अर्थिंग (Earthing), सोलर और पवनचक्की रखरखाव (Windmill O&M) सेवाएँ — 23+ राज्य और प्रमुख शहर।',
      h1: 'पूरे भारत में हमारी सेवाएँ (Service Areas Across India)',
    },
  },

  '/about': {
    en: {
      title: 'About Henel Engineers Pvt. Ltd. — Est. 1999, Kanyakumari',
      description:
        'Incorporated 17 Aug 1999 in Aralvaimozhi, Kanyakumari (CIN U45207TN1999PTC043025). 25+ years in lightning protection (Authorised TOPBAS supplier), 30+ windmill CMCs & solar services.',
    },
    ta: {
      title: 'எங்களைப் பற்றி (About Henel Engineers) — 1999 முதல் கன்னியாகுமரி',
      description:
        '1999 ஆகஸ்ட் 17 அன்று ஆரல்வாய்மொழியில் நிறுவப்பட்டது (CIN U45207TN1999PTC043025). 25+ ஆண்டு அனுபவம்: TOPBAS இடிதாங்கி (Lightning Protection), 30+ காற்றாலை CMC & சோலார் சேவைகள்.',
      h1: 'ஹெனல் இன்ஜினியர்ஸ் பிரைவேட் லிமிடெட் (About Henel Engineers — Est. 1999)',
    },
    hi: {
      title: 'हमारे बारे में (About Henel Engineers) — स्थापना 1999, कन्याकुमारी',
      description:
        '17 अगस्त 1999 को आरलवाइमोझी, तमिलनाडु में स्थापित (CIN U45207TN1999PTC043025)। 25+ वर्ष अनुभव: अधिकृत TOPBAS लाइटनिंग प्रोटेक्शन, 30+ पवनचक्की CMC और सोलर सेवाएँ।',
      h1: 'हेनेल इंजीनियर्स प्रा. लि. (About Henel Engineers — Est. 1999)',
    },
  },

  '/contact': {
    en: {
      title: 'Contact & Free Quote — Lightning Arrester & Windmill Service',
      description:
        'Get a quote for TOPBAS ESE lightning arresters, earthing, SPDs, solar or 24x7 windmill maintenance across India. Call/WhatsApp +91 94432 82312 or +91 94436 92711. Offices in Aralvaimozhi & Marthandam.',
    },
    ta: {
      title: 'தொடர்பு & விலைப்புள்ளி (Contact Quote) — இடிதாங்கி & காற்றாலை சேவை',
      description:
        'இடிதாங்கி விலை (Lightning Arrester Quote), எர்த்திங், SPD, சோலார் & 24x7 காற்றாலை பராமரிப்புக்கு அழைக்கவும்/வாட்ஸ்அப்: +91 94432 82312, +91 94436 92711. ஆரல்வாய்மொழி & மார்த்தாண்டம்.',
      h1: 'தொடர்பு & விலைப்புள்ளி கேட்க (Contact Henel Engineers)',
    },
    hi: {
      title: 'संपर्क और कोटेशन (Contact Quote) — तड़ित चालक और पवनचक्की सेवा',
      description:
        'तड़ित चालक कीमत (Lightning Arrester Quote), अर्थिंग, SPD, सोलर या 24x7 पवनचक्की रखरखाव के लिए कॉल/व्हाट्सऐप करें: +91 94432 82312, +91 94436 92711। तमिलनाडु व पूरा भारत।',
      h1: 'संपर्क करें और कोटेशन माँगें (Contact Henel Engineers)',
    },
  },

  '/faq': {
    en: {
      title: '95+ FAQs & Troubleshooting: Lightning Surge, Electric Shock & Windmill Faults',
      description:
        'Real-world answers for lightning strikes, burnt TV/inverter surges, electric shock from appliances/taps, high earth resistance, windmill gearbox/PCB/blade breakdowns & solar trips. Henel Engineers.',
    },
    ta: {
      title: '95+ கேள்வி-பதில்கள் (FAQ): இடிதாங்கி, ஷாக் பிரச்சனை, எர்த்திங் & காற்றாலை பழுதுகள்',
      description:
        'மின்னலால் டிவி/இன்வெர்ட்டர் எரிந்தால், பிரிட்ஜ்/குழாயில் ஷாக் அடித்தால், எர்த் மின்தடை அதிகமானால் & காற்றாலை கியர்பாக்ஸ்/PCB/பிளேடு பழுதானால் என்ன செய்வது? 95+ தெளிவான பதில்கள் — ஹெனல் இன்ஜினியர்ஸ்.',
      h1: 'கேள்வி-பதில்கள் & பிரச்சனைத் தீர்வுகள் (95+ Lightning, Earthing & Windmill FAQs)',
    },
    hi: {
      title: '95+ प्रश्नोत्तर (FAQ): बिजली गिरना, करंट शॉक, अर्थिंग और पवनचक्की ख़राबी समाधान',
      description:
        'बिजली गिरने से TV/इन्वर्टर जलने, फ़्रिज/नल में करंट आने, ज़्यादा अर्थ पिट प्रतिरोध और विंड टर्बाइन गियरबॉक्स/PCB/ब्लेड ख़राबी पर क्या करें? 95+ व्यावहारिक जवाब — हेनेल इंजीनियर्स।',
      h1: 'प्रश्नोत्तर और समस्या समाधान (95+ Lightning, Earthing & Windmill FAQs)',
    },
  },

  '/guides': {
    en: {
      title: 'Buyer Guides: Lightning Arresters, Earthing & Wind Turbines',
      description:
        'Practical engineering & buyer guides on lightning arrester quantity & cost, ESE vs conventional rods, earth pit resistance values, earth pit covers & wind turbine gearbox repair.',
    },
    ta: {
      title: 'வழிகாட்டிகள் (Buyer Guides) — இடிதாங்கி விலை, எர்த்திங் & காற்றாலை',
      description:
        'இடிதாங்கி எண்ணிக்கை & விலை (Lightning Arrester Cost), ESE vs சாதாரண இடிதாங்கி, எர்த் பிட் மின்தடை (Earth Pit Value) மற்றும் காற்றாலை கியர்பாக்ஸ் பழுதுநீக்க வழிகாட்டிகள்.',
      h1: 'தொழில்நுட்ப வழிகாட்டிகள் (Lightning, Earthing & Windmill Guides)',
    },
    hi: {
      title: 'खरीद गाइड (Buyer Guides) — तड़ित चालक कीमत, अर्थिंग और पवनचक्की',
      description:
        'लाइटनिंग अरेस्टर की संख्या और कीमत (Cost Guide), ESE बनाम कॉपर रॉड, अर्थ पिट प्रतिरोध मान (Earth Pit Value) और विंड टर्बाइन गियरबॉक्स मरम्मत पर व्यावहारिक गाइड।',
      h1: 'तकनीकी और खरीद गाइड (Lightning, Earthing & Windmill Guides)',
    },
  },

  // ─────────────────────────────── Service landing pages (16) ───────────────────────────────
  '/lightning-arrester': {
    en: {
      title: 'Lightning Arrester Supply & Installation India',
      description:
        'Lightning arrester supply & installation for homes, factories, temples & high-rise buildings across India. TOPBAS ESE (51–107 m) & 100 kA copper rods. Est. 1999. +91 94432 82312.',
    },
    ta: {
      title: 'இடிதாங்கி விலை, வகைகள் & நிறுவல் (5m–107m)',
      description:
        'வீடு, தொழிற்சாலை & கோயில்களுக்கு இடிதாங்கி (Edithangi / Lightning Arrester) விலை & நிறுவல்: 5m காப்பர், 51m UMBRAECO & 107m TOPBAS SIRIUS. இலவச விலைப்புள்ளி: +91 94432 82312.',
      h1: 'இடிதாங்கி விலை, வகைகள் & நிறுவல் (Lightning Arrester in India)',
    },
    hi: {
      title: 'तड़ित चालक (Lightning Arrester) रेंज, कीमत व इंस्टॉलेशन',
      description:
        'घर, फ़ैक्ट्री और इमारतों के लिए तड़ित चालक (Tarit Chalak / Lightning Arrester): 5m कॉपर रॉड व 51m–107m TOPBAS ESE की रेंज, कीमत कारक और इंस्टॉलेशन। कॉल: +91 94432 82312।',
      h1: 'तड़ित चालक (Lightning Arrester) रेंज, कीमत और इंस्टॉलेशन',
    },
  },

  '/ese-lightning-arrester': {
    en: {
      title: 'ESE Lightning Arrester — TOPBAS SIRIUS (107 m)',
      description:
        'Authorised India supplier of TOPBAS ESE lightning arresters: SIRIUS (ΔT 60 μs, 107 m radius, 200 kA) & UMBRAECO (51 m, CE). NF C 17-102. Pan-India supply & install. +91 94432 82312.',
    },
    ta: {
      title: 'ESE இடிதாங்கி (TOPBAS SIRIUS ESE Lightning Arrester) — 107m ஆரம்',
      description:
        'அங்கீகாரம் பெற்ற TOPBAS ESE இடிதாங்கி (Early Streamer Emission Lightning Arrester): SIRIUS (107m, ΔT 60 μs, 200 kA) & UMBRAECO (51m). NF C 17-102. இந்தியா முழுவதும் விநியோகம் & நிறுவல்.',
      h1: 'ESE இடிதாங்கி விநியோகம் & நிறுவல் (TOPBAS ESE Lightning Arrester Supplier)',
    },
    hi: {
      title: 'ESE लाइटनिंग अरेस्टर सप्लायर — TOPBAS SIRIUS (107m Radius) | India',
      description:
        'अधिकृत TOPBAS ESE तड़ित चालक (Early Streamer Emission Lightning Arrester): SIRIUS (107m, ΔT 60 μs, 200 kA) और UMBRAECO (51m)। NF C 17-102। पूरे भारत में आपूर्ति और इंस्टॉलेशन।',
      h1: 'ESE लाइटनिंग अरेस्टर सप्लायर और इंस्टॉलर (TOPBAS ESE Lightning Arrester)',
    },
  },

  '/earthing-system': {
    en: {
      title: 'Chemical Earthing Contractor & Earthing Materials Supplier India',
      description:
        'Chemical earthing & earth pit installation across India. Supply of copper bonded (17.2 mm) & GI (48 mm) earth rods, CARBOMAXX compound (10/25 kg) & polyplastic/FRP earth pit covers. +91 94432 82312.',
    },
    ta: {
      title: 'கெமிக்கல் எர்த்திங் & எர்த் பிட் நிறுவல் (Chemical Earthing Contractor)',
      description:
        'வீடு & தொழிற்சாலைகளுக்கு கெமிக்கல் எர்த்திங் (Chemical Earthing) & எர்த் பிட் நிறுவல். காப்பர் & GI எர்த் ராட், CARBOMAXX எர்த்திங் காம்பவுண்ட் & FRP எர்த் பிட் மூடி விநியோகம். +91 94432 82312.',
      h1: 'கெமிக்கல் எர்த்திங் அமைப்பு & பொருட்கள் (Chemical Earthing System & Materials)',
    },
    hi: {
      title: 'केमिकल अर्थिंग और अर्थ पिट इंस्टॉलेशन (Chemical Earthing Contractor) | India',
      description:
        'घर और उद्योगों के लिए केमिकल अर्थिंग (Chemical Earthing) व अर्थ पिट इंस्टॉलेशन। कॉपर बॉन्डेड व GI अर्थ रॉड, CARBOMAXX कंपाउंड और FRP अर्थ पिट कवर सप्लाई। कॉल: +91 94432 82312।',
      h1: 'केमिकल अर्थिंग सिस्टम और अर्थिंग सामग्री (Chemical Earthing Installation)',
    },
  },

  '/surge-protection-device': {
    en: {
      title: 'Type 1 + 2 Surge Protection Device (SPD) Supplier & Install India',
      description:
        'Three-phase Type 1 + 2 (Class B + C) surge protection devices for electrical panels & sensitive equipment. TOPBAS TB7K320T12L (320 VAC, 7 kA Iimp, 30 kA In). Pan-India supply & install.',
    },
    ta: {
      title: 'சர்ஜ் பாதுகாப்புச் சாதனம் — Type 1+2 SPD (Surge Protection Device)',
      description:
        'மின் பேனல்கள் & நுட்பமான சாதனங்களுக்கு Type 1 + 2 (Class B+C) Three-Phase சர்ஜ் பாதுகாப்புச் சாதனம் (TOPBAS TB7K320T12L SPD: 320 VAC, 7 kA Iimp, 30 kA In). விநியோகம் & நிறுவல்.',
      h1: 'சர்ஜ் பாதுகாப்புச் சாதனம் — Type 1 + 2 SPD (Surge Protection Device)',
    },
    hi: {
      title: 'सर्ज प्रोटेक्शन डिवाइस — Type 1 + 2 SPD (Surge Protection Device) | India',
      description:
        'इलेक्ट्रिकल पैनल व उपकरणों के लिए थ्री-फ़ेज़ Type 1 + 2 (Class B+C) सर्ज प्रोटेक्शन डिवाइस (TOPBAS TB7K320T12L SPD: 320 VAC, 7 kA Iimp, 30 kA In)। आपूर्ति और इंस्टॉलेशन।',
      h1: 'सर्ज प्रोटेक्शन डिवाइस — Type 1 + 2 SPD (Supply & Installation)',
    },
  },

  '/solar-lightning-protection-earthing': {
    en: {
      title: 'Solar Earthing & Lightning Arrester for Solar Panels India',
      description:
        'Protect rooftop solar panels & inverters from lightning & surges. ESE & conventional arresters, copper/GI earth rods, CARBOMAXX chemical earthing & SPDs across India. Est. 1999.',
    },
    ta: {
      title: 'சோலார் எர்த்திங் & இடிதாங்கி (Solar Panel Earthing & Lightning Arrester)',
      description:
        'சோலார் பேனல்கள் & இன்வெர்ட்டர்களை மின்னலிலிருந்து பாதுகாக்க ESE இடிதாங்கி (Lightning Arrester for Solar), கெமிக்கல் எர்த்திங் (Solar Earthing) & SPD நிறுவல் — தமிழ்நாடு & இந்தியா முழுவதும்.',
      h1: 'சோலார் பேனல் இடிதாங்கி & எர்த்திங் (Solar Lightning Protection & Earthing)',
    },
    hi: {
      title: 'सोलर अर्थिंग और लाइटनिंग अरेस्टर (Solar Panel Earthing & Lightning Protection)',
      description:
        'रूफ़टॉप सोलर पैनल और इन्वर्टर के लिए ESE तड़ित चालक (Lightning Arrester for Solar), केमिकल अर्थिंग (Solar Earthing) और सर्ज प्रोटेक्शन (SPD) — पूरे भारत में आपूर्ति व इंस्टॉलेशन।',
      h1: 'सोलर पैनल के लिए लाइटनिंग प्रोटेक्शन और अर्थिंग (Solar Earthing & Arrester)',
    },
  },

  '/renewable-energy-services': {
    en: {
      title: 'Renewable Energy Engineering: Wind O&M & Solar Services India',
      description:
        '25+ years in renewable energy from Kanyakumari, Tamil Nadu: 30+ active wind turbine CMCs, gearbox/blade/generator repair, 24x7 breakdown support & solar protection across India.',
    },
    ta: {
      title: 'புதுப்பிக்கத்தக்க ஆற்றல் சேவைகள் (Renewable Energy — Wind O&M & Solar)',
      description:
        'கன்னியாகுமரியிலிருந்து 25+ ஆண்டு அனுபவம்: 30+ நடப்பு காற்றாலை CMC (Windmill O&M), 7+ WTG வகைகள், 24x7 பழுது உதவி மற்றும் சோலார் நிறுவல் & மின்னல் பாதுகாப்பு.',
      h1: 'புதுப்பிக்கத்தக்க ஆற்றல் பொறியியல் சேவைகள் (Renewable Energy Services)',
    },
    hi: {
      title: 'नवीकरणीय ऊर्जा सेवाएँ (Renewable Energy — Wind O&M & Solar) | India',
      description:
        'कन्याकुमारी से 25+ वर्षों का अनुभव: 30+ सक्रिय पवनचक्की CMC (Windmill O&M), 7+ WTG मेक, 24x7 ब्रेकडाउन सहायता और सोलर इंस्टॉलेशन व लाइटनिंग प्रोटेक्शन — पूरे भारत में।',
      h1: 'नवीकरणीय ऊर्जा इंजीनियरिंग सेवाएँ (Renewable Energy Engineering Services)',
    },
  },

  '/windmill-maintenance-contract': {
    en: {
      title: 'Windmill Maintenance Contract (CMC / AMC) — 30+ Active CMCs',
      description:
        'Trusted WTG O&M provider across India: 30+ active windmill CMCs, 25+ years experience, 7+ WTG makes & 24x7 breakdown support. Preventive, corrective & major repairs under one roof. +91 94432 82312.',
    },
    ta: {
      title: 'காற்றாலை பராமரிப்பு ஒப்பந்தம் (Windmill CMC / AMC) — 30+ Active CMCs',
      description:
        'இந்தியா முழுவதும் 30+ நடப்பு காற்றாலை CMC ஒப்பந்தங்கள், 25+ ஆண்டு அனுபவம், 7+ WTG வகைகள் & 24x7 பழுது உதவி. திட்டமிட்ட பராமரிப்பு & பெரிய பழுதுநீக்கம் ஒரே இடத்தில். +91 94432 82312.',
      h1: 'காற்றாலை பராமரிப்பு ஒப்பந்தங்கள் (Windmill Maintenance Contracts — CMC / AMC)',
    },
    hi: {
      title: 'पवनचक्की रखरखाव अनुबंध (Windmill CMC / AMC) — 30+ Active CMCs',
      description:
        'पूरे भारत में 30+ सक्रिय पवनचक्की CMC, 25+ वर्ष अनुभव, 7+ WTG मेक और 24x7 ब्रेकडाउन सहायता। नियमित और सुधारात्मक विंड टर्बाइन रखरखाव (WTG O&M) एक ही छत के नीचे। +91 94432 82312।',
      h1: 'पवनचक्की रखरखाव अनुबंध (Windmill Maintenance Contracts — CMC / AMC)',
    },
  },

  '/wind-turbine-gearbox-repair': {
    en: {
      title: 'Wind Turbine Gearbox Repair & Replacement (225 kW–5 MW)',
      description:
        'Wind turbine gearbox repair, overhaul, maintenance & MCR replacement across India (225 kW–5 MW). 500+ WTGs serviced: Vestas, NEG Micon, Suzlon, Gamesa. 24x7: +91 94432 82312.',
    },
    ta: {
      title: 'காற்றாலை கியர்பாக்ஸ் பழுதுநீக்கம் (225 kW–5 MW)',
      description:
        '500+ WTGs அனுபவம்: 225 kW–5 MW காற்றாலை கியர்பாக்ஸ் பழுதுநீக்கம், பேரிங்/ஷாஃப்ட் மாற்றம், MCR கிரேன் குழு & கோபுரத்திலேயே சர்வீஸ் — Vestas, NEG Micon, Suzlon, Gamesa. +91 94432 82312.',
      h1: 'காற்றாலை கியர்பாக்ஸ் பழுதுநீக்கம் & ஓவர்ஹால் (Wind Turbine Gearbox Repair — 225 kW–5 MW)',
    },
    hi: {
      title: 'विंड टर्बाइन गियरबॉक्स मरम्मत व ओवरहॉल (225 kW–5 MW)',
      description:
        '500+ WTG अनुभव: 225 kW–5 MW पवनचक्की गियरबॉक्स मरम्मत, वर्कशॉप ओवरहॉल, इन-टावर सर्विस और MCR क्रेन टीम — Vestas, NEG Micon, Suzlon, Gamesa व Enercon के लिए। +91 94432 82312।',
      h1: 'विंड टर्बाइन गियरबॉक्स मरम्मत और ओवरहॉल (Wind Turbine Gearbox Repair — 225 kW–5 MW)',
    },
  },

  '/wind-turbine-blade-repair': {
    en: {
      title: 'Wind Turbine Blade Repair & Patching Services India',
      description:
        'On-site wind turbine blade repair, composite patching & lightning damage restoration across India (225 kW–5 MW) with single-blade crane support. 25+ yrs. +91 94432 82312.',
    },
    ta: {
      title: 'காற்றாலை பிளேடு பழுதுநீக்கம் & பேட்சிங் (Blade Repair)',
      description:
        'தளத்திலேயே காற்றாலை பிளேடு பேட்சிங் (Windmill Blade Patching), மின்னல் சேதப் பழுதுநீக்கம் & ரோட்டர் சீரமைப்பு — 25+ ஆண்டு அனுபவம் & 24x7 பழுது உதவி. +91 94432 82312.',
      h1: 'காற்றாலை பிளேடு பழுதுநீக்கம் & பேட்சிங் (Wind Turbine Blade Repair)',
    },
    hi: {
      title: 'विंड टर्बाइन ब्लेड मरम्मत और पैचिंग (Blade Repair)',
      description:
        'साइट पर पवनचक्की ब्लेड पैचिंग (Windmill Blade Patching), बिजली से हुए नुकसान की मरम्मत और रोटर बहाली — 25+ वर्ष अनुभव और 24x7 ब्रेकडाउन सहायता। कॉल: +91 94432 82312।',
      h1: 'विंड टर्बाइन ब्लेड मरम्मत और पैचिंग (Wind Turbine Blade Repair)',
    },
  },

  '/windmill-generator-rewinding': {
    en: {
      title: 'Wind Turbine Generator Repair & Rewinding India',
      description:
        'Wind turbine generator repair, in-nacelle rewinding, slip ring & bearing replacement across India (225 kW–5 MW). Save heavy crane costs & cut downtime. 24x7: +91 94432 82312.',
    },
    ta: {
      title: 'காற்றாலை ஜெனரேட்டர் பழுதுநீக்கம் & ரீவைண்டிங்',
      description:
        'முடிந்தவரை நாசெல்லிலிருந்து இறக்காமல் காற்றாலை ஜெனரேட்டர் பழுதுநீக்கம் & ரீவைண்டிங் (Wind Generator Repair), பேரிங் & ஸ்லீவ் ரிங் மாற்றம். 24x7 உதவி: +91 94432 82312.',
      h1: 'காற்றாலை ஜெனரேட்டர் பழுதுநீக்கம் & ரீவைண்டிங் (Generator Repair & Rewinding)',
    },
    hi: {
      title: 'विंड टर्बाइन जनरेटर मरम्मत और रिवाइंडिंग India',
      description:
        'जहाँ संभव हो नैसेल से उतारे बिना विंड टर्बाइन जनरेटर मरम्मत व रिवाइंडिंग (Wind Generator Repair), बेयरिंग व स्लिप रिंग बदलाव। क्रेन खर्च बचाएँ। +91 94432 82312।',
      h1: 'विंड टर्बाइन जनरेटर मरम्मत और रिवाइंडिंग (Generator Repair & Rewinding)',
    },
  },

  '/wind-turbine-hydraulic-pcb-repair': {
    en: {
      title: 'Wind Turbine Hydraulic Servicing & PCB Repair (Standby PCB)',
      description:
        'Windmill hydraulic pump, brake, pitch cylinder & oil seal servicing, plus control PCB repair with a standby PCB provided to keep your turbine generating. 24x7 India support.',
    },
    ta: {
      title: 'காற்றாலை ஹைட்ராலிக் சர்வீஸ் & PCB பழுதுநீக்கம் (Hydraulic & PCB Repair)',
      description:
        'காற்றாலை ஹைட்ராலிக் யூனிட், பம்ப், பிட்ச் சிலிண்டர், பிரேக் சர்வீஸ் & கட்டுப்பாட்டு PCB பழுதுநீக்கம் — நிறுத்த நேரத்தைக் குறைக்க மாற்று (Standby) PCB வழங்கப்படும். +91 94432 82312.',
      h1: 'காற்றாலை ஹைட்ராலிக் சர்வீஸ் & PCB பழுதுநீக்கம் (Hydraulic & PCB Repair)',
    },
    hi: {
      title: 'पवनचक्की हाइड्रोलिक सर्विसिंग और PCB मरम्मत (Hydraulic & PCB Repair)',
      description:
        'विंड टर्बाइन हाइड्रोलिक यूनिट, पंप, पिच सिलेंडर, ब्रेक सर्विसिंग और कंट्रोल PCB मरम्मत — डाउनटाइम कम करने के लिए स्टैंडबाय (Standby) PCB सुविधा। 24x7 सहायता: +91 94432 82312।',
      h1: 'विंड टर्बाइन हाइड्रोलिक सर्विसिंग और PCB मरम्मत (Hydraulic & PCB Repair)',
    },
  },

  '/windmill-spare-parts': {
    en: {
      title: 'Windmill & Wind Turbine Spare Parts Supplier India',
      description:
        'Multi-brand windmill spare parts across India: gearbox, generator, hydraulic, blade & PCB spares for Vestas, NEG Micon, Suzlon, Gamesa & Enercon + site install. +91 94432 82312.',
    },
    ta: {
      title: 'காற்றாலை உதிரிபாகங்கள் (Windmill Spare Parts India)',
      description:
        'Vestas, NEG Micon, Suzlon, Gamesa & Enercon காற்றாலை உதிரிபாகங்கள் (Windmill Spare Parts): கியர்பாக்ஸ், ஜெனரேட்டர், ஹைட்ராலிக் & PCB பாகங்கள் — தளத்தில் பொருத்தும் சேவையுடன். +91 94432 82312.',
      h1: 'காற்றாலை உதிரிபாகங்கள் விநியோகம் (Windmill Spare Parts Supply)',
    },
    hi: {
      title: 'पवनचक्की स्पेयर पार्ट्स सप्लायर (Windmill Spare Parts)',
      description:
        'Vestas, NEG Micon, Suzlon, Gamesa व Enercon के लिए पवनचक्की स्पेयर पार्ट्स (Wind Turbine Spare Parts): गियरबॉक्स, जनरेटर, हाइड्रोलिक और PCB पुर्ज़े — साइट इंस्टॉलेशन के साथ। +91 94432 82312।',
      h1: 'पवनचक्की स्पेयर पार्ट्स आपूर्ति (Windmill Spare Parts Supply)',
    },
  },

  '/windmill-erection': {
    en: {
      title: 'WTG Erection & Nacelle Installation Services India',
      description:
        'End-to-end erection of wind turbines across India: tower erection, wind turbine nacelle installation services, hub & rotor lifting, heavy crane team & commissioning (225 kW–5 MW). +91 94432 82312.',
    },
    ta: {
      title: 'காற்றாலை நிறுவுதல் & கிரேன் சேவை (WTG / Windmill Erection Services)',
      description:
        'டவர் நிறுவுதல், நாசெல் & ஹப் பொருத்துதல், கனரக கிரேன் ஏற்பாடு மற்றும் கமிஷனிங் (Vestas RRB அனுபவம் உட்பட) — இந்தியா முழுவதும் WTG எரெக்ஷன் சேவைகள். +91 94432 82312.',
      h1: 'காற்றாலை நிறுவுதல் & எரெக்ஷன் (Windmill Erection & Installation)',
    },
    hi: {
      title: 'पवनचक्की इरेक्शन और इंस्टॉलेशन (WTG / Windmill Erection Services) | India',
      description:
        'टावर इरेक्शन, नैसेल व हब इंस्टॉलेशन, हैवी-ड्यूटी क्रेन व्यवस्था और कमीशनिंग (Vestas RRB अनुभव सहित) — पूरे भारत में WTG इरेक्शन सेवाएँ। 25+ वर्ष अनुभव। +91 94432 82312।',
      h1: 'पवनचक्की इरेक्शन और इंस्टॉलेशन (Windmill Erection & Installation)',
    },
  },

  '/wind-turbine-major-component-replacement': {
    en: {
      title: 'Wind Turbine Major Component Replacement (MCR) & Crane Team (225 kW–5 MW)',
      description:
        'Dedicated crane & rigging team for WTG Major Component Replacement (MCR) across Tamil Nadu & India: gearbox, generator, main shaft, rotor & single-blade removal (225 kW–5 MW). 500+ WTGs serviced. +91 94432 82312.',
    },
    ta: {
      title: 'காற்றாலை முக்கிய பாகங்கள் மாற்றம் (WTG MCR) & கனரக கிரேன் சேவை (225 kW–5 MW)',
      description:
        'சொந்த கனரக கிரேன் குழுவுடன் காற்றாலை MCR சேவை: கியர்பாக்ஸ், ஜெனரேட்டர், மெயின் ஷாஃப்ட், ரோட்டர் & ஒற்றை பிளேடு அகற்றுதல் (225 kW–5 MW). முப்பந்தல், உடுமலைப்பேட்டை & இந்தியா முழுவதும். +91 94432 82312.',
      h1: 'காற்றாலை முக்கிய பாகங்கள் மாற்றம் (MCR) & கனரக கிரேன் சேவை',
    },
    hi: {
      title: 'विंड टर्बाइन मेजर कंपोनेंट रिप्लेसमेंट (WTG MCR) और क्रेन टीम (225 kW–5 MW)',
      description:
        'इन-हाउस हैवी क्रेन व रिगिंग टीम के साथ WTG MCR सेवाएँ: गियरबॉक्स, जनरेटर, मेन शाफ़्ट, रोटर और सिंगल-ब्लेड रिमूवल (225 kW–5 MW)। 500+ WTG अनुभव। +91 94432 82312।',
      h1: 'विंड टर्बाइन मेजर कंपोनेंट रिप्लेसमेंट (MCR) और हैवी क्रेन सेवाएँ',
    },
  },

  '/wind-turbine-electronics-lab-pcb-repair': {
    en: {
      title: 'Wind Turbine Electronics Lab (E-Lab): PCB, Control Card & SCR Repair',
      description:
        'Component-level WTG Electronics Lab (E-Lab) repair & standby PCBs: nacelle control cards, SCR thyristor triggers & inverters for Vestas 225 kW, NEG Micon NM 48/82, Gamesa 850 kW, Suzlon & ReGen. +91 94432 82312.',
    },
    ta: {
      title: 'காற்றாலை எலக்ட்ரானிக்ஸ் லேப் (WTG E-Lab) — PCB, கண்ட்ரோல் கார்டு & SCR பழுதுநீக்கம்',
      description:
        'Vestas 225 kW, NEG Micon NM 48/82, Gamesa 850 kW, Suzlon & ReGen காற்றாலை PCB, நாசெல் கண்ட்ரோல் கார்டு, SCR தைரிஸ்டர் & இன்வெர்ட்டர் பழுதுநீக்கம் — மாற்று Standby PCB வசதியுடன். +91 94432 82312.',
      h1: 'காற்றாலை எலக்ட்ரானிக்ஸ் லேப் (E-Lab): PCB & கண்ட்ரோல் கார்டு பழுதுநீக்கம்',
    },
    hi: {
      title: 'विंड टर्बाइन इलेक्ट्रॉनिक्स लैब (WTG E-Lab) — PCB, कंट्रोल कार्ड और SCR मरम्मत',
      description:
        'Vestas 225 kW, NEG Micon NM 48/82, Gamesa 850 kW, Suzlon व ReGen के लिए नैसेल कंट्रोल कार्ड, SCR थायरिस्टर ट्रिगर और इन्वर्टर PCB मरम्मत — स्टैंडबाय PCB सुविधा के साथ। +91 94432 82312।',
      h1: 'विंड टर्बाइन इलेक्ट्रॉनिक्स लैब (E-Lab): PCB और कंट्रोल कार्ड मरम्मत',
    },
  },

  '/multi-brand-wtg-models-serviced': {
    en: {
      title: 'Multi-Brand Wind Turbine Models Serviced (225 kW–5 MW) | 500+ WTGs India',
      description:
        '500+ WTGs serviced (225 kW to 5 MW): Vestas, Vestas RRB, NEG Micon (NM 48/750, NM 82/1650), Suzlon (S33–S120), Gamesa / Siemens Gamesa (G58–G97), Enercon (E-48/E-53), ReGen, Nordex & GE. +91 94432 82312.',
    },
    ta: {
      title: 'பல பிராண்ட் காற்றாலை மாடல்கள் (225 kW–5 MW WTG Models) — 500+ WTGs சேவை',
      description:
        '500+ காற்றாலைகள் (225 kW–5 MW): Vestas, Vestas RRB, NEG Micon (NM 48/82), Suzlon (S33–S120), Gamesa / Siemens Gamesa, Enercon (E-48/E-53), ReGen & GE பராமரிப்பு. +91 94432 82312.',
      h1: 'நாங்கள் பராமரிக்கும் பல பிராண்ட் காற்றாலை மாடல்கள் (225 kW – 5 MW WTGs)',
    },
    hi: {
      title: 'मल्टी-ब्रांड विंड टर्बाइन मॉडल सेवा (225 kW–5 MW WTGs) | 500+ WTGs भारत',
      description:
        '500+ WTG सेवा (225 kW से 5 MW): Vestas, Vestas RRB, NEG Micon (NM 48/750, NM 82/1650), Suzlon (S33–S120), Gamesa / Siemens Gamesa, Enercon (E-48/E-53), ReGen, Nordex व GE। +91 94432 82312।',
      h1: 'मल्टी-ब्रांड विंड टर्बाइन मॉडल सेवा (225 kW से 5 MW तक)',
    },
  },

  '/windmill-maintenance-muppandal-aralvaimozhi': {
    en: {
      title: 'Windmill Maintenance in Muppandal, Aralvaimozhi, Kayathar & Surandai',
      description:
        'Aralvaimozhi HQ in the Muppandal wind belt since 1999: 500+ WTGs serviced (225 kW–5 MW). COAMC/AOMC, gearbox overhaul, MCR crane team, E-Lab PCB & 24x7 breakdown across Kayathar, Kovilpatti & Surandai.',
    },
    ta: {
      title: 'முப்பந்தல், ஆரல்வாய்மொழி, கயத்தாறு & சுரண்டை காற்றாலை பராமரிப்பு (Muppandal O&M)',
      description:
        '1999 முதல் ஆரல்வாய்மொழி (முப்பந்தல்) தலைமையகம்: 500+ WTGs (225 kW–5 MW), COAMC/AOMC, கியர்பாக்ஸ், MCR கிரேன் குழு & 24x7 பழுது உதவி — கயத்தாறு, கோவில்பட்டி, சுரண்டை & வள்ளியூர். +91 94432 82312.',
      h1: 'முப்பந்தல், ஆரல்வாய்மொழி, கயத்தாறு & சுரண்டை காற்றாலை பராமரிப்பு',
    },
    hi: {
      title: 'मुप्पंदल, आरलवाइमोझी, कयात्तार और सुरंडै में पवनचक्की रखरखाव (South TN Wind Belt)',
      description:
        '1999 से आरलवाइमोझी (मुप्पंदल विंड बेल्ट) मुख्यालय: 500+ WTGs (225 kW–5 MW), COAMC/AOMC, गियरबॉक्स ओवरहॉल, MCR क्रेन टीम और 24x7 ब्रेकडाउन सहायता — कयात्तार, कोविलपट्टी व सुरंडै। +91 94432 82312।',
      h1: 'मुप्पंदल, आरलवाइमोझी, कयात्तार और सुरंडै में पवनचक्की रखरखाव',
    },
  },

  '/windmill-maintenance-udumalpet-palladam-coimbatore': {
    en: {
      title: 'Windmill Maintenance in Udumalpet, Gudimangalam, Palladam & Dharapuram',
      description:
        'Multi-brand WTG O&M (225 kW–5 MW) across Udumalpet, Gudimangalam, Palladam, Dharapuram, Pollachi & Kambam: COAMC/AOMC, gearbox overhaul, MCR crane team, blade & E-Lab PCB repair. +91 94432 82312.',
    },
    ta: {
      title: 'உடுமலைப்பேட்டை, குடிமங்கலம், பல்லடம் & தாராபுரம் காற்றாலை பராமரிப்பு (West TN)',
      description:
        'உடுமலைப்பேட்டை, குடிமங்கலம், பல்லடம், தாராபுரம், பொள்ளாச்சி & கம்பம் காற்றாலைகளுக்கு 225 kW–5 MW COAMC/AOMC, கியர்பாக்ஸ், MCR கிரேன் குழு, பிளேடு & E-Lab PCB பழுதுநீக்கம். +91 94432 82312.',
      h1: 'உடுமலைப்பேட்டை, குடிமங்கலம், பல்லடம் & தாராபுரம் காற்றாலை பராமரிப்பு',
    },
    hi: {
      title: 'उदुमलपेट, गुडीमंगलम, पल्लडम और धारापुरम में पवनचक्की रखरखाव (Coimbatore–Tiruppur)',
      description:
        'उदुमलपेट, गुडीमंगलम, पल्लडम, धारापुरम, पोलाची व कंबम विंड बेल्ट में 225 kW–5 MW WTG O&M: COAMC/AOMC, गियरबॉक्स ओवरहॉल, MCR क्रेन टीम और E-Lab PCB मरम्मत। +91 94432 82312।',
      h1: 'उदुमलपेट, गुडीमंगलम, पल्लडम और धारापुरम में पवनचक्की रखरखाव',
    },
  },

  '/rooftop-solar-installation': {
    en: {
      title: 'Rooftop Solar Panel Installation for Homes & Businesses India',
      description:
        'On-grid, off-grid & hybrid rooftop solar installation with site survey, neat cabling, earthing & lightning protection engineered in. Engineering since 1999. Call +91 94432 82312.',
    },
    ta: {
      title: 'வீட்டுக் கூரை சோலார் பேனல் நிறுவல் (Rooftop Solar Panel Installation)',
      description:
        'வீடுகள், கடைகள் & அலுவலகங்களுக்கு On-Grid, Off-Grid & Hybrid கூரை சோலார் (Rooftop Solar Installation) — எர்த்திங் & இடிதாங்கி பாதுகாப்புடன். 1999 முதல் அனுபவம். +91 94432 82312.',
      h1: 'கூரை சோலார் பேனல் நிறுவல் (Rooftop Solar Panel Installation)',
    },
    hi: {
      title: 'रूफ़टॉप सोलर पैनल इंस्टॉलेशन (Rooftop Solar Panel Installation) | India',
      description:
        'घरों, दुकानों व ऑफ़िस के लिए On-Grid, Off-Grid और Hybrid रूफ़टॉप सोलर इंस्टॉलेशन — अर्थिंग और लाइटनिंग प्रोटेक्शन के साथ। स्थापना 1999। कोटेशन के लिए कॉल: +91 94432 82312।',
      h1: 'रूफ़टॉप सोलर पैनल इंस्टॉलेशन (Rooftop Solar Panel Installation)',
    },
  },

  '/commercial-solar-power-plant': {
    en: {
      title: 'Commercial & Industrial Solar Power Plant Installation India',
      description:
        'Rooftop & ground-mounted solar power plants for factories, warehouses & commercial buildings across India, with plant-level earthing, TOPBAS lightning protection & O&M. +91 94432 82312.',
    },
    ta: {
      title: 'வணிக & தொழிற்சாலை சோலார் மின் நிலையம் (Commercial Solar Power Plant)',
      description:
        'தொழிற்சாலைகள், கிடங்குகள் & வணிகக் கட்டடங்களுக்கு கூரை மற்றும் தரைவழி சோலார் மின் நிலையம் (Industrial Solar Plant) — எர்த்திங், TOPBAS இடிதாங்கி & பராமரிப்புடன். +91 94432 82312.',
      h1: 'வணிக & தொழிற்சாலை சோலார் நிறுவல் (Commercial & Industrial Solar Plant)',
    },
    hi: {
      title: 'कमर्शियल और इंडस्ट्रियल सोलर प्लांट (Commercial Solar Power Plant) | India',
      description:
        'फ़ैक्ट्रियों, गोदामों व व्यावसायिक इमारतों के लिए रूफ़टॉप और ग्राउंड-माउंटेड सोलर पावर प्लांट — प्लांट-लेवल अर्थिंग, TOPBAS लाइटनिंग प्रोटेक्शन व O&M के साथ। +91 94432 82312।',
      h1: 'व्यावसायिक और औद्योगिक सोलर प्लांट (Commercial & Industrial Solar)',
    },
  },

  '/solar-panel-maintenance': {
    en: {
      title: 'Solar Panel Maintenance, Cleaning & Troubleshooting India',
      description:
        'Restore solar power output with professional panel cleaning, cable/connector checks, earthing tests & fault troubleshooting for residential & commercial plants across India. +91 94432 82312.',
    },
    ta: {
      title: 'சோலார் பேனல் பராமரிப்பு & சுத்தம் (Solar Panel Maintenance & Cleaning)',
      description:
        'வீடு & வணிக சோலார் பேனல் சுத்தம் (Solar Panel Cleaning), கேபிள் & எர்த்திங் சோதனை மற்றும் பழுது கண்டறிதல் — முழு மின் உற்பத்தியைத் தக்கவைக்க அழைக்கவும்: +91 94432 82312.',
      h1: 'சோலார் பேனல் பராமரிப்பு & சுத்தம் (Solar Panel Maintenance & Service)',
    },
    hi: {
      title: 'सोलर पैनल रखरखाव और सफ़ाई (Solar Panel Maintenance & Cleaning) | India',
      description:
        'घरेलू व कमर्शियल सोलर सिस्टम के लिए सोलर पैनल सफ़ाई (Solar Cleaning), इलेक्ट्रिकल/अर्थिंग जाँच और फ़ॉल्ट मरम्मत — अधिकतम बिजली उत्पादन के लिए कॉल करें: +91 94432 82312।',
      h1: 'सोलर पैनल रखरखाव और सफ़ाई सेवा (Solar Panel Maintenance & Service)',
    },
  },

  // ─────────────────────────────── Product pages (9) ───────────────────────────────
  '/products/topbas-sirius-ese-lightning-arrester': {
    en: {
      title: 'TOPBAS SIRIUS ESE Lightning Arrester (107 m, 60 μs)',
      description:
        'Authorised India supplier of ESE SIRIUS TOPBAS lightning arrester: 107 m radius (Level IV), ΔT 60 μs, 304L stainless steel, 200 kA, NF C 17-102. Datasheet & price quote: +91 94432 82312.',
    },
    ta: {
      title: 'TOPBAS SIRIUS ESE இடிதாங்கி (107m, 60μs) — விலை & விவரம்',
      description:
        'TOPBAS SIRIUS ESE இடிதாங்கி (ESE SIRIUS TOPBAS): ΔT 60 μs, 304L ஸ்டெயின்லெஸ் ஸ்டீல், 107m பாதுகாப்பு ஆரம், 200 kA, NF C 17-102. துருக்கி இறக்குமதி — விலை & நிறுவலுக்கு: +91 94432 82312.',
      h1: 'TOPBAS SIRIUS ESE இடிதாங்கி (ESE Lightning Arrester — 107 m)',
    },
    hi: {
      title: 'TOPBAS SIRIUS ESE लाइटनिंग अरेस्टर (107m, 60μs) — India',
      description:
        'अधिकृत TOPBAS सप्लायर से ESE SIRIUS TOPBAS तड़ित चालक खरीदें: ΔT 60 μs, 304L स्टेनलेस स्टील, 107m दायरा, 200 kA, NF C 17-102। कीमत व कोटेशन: +91 94432 82312।',
      h1: 'TOPBAS SIRIUS ESE लाइटनिंग अरेस्टर (ESE Lightning Arrester — 107 m)',
    },
  },

  '/products/umbraeco-ese-lightning-arrester': {
    en: {
      title: 'UMBRAECO ESE Lightning Arrester (51 m, CE, NF C 17-102) India',
      description:
        'Non-electronic UMBRAECO ESE lightning arrester: ΔT 10 µs, up to 51 m radius (Level IV), CE certified, NF C 17-102 (2011), zero battery needed. Pan-India supply & installation. +91 94432 82312.',
    },
    ta: {
      title: 'UMBRAECO ESE இடிதாங்கி (51m ஆரம், CE) — Lightning Arrester India',
      description:
        'UMBRAECO Non-Electronic ESE இடிதாங்கி (ESE Lightning Arrester): ΔT 10 µs, 51m பாதுகாப்பு ஆரம், NF C 17-102 (2011), CE சான்றிதழ், பேட்டரி தேவையில்லை. விலை & நிறுவலுக்கு: +91 94432 82312.',
      h1: 'UMBRAECO ESE இடிதாங்கி (ESE Lightning Arrester — 51 m)',
    },
    hi: {
      title: 'UMBRAECO ESE लाइटनिंग अरेस्टर (51m, CE, NF C 17-102) | India',
      description:
        'UMBRAECO नॉन-इलेक्ट्रॉनिक ESE तड़ित चालक (Lightning Arrester): ΔT 10 µs, 51m दायरा, CE प्रमाणित, NF C 17-102 (2011), बिना बैटरी। पूरे भारत में आपूर्ति और इंस्टॉलेशन। +91 94432 82312।',
      h1: 'UMBRAECO ESE लाइटनिंग अरेस्टर (ESE Lightning Arrester — 51 m)',
    },
  },

  '/products/type-1-2-surge-protection-device': {
    en: {
      title: 'TOPBAS TB7K320T12L Type 1 + 2 Three-Phase SPD Supplier India',
      description:
        'TOPBAS TB7K320T12L Type 1 + 2 (Class B+C) 3-phase SPD (3P+N): Uc 320 VAC, Up 1.6 kV, Iimp 7 kA, In 30 kA, IP20. Ideal for main electrical panels. Pan-India supply & install.',
    },
    ta: {
      title: 'TOPBAS Type 1+2 Three-Phase SPD (TB7K320T12L) — சர்ஜ் பாதுகாப்பு',
      description:
        'TOPBAS TB7K320T12L Type 1+2 (Class B+C) 3-Phase சர்ஜ் பாதுகாப்புச் சாதனம் (Surge Protection Device): 3P+N, Uc 320 VAC, Iimp 7 kA, In 30 kA, Up 1.6 kV. விலை கேட்க: +91 94432 82312.',
      h1: 'TOPBAS Type 1 + 2 சர்ஜ் பாதுகாப்புச் சாதனம் (TB7K320T12L SPD)',
    },
    hi: {
      title: 'TOPBAS Type 1+2 थ्री-फ़ेज़ SPD (TB7K320T12L) — Surge Protection Device',
      description:
        'TOPBAS TB7K320T12L Type 1+2 (Class B+C) 3-फ़ेज़ सर्ज प्रोटेक्शन डिवाइस (SPD): 3P+N, Uc 320 VAC, Iimp 7 kA, In 30 kA, Up 1.6 kV। मेन इलेक्ट्रिकल पैनल के लिए। +91 94432 82312।',
      h1: 'TOPBAS Type 1 + 2 सर्ज प्रोटेक्शन डिवाइस (TB7K320T12L SPD)',
    },
  },

  '/products/copper-bonded-earth-rod': {
    en: {
      title: 'Copper Bonded Earth Rod (17.2 mm, 1–3 m, MOQ 1 Pc) India',
      description:
        'Corrosion-resistant copper bonded earthing electrode: 17.2 mm dia in 1 m, 2 m & 3 m lengths. MOQ 1 piece. Ideal for chemical earthing & lightning protection across India. +91 94432 82312.',
    },
    ta: {
      title: 'காப்பர் பாண்டட் எர்த் ராட் (Copper Bonded Earth Rod 17.2mm, 1–3m)',
      description:
        'அரிப்பை எதிர்க்கும் காப்பர் பாண்டட் எர்த் கம்பி (Copper Bonded Earth Rod): 17.2 mm, 1m / 2m / 3m நீளம், குறைந்தபட்ச ஆர்டர் 1 பீஸ். கெமிக்கல் எர்த்திங் & இடிதாங்கிக்கு ஏற்றது. +91 94432 82312.',
      h1: 'காப்பர் பாண்டட் எர்த் ராட் (Copper Bonded Earth Rod — 17.2 mm)',
    },
    hi: {
      title: 'कॉपर बॉन्डेड अर्थ रॉड (Copper Bonded Earth Rod 17.2mm, 1–3m) | India',
      description:
        'जंग-रोधी कॉपर बॉन्डेड अर्थिंग रॉड (Copper Earth Rod): 17.2 mm व्यास, 1m / 2m / 3m लंबाई, MOQ 1 पीस। केमिकल अर्थिंग और लाइटनिंग प्रोटेक्शन के लिए पूरे भारत में सप्लाई। +91 94432 82312।',
      h1: 'कॉपर बॉन्डेड अर्थ रॉड (Copper Bonded Earth Rod — 17.2 mm)',
    },
  },

  '/products/gi-earth-rod': {
    en: {
      title: 'GI Earth Rod (48 mm Class B Pipe, 1–3 m) — Supplier',
      description:
        'Class B GI rod / GI earthing pipe electrode: 48 mm dia, 3 mm wall thickness, 1 m / 2 m / 3 m lengths. Economical earthing electrode for homes, factories & earth pits across India. +91 94432 82312.',
    },
    ta: {
      title: 'GI எர்த் ராட் (48mm Class B பைப், 1–3m) — விலை & விவரம்',
      description:
        'Class B GI குழாய் எர்த் ராட் (GI Earth Rod): 48 mm விட்டம், 3 mm தடிமன், 1m / 2m / 3m நீளம். வீடு & தொழிற்சாலை எர்த்திங்கிற்கு சிக்கனமான தேர்வு. விலை & விநியோகம்: +91 94432 82312.',
      h1: 'GI எர்த் ராட் — Class B குழாய் (GI Earth Rod — 48 mm)',
    },
    hi: {
      title: 'GI अर्थ रॉड (48mm Class B पाइप, 1–3m) — रेट व सप्लाई',
      description:
        'क्लास B GI पाइप अर्थिंग इलेक्ट्रोड (GI Earth Rod): 48 mm व्यास, 3 mm मोटाई, 1m / 2m / 3m लंबाई। घर, फ़ैक्ट्री और अर्थ पिट के लिए किफ़ायती अर्थिंग रॉड। कॉल: +91 94432 82312।',
      h1: 'GI अर्थ रॉड — क्लास B पाइप (GI Earth Rod — 48 mm)',
    },
  },

  '/products/carbomaxx-earthing-compound': {
    en: {
      title: 'CARBOMAXX Earthing Compound (TOPBAS, 10 kg & 25 kg Bags)',
      description:
        'Buy TOPBAS CARBOMAXX conductive earthing backfill powder in 10 kg & 25 kg bags (Made in India) for low, stable earth resistance in chemical earth pits. Pan-India supply. +91 94432 82312.',
    },
    ta: {
      title: 'CARBOMAXX எர்த்திங் காம்பவுண்ட் (TOPBAS Earthing Compound 10 & 25 kg)',
      description:
        'குறைந்த எர்த் மின்தடைக்கு TOPBAS CARBOMAXX கெமிக்கல் எர்த்திங் காம்பவுண்ட் (Backfill Powder) — 10 kg & 25 kg பைகள், இந்தியத் தயாரிப்பு. இந்தியா முழுவதும் விநியோகம்: +91 94432 82312.',
      h1: 'CARBOMAXX எர்த்திங் காம்பவுண்ட் (TOPBAS Chemical Earthing Compound)',
    },
    hi: {
      title: 'CARBOMAXX अर्थिंग कंपाउंड (TOPBAS Earthing Compound 10kg & 25kg)',
      description:
        'कम और स्थिर अर्थ प्रतिरोध के लिए TOPBAS CARBOMAXX केमिकल अर्थिंग कंपाउंड पाउडर — 10 kg व 25 kg बैग, भारत में निर्मित। पूरे भारत में आपूर्ति के लिए कॉल: +91 94432 82312।',
      h1: 'CARBOMAXX अर्थिंग कंपाउंड (TOPBAS Chemical Earthing Compound)',
    },
  },

  '/products/copper-bonded-conventional-lightning-arrester': {
    en: {
      title: 'Copper Conventional Lightning Arrester (100 kA, 5 m Radius) India',
      description:
        '100 kA copper bonded conventional (Franklin rod) lightning arrester with 5 m protection radius, Made in India. Cost-effective protection for houses & small buildings. +91 94432 82312.',
    },
    ta: {
      title: 'காப்பர் சாதாரண இடிதாங்கி (100 kA Copper Lightning Arrester) — வீட்டுக்கு',
      description:
        'வீடுகள் & சிறிய கட்டடங்களுக்கு சிக்கனமான 100 kA காப்பர் பாண்டட் சாதாரண இடிதாங்கி (Copper Conventional Lightning Arrester / Franklin Rod), 5 மீட்டர் ஆரம், இந்தியத் தயாரிப்பு. +91 94432 82312.',
      h1: 'காப்பர் சாதாரண இடிதாங்கி (Copper Conventional Lightning Arrester — 100 kA)',
    },
    hi: {
      title: 'कॉपर साधारण तड़ित चालक (100 kA Copper Lightning Arrester) — घर के लिए',
      description:
        'घरों व छोटी इमारतों के लिए किफ़ायती 100 kA कॉपर बॉन्डेड साधारण लाइटनिंग अरेस्टर (Copper Conventional Franklin Rod), 5 मीटर सुरक्षा दायरा, भारत में निर्मित। +91 94432 82312।',
      h1: 'कॉपर साधारण तड़ित चालक (Copper Conventional Lightning Arrester — 100 kA)',
    },
  },

  '/products/earth-pit-cover': {
    en: {
      title: 'Earth Pit Chamber Cover (6" Polyplastic) — India',
      description:
        '6-inch black polyplastic earth pit chamber cover (155×210×240 mm), polished finish, Made in India. Easy access for earth pit inspection & testing. Bulk & retail quotes: +91 94432 82312.',
    },
    ta: {
      title: '6" எர்த் பிட் சேம்பர் மூடி (Earth Pit Chamber Cover)',
      description:
        '6-inch கருப்பு பாலிபிளாஸ்டிக் எர்த் பிட் சேம்பர் மூடி (Earth Pit Chamber Cover — 155×210×240 mm, இந்தியத் தயாரிப்பு). எர்த் எலக்ட்ரோடு ஆய்வு & மின்தடைச் சோதனைக்கு எளிதான அணுகல். +91 94432 82312.',
      h1: '6-இன்ச் எர்த் பிட் சேம்பர் மூடி (6 Inch Polyplastic Earth Pit Cover)',
    },
    hi: {
      title: '6" अर्थ पिट चैंबर कवर (Polyplastic Earth Pit Cover)',
      description:
        '6-इंच काला पॉलीप्लास्टिक अर्थ पिट चैंबर कवर (Earth Pit Chamber Cover — 155×210×240 mm, भारत में निर्मित)। अर्थ इलेक्ट्रोड निरीक्षण व टेस्टिंग के लिए। सप्लाई: +91 94432 82312।',
      h1: '6-इंच अर्थ पिट चैंबर कवर (6 Inch Polyplastic Earth Pit Cover)',
    },
  },

  '/products/frp-earth-pit-cover': {
    en: {
      title: 'FRP Earth Pit Chamber Cover (10", Heavy-Duty) India',
      description:
        '10-inch heavy-duty corrosion-resistant FRP earth pit chamber cover (254×210×240 mm), Made in India. Built for industrial, solar & coastal earth pits. Supplier quotes: +91 94432 82312.',
    },
    ta: {
      title: '10" FRP எர்த் பிட் மூடி (Heavy-Duty FRP Pit Cover)',
      description:
        'அரிப்பை எதிர்க்கும் 10-inch FRP எர்த் பிட் சேம்பர் மூடி (FRP Earth Pit Chamber Cover — 254×210×240 mm). தொழிற்சாலை & கடலோர எர்த்திங் பிட்டுகளுக்கு நீண்ட ஆயுள். +91 94432 82312.',
      h1: '10-இன்ச் FRP எர்த் பிட் மூடி (10 Inch Corrosion-Resistant FRP Earth Pit Cover)',
    },
    hi: {
      title: '10" FRP अर्थ पिट कवर — जंग-रोधी (FRP Pit Cover)',
      description:
        '10-इंच जंग-रोधी FRP अर्थ पिट चैंबर कवर (FRP Earth Pit Cover — 254×210×240 mm, भारत में निर्मित)। औद्योगिक और तटीय अर्थिंग पिट के लिए मज़बूत कवर। कॉल: +91 94432 82312।',
      h1: '10-इंच FRP अर्थ पिट कवर (10 Inch Corrosion-Resistant FRP Earth Pit Cover)',
    },
  },

  // ─────────────────────────────── City / District pages (12) ───────────────────────────────
  '/service-areas/kanyakumari': {
    en: {
      title: 'Lightning Arrester, Earthing & Windmill Service in Kanyakumari & Nagercoil',
      description:
        'Founded 1999 in Aralvaimozhi (Muppandal wind belt) with Marthandam branch. TOPBAS ESE lightning arresters, chemical earthing, solar & 24x7 windmill O&M in Nagercoil & Kanyakumari. +91 94432 82312.',
    },
    ta: {
      title: 'கன்னியாகுமரி & நாகர்கோவில் இடிதாங்கி, எர்த்திங் & காற்றாலை சேவை (Kanyakumari)',
      description:
        '1999 முதல் ஆரல்வாய்மொழி (முப்பந்தல்) & மார்த்தாண்டம் அலுவலகங்கள். நாகர்கோவில், கன்னியாகுமரியில் TOPBAS இடிதாங்கி (Lightning Arrester), எர்த்திங் (Earthing), சோலார் & 24x7 காற்றாலை பராமரிப்பு.',
      h1: 'கன்னியாகுமரி & நாகர்கோவில் இடிதாங்கி, எர்த்திங் & காற்றாலை சேவைகள் (Kanyakumari)',
    },
    hi: {
      title: 'कन्याकुमारी व नागरकोइल में तड़ित चालक, अर्थिंग और पवनचक्की सेवा (Kanyakumari)',
      description:
        '1999 से आरलवाइमोझी (मुप्पंदल विंड बेल्ट) व मार्तंडम कार्यालय। कन्याकुमारी और नागरकोइल में TOPBAS लाइटनिंग अरेस्टर, अर्थिंग, सोलर व 24x7 पवनचक्की रखरखाव। +91 94432 82312।',
      h1: 'कन्याकुमारी व नागरकोइल में लाइटनिंग अरेस्टर, अर्थिंग और पवनचक्की सेवाएँ (Kanyakumari)',
    },
  },

  '/service-areas/tirunelveli': {
    en: {
      title: 'Lightning Arrester & Windmill Maintenance in Tirunelveli',
      description:
        'ESE lightning arresters (TOPBAS), chemical earthing, solar & 24x7 windmill O&M (gearbox, blade, generator) across Tirunelveli, Vallioor, Radhapuram & Ambasamudram. Est. 1999. +91 94432 82312.',
    },
    ta: {
      title: 'திருநெல்வேலி இடிதாங்கி, எர்த்திங் & காற்றாலை பராமரிப்பு (Tirunelveli)',
      description:
        'திருநெல்வேலி, வள்ளியூர், ராதாபுரம், அம்பாசமுத்திரத்தில் TOPBAS இடிதாங்கி (Lightning Arrester), கெமிக்கல் எர்த்திங் & 24x7 காற்றாலை பராமரிப்பு (Windmill Maintenance). அழைக்க: +91 94432 82312.',
      h1: 'திருநெல்வேலியில் இடிதாங்கி, எர்த்திங் & காற்றாலை சேவைகள் (Tirunelveli)',
    },
    hi: {
      title: 'तिरुनेलवेली में लाइटनिंग अरेस्टर, अर्थिंग और पवनचक्की रखरखाव (Tirunelveli)',
      description:
        'तिरुनेलवेली, वल्लियूर और राधापुरम में TOPBAS ESE तड़ित चालक (Lightning Arrester), केमिकल अर्थिंग और 24x7 पवनचक्की रखरखाव (Windmill O&M)। स्थापना 1999। +91 94432 82312।',
      h1: 'तिरुनेलवेली में तड़ित चालक, अर्थिंग और पवनचक्की सेवाएँ (Tirunelveli)',
    },
  },

  '/service-areas/thoothukudi': {
    en: {
      title: 'Lightning Arrester, Coastal Earthing & Windmill Service Thoothukudi',
      description:
        'Corrosion-resistant copper earthing, TOPBAS ESE lightning arresters, Type 1+2 SPDs & windmill O&M for factories, ports & wind farms in Thoothukudi (Tuticorin) & Kovilpatti. +91 94432 82312.',
    },
    ta: {
      title: 'தூத்துக்குடி இடிதாங்கி, கடலோர எர்த்திங் & காற்றாலை சேவை (Thoothukudi)',
      description:
        'தூத்துக்குடி, கோவில்பட்டி தொழிற்சாலைகள் & காற்றாலைகளுக்கு அரிப்பை எதிர்க்கும் காப்பர் எர்த்திங், TOPBAS இடிதாங்கி (Lightning Arrester), SPD & 24x7 காற்றாலை பராமரிப்பு. +91 94432 82312.',
      h1: 'தூத்துக்குடியில் இடிதாங்கி, எர்த்திங் & காற்றாலை சேவைகள் (Thoothukudi)',
    },
    hi: {
      title: 'तूतीकोरिन (थूथुकुडी) में लाइटनिंग अरेस्टर, अर्थिंग और पवनचक्की सेवा (Thoothukudi)',
      description:
        'थूथुकुडी व कोविलपट्टी के उद्योगों और विंड फ़ार्म के लिए जंग-रोधी कॉपर अर्थिंग, TOPBAS ESE तड़ित चालक (Lightning Arrester) और पवनचक्की रखरखाव। +91 94432 82312।',
      h1: 'थूथुकुडी में तड़ित चालक, अर्थिंग और पवनचक्की सेवाएँ (Thoothukudi)',
    },
  },

  '/service-areas/madurai': {
    en: {
      title: 'Lightning Arrester, Chemical Earthing & Solar Services in Madurai',
      description:
        'Proven lightning arrester & chemical earthing installations in Madurai for factories, hospitals, colleges, temples & commercial buildings. Authorised TOPBAS supplier, est. 1999. +91 94432 82312.',
    },
    ta: {
      title: 'மதுரை இடிதாங்கி, கெமிக்கல் எர்த்திங் & சோலார் சேவை (Lightning Arrester Madurai)',
      description:
        'மதுரை தொழிற்சாலைகள், மருத்துவமனைகள், கோயில்கள் & வீடுகளுக்கு TOPBAS ESE இடிதாங்கி (Lightning Arrester), கெமிக்கல் எர்த்திங் (Earthing), SPD & சோலார் நிறுவல். அழைக்க: +91 94432 82312.',
      h1: 'மதுரையில் இடிதாங்கி, எர்த்திங் & சோலார் சேவைகள் (Madurai)',
    },
    hi: {
      title: 'मदुरै में लाइटनिंग अरेस्टर, केमिकल अर्थिंग और सोलर सेवाएँ (Madurai)',
      description:
        'मदुरै में फ़ैक्ट्रियों, अस्पतालों, मंदिरों व इमारतों के लिए TOPBAS ESE तड़ित चालक (Lightning Arrester), केमिकल अर्थिंग, SPD और सोलर इंस्टॉलेशन। स्थापना 1999। +91 94432 82312।',
      h1: 'मदुरै में तड़ित चालक, अर्थिंग और सोलर सेवाएँ (Madurai)',
    },
  },

  '/service-areas/coimbatore': {
    en: {
      title: 'Windmill Maintenance & Lightning Arrester Contractor Coimbatore',
      description:
        'Industrial lightning protection (TOPBAS ESE), chemical earthing, SPDs & 24x7 windmill O&M (gearbox, blade, generator) across Coimbatore, Pollachi, Sulur & Mettupalayam. +91 94432 82312.',
    },
    ta: {
      title: 'கோயம்புத்தூர் இடிதாங்கி, எர்த்திங் & காற்றாலை பராமரிப்பு (Coimbatore)',
      description:
        'கோயம்புத்தூர், பொள்ளாச்சி, சூலூர் தொழிற்சாலைகள் & காற்றாலைகளுக்கு TOPBAS இடிதாங்கி (Lightning Arrester), எர்த்திங் (Earthing), SPD & 24x7 காற்றாலை பராமரிப்பு. +91 94432 82312.',
      h1: 'கோயம்புத்தூரில் இடிதாங்கி, எர்த்திங் & காற்றாலை சேவைகள் (Coimbatore)',
    },
    hi: {
      title: 'कोयंबटूर में लाइटनिंग अरेस्टर, अर्थिंग और पवनचक्की रखरखाव (Coimbatore)',
      description:
        'कोयंबटूर, पोलाची व सुलूर में औद्योगिक लाइटनिंग प्रोटेक्शन (TOPBAS ESE), केमिकल अर्थिंग, SPD और 24x7 पवनचक्की रखरखाव (Windmill O&M)। कॉल: +91 94432 82312।',
      h1: 'कोयंबटूर में तड़ित चालक, अर्थिंग और पवनचक्की सेवाएँ (Coimbatore)',
    },
  },

  '/service-areas/tiruppur': {
    en: {
      title: 'Windmill Maintenance & Industrial Lightning Protection Tiruppur',
      description:
        'Windmill CMC, gearbox/blade repair & 24x7 breakdown support in Palladam, Udumalpet & Dharapuram wind belts, plus textile factory lightning arresters & earthing in Tiruppur. +91 94432 82312.',
    },
    ta: {
      title: 'திருப்பூர் காற்றாலை பராமரிப்பு & இடிதாங்கி நிறுவல் (Tiruppur Windmill & LPS)',
      description:
        'பல்லடம், உடுமலைப்பேட்டை, தாராபுரம் காற்றாலைகளுக்கு 24x7 காற்றாலை பராமரிப்பு (Windmill O&M) & திருப்பூர் ஆலைகளுக்கு TOPBAS இடிதாங்கி (Lightning Arrester) & எர்த்திங். +91 94432 82312.',
      h1: 'திருப்பூரில் காற்றாலை பராமரிப்பு & இடிதாங்கி சேவைகள் (Tiruppur)',
    },
    hi: {
      title: 'तिरुपुर में पवनचक्की रखरखाव और लाइटनिंग प्रोटेक्शन (Tiruppur)',
      description:
        'पल्लडम, उदुमलपेट और धारापुरम विंड बेल्ट में 24x7 पवनचक्की रखरखाव (Windmill O&M) व तिरुपुर टेक्सटाइल फ़ैक्ट्रियों के लिए TOPBAS लाइटनिंग अरेस्टर और अर्थिंग। +91 94432 82312।',
      h1: 'तिरुपुर में पवनचक्की रखरखाव और तड़ित चालक सेवाएँ (Tiruppur)',
    },
  },

  '/service-areas/thiruvananthapuram': {
    en: {
      title: 'Lightning Arrester & Chemical Earthing Contractor Trivandrum, Kerala',
      description:
        'Just across the Kanyakumari border: TOPBAS ESE & copper lightning arresters, chemical earthing, Type 1+2 SPDs & rooftop solar protection in Thiruvananthapuram (Trivandrum), Kerala. +91 94432 82312.',
    },
    ta: {
      title: 'திருவனந்தபுரம் இடிதாங்கி & எர்த்திங் நிறுவல் (Lightning Arrester Trivandrum)',
      description:
        'மார்த்தாண்டம் கிளையிலிருந்து அருகில்: திருவனந்தபுரம் (Trivandrum, Kerala) வீடுகள், மருத்துவமனைகள் & கட்டடங்களுக்கு TOPBAS ESE இடிதாங்கி (Lightning Arrester), எர்த்திங் & SPD. +91 94432 82312.',
      h1: 'திருவனந்தபுரத்தில் இடிதாங்கி & எர்த்திங் சேவைகள் (Thiruvananthapuram)',
    },
    hi: {
      title: 'तिरुवनंतपुरम (त्रिवेंद्रम) में लाइटनिंग अरेस्टर और अर्थिंग (Thiruvananthapuram)',
      description:
        'तिरुवनंतपुरम (केरल) में घरों, अस्पतालों व इमारतों के लिए TOPBAS ESE व कॉपर तड़ित चालक (Lightning Arrester), केमिकल अर्थिंग और Type 1+2 SPD इंस्टॉलेशन। +91 94432 82312।',
      h1: 'तिरुवनंतपुरम में लाइटनिंग अरेस्टर और अर्थिंग सेवाएँ (Thiruvananthapuram)',
    },
  },

  '/service-areas/tenkasi': {
    en: {
      title: 'Windmill Maintenance & Lightning Arrester Services in Tenkasi',
      description:
        'Confirmed windmill O&M in Tenkasi wind belt (Shencottai, Sankarankovil, Kadayanallur) plus TOPBAS ESE lightning arresters, chemical earthing & solar services. 24x7 support. +91 94432 82312.',
    },
    ta: {
      title: 'தென்காசி காற்றாலை பராமரிப்பு & இடிதாங்கி சேவை (Tenkasi Windmill & LPS)',
      description:
        'தென்காசி, செங்கோட்டை, சங்கரன்கோவில் காற்றாலைகளுக்கு 24x7 காற்றாலை பராமரிப்பு (Windmill O&M), கியர்பாக்ஸ் பழுதுநீக்கம், TOPBAS இடிதாங்கி (Lightning Arrester) & எர்த்திங். +91 94432 82312.',
      h1: 'தென்காசியில் காற்றாலை பராமரிப்பு & இடிதாங்கி சேவைகள் (Tenkasi)',
    },
    hi: {
      title: 'तेनकासी में पवनचक्की रखरखाव और लाइटनिंग अरेस्टर (Tenkasi)',
      description:
        'तेनकासी, शेनकोट्टई व शंकरनकोविल में 24x7 पवनचक्की रखरखाव (Windmill O&M), गियरबॉक्स मरम्मत, TOPBAS ESE तड़ित चालक (Lightning Arrester) और केमिकल अर्थिंग। +91 94432 82312।',
      h1: 'तेनकासी में पवनचक्की रखरखाव और तड़ित चालक सेवाएँ (Tenkasi)',
    },
  },

  '/service-areas/virudhunagar': {
    en: {
      title: 'Lightning Arrester & Chemical Earthing Contractor Virudhunagar & Sivakasi',
      description:
        'Proven lightning arrester & chemical earthing work in Virudhunagar, Sivakasi, Rajapalayam & Sattur for factories, printing units & warehouses. Authorised TOPBAS supplier. +91 94432 82312.',
    },
    ta: {
      title: 'விருதுநகர் & சிவகாசி இடிதாங்கி & கெமிக்கல் எர்த்திங் (Virudhunagar)',
      description:
        'விருதுநகர், சிவகாசி, ராஜபாளையம் தொழிற்சாலைகள் & கிடங்குகளுக்கு TOPBAS ESE இடிதாங்கி (Lightning Arrester), கெமிக்கல் எர்த்திங் (Chemical Earthing) & Type 1+2 SPD நிறுவல். +91 94432 82312.',
      h1: 'விருதுநகர் & சிவகாசியில் இடிதாங்கி & எர்த்திங் சேவைகள் (Virudhunagar)',
    },
    hi: {
      title: 'विरुधुनगर व शिवकाशी में लाइटनिंग अरेस्टर और अर्थिंग (Virudhunagar)',
      description:
        'विरुधुनगर, शिवकाशी व राजपालयम की फ़ैक्ट्रियों और गोदामों के लिए TOPBAS ESE तड़ित चालक (Lightning Arrester), केमिकल अर्थिंग और Type 1+2 SPD इंस्टॉलेशन। +91 94432 82312।',
      h1: 'विरुधुनगर व शिवकाशी में लाइटनिंग अरेस्टर और अर्थिंग सेवाएँ (Virudhunagar)',
    },
  },

  '/service-areas/chennai': {
    en: {
      title: 'Lightning Arrester & Earthing Contractor in Chennai — TOPBAS ESE',
      description:
        'Proven lightning arrester installations in Chennai for commercial towers, IT parks, factories & apartments. Authorised TOPBAS ESE supplier, chemical earthing & Type 1+2 SPDs. +91 94432 82312.',
    },
    ta: {
      title: 'சென்னை இடிதாங்கி & எர்த்திங் நிறுவல் (Lightning Arrester Chennai)',
      description:
        'சென்னை தொழிற்சாலைகள், வணிகக் கட்டடங்கள் & அடுக்குமாடிக் குடியிருப்புகளுக்கு TOPBAS ESE இடிதாங்கி (Lightning Arrester), கெமிக்கல் எர்த்திங் (Earthing) & Type 1+2 SPD. அழைக்க: +91 94432 82312.',
      h1: 'சென்னையில் இடிதாங்கி & எர்த்திங் சேவைகள் (Lightning Arrester Chennai)',
    },
    hi: {
      title: 'चेन्नई में लाइटनिंग अरेस्टर और अर्थिंग कॉन्ट्रैक्टर (Chennai — TOPBAS ESE)',
      description:
        'चेन्नई में कमर्शियल टावर, फ़ैक्ट्रियों और अपार्टमेंट के लिए TOPBAS ESE तड़ित चालक (Lightning Arrester), केमिकल अर्थिंग और Type 1+2 SPD आपूर्ति व इंस्टॉलेशन। +91 94432 82312।',
      h1: 'चेन्नई में लाइटनिंग अरेस्टर और अर्थिंग सेवाएँ (Chennai)',
    },
  },

  '/service-areas/dindigul': {
    en: {
      title: 'Lightning Arrester, Earthing & Windmill Services in Dindigul',
      description:
        'TOPBAS ESE lightning arresters, chemical earthing, Type 1+2 SPDs, solar & windmill O&M across Dindigul, Palani, Oddanchatram & Kodaikanal hill sites. Est. 1999. +91 94432 82312.',
    },
    ta: {
      title: 'திண்டுக்கல் இடிதாங்கி, எர்த்திங் & காற்றாலை சேவை (Dindigul & Kodaikanal)',
      description:
        'திண்டுக்கல், பழனி, ஒட்டன்சத்திரம் & கொடைக்கானல் மலைப்பகுதி கட்டடங்களுக்கு TOPBAS ESE இடிதாங்கி (Lightning Arrester), எர்த்திங் (Earthing) & காற்றாலை பராமரிப்பு. +91 94432 82312.',
      h1: 'திண்டுக்கல்லில் இடிதாங்கி, எர்த்திங் & காற்றாலை சேவைகள் (Dindigul)',
    },
    hi: {
      title: 'डिंडीगुल में लाइटनिंग अरेस्टर, अर्थिंग और पवनचक्की सेवाएँ (Dindigul)',
      description:
        'डिंडीगुल, पलानी व कोडाइकनाल पहाड़ी स्थलों के लिए TOPBAS ESE तड़ित चालक (Lightning Arrester), केमिकल अर्थिंग, SPD और पवनचक्की रखरखाव। स्थापना 1999। +91 94432 82312।',
      h1: 'डिंडीगुल में तड़ित चालक, अर्थिंग और पवनचक्की सेवाएँ (Dindigul)',
    },
  },

  '/service-areas/tiruchirappalli': {
    en: {
      title: 'Lightning Arrester, Chemical Earthing & Solar Services in Trichy',
      description:
        'TOPBAS ESE lightning arresters, chemical earthing, earth pits, Type 1+2 SPDs & industrial solar protection across Tiruchirappalli (Trichy), Thuvakudi & Srirangam. Est. 1999. +91 94432 82312.',
    },
    ta: {
      title: 'திருச்சி இடிதாங்கி, கெமிக்கல் எர்த்திங் & சோலார் சேவை (Trichy / Tiruchirappalli)',
      description:
        'திருச்சி (Tiruchirappalli), துவாக்குடி, ஸ்ரீரங்கம் தொழிற்சாலைகள் & கட்டடங்களுக்கு TOPBAS ESE இடிதாங்கி (Lightning Arrester), கெமிக்கல் எர்த்திங் (Earthing) & SPD நிறுவல். +91 94432 82312.',
      h1: 'திருச்சியில் இடிதாங்கி, எர்த்திங் & சோலார் சேவைகள் (Tiruchirappalli / Trichy)',
    },
    hi: {
      title: 'तिरुचिरापल्ली (त्रिची) में लाइटनिंग अरेस्टर और अर्थिंग सेवाएँ (Trichy)',
      description:
        'तिरुचिरापल्ली (Trichy), थुवाकुडी व श्रीरंगम में फ़ैक्ट्रियों और इमारतों के लिए TOPBAS ESE तड़ित चालक (Lightning Arrester), केमिकल अर्थिंग, SPD और सोलर सुरक्षा। +91 94432 82312।',
      h1: 'तिरुचिरापल्ली (त्रिची) में लाइटनिंग अरेस्टर और अर्थिंग सेवाएँ (Trichy)',
    },
  },

  // ─────────────────────────────── Buyer guides (4 existing + 3 new) ───────────────────────────────
  '/guides/how-many-lightning-arresters-does-a-building-need': {
    en: {
      title: 'Lightning Arrester Range (5–107 m) & Quantity Guide',
      description:
        'How much area does a lightning arrester cover? Compare 5 m copper rod vs 51 m UMBRAECO & 107 m TOPBAS SIRIUS ESE range (Level I–IV) to calculate how many units your building needs.',
    },
    ta: {
      title: 'இடிதாங்கி தூரம் (5m–107m) & எத்தனை தேவை? — வழிகாட்டி',
      description:
        'இடிதாங்கி எவ்வளவு தூரம் பாதுகாக்கும்? காப்பர் கம்பி 5m, UMBRAECO ESE 51m & TOPBAS SIRIUS ESE 107m பாதுகாப்பு ஆரம் (Level I–IV) மற்றும் கட்டடத்துக்கு எத்தனை இடிதாங்கி தேவை கணக்கு.',
      h1: 'இடிதாங்கி எவ்வளவு தூரம் பாதுகாக்கும் & எத்தனை தேவை? (Range & Quantity Guide)',
    },
    hi: {
      title: 'तड़ित चालक की रेंज (5m–107m) — कितना एरिया कवर करता है?',
      description:
        'तड़ित चालक की रेंज कितनी होती है? कॉपर रॉड 5m, UMBRAECO ESE 51m और TOPBAS SIRIUS ESE 107m तक एरिया कवर करता है। घर, फ़ैक्ट्री और छत के लिए सही रेंज व संख्या जानें।',
      h1: 'तड़ित चालक की रेंज कितनी होती है और कितने अरेस्टर चाहिए? (5m–107m Guide)',
    },
  },

  '/guides/earth-pit-resistance-value': {
    en: {
      title: 'Earth Pit Resistance Value Chart (<1–10 Ω) & Testing',
      description:
        'Standard earth pit resistance value chart (with & without grid): <1–2 Ω industrial/grid, <5 Ω general, <10 Ω lightning arrester. 3-point testing method & proven ways to lower high ohms.',
    },
    ta: {
      title: 'எர்த் பிட் மின்தடை மதிப்பு அட்டவணை (<1–10 Ω) & சோதனை',
      description:
        'எர்த் பிட் மின்தடை (Earth Pit Resistance Value) எவ்வளவு இருக்க வேண்டும்? கிரிட்/தொழிற்சாலை (<1–2 Ω), வீடு (<5 Ω) & இடிதாங்கி (<10 Ω) அளவுகள், சோதனை முறை & குறைக்கும் வழிகள்.',
      h1: 'எர்த் பிட் மின்தடை மதிப்பு என்ன இருக்க வேண்டும்? (Earth Pit Resistance Value)',
    },
    hi: {
      title: 'अर्थ पिट प्रतिरोध मान चार्ट (<1–10 Ω) और टेस्टिंग गाइड',
      description:
        'अर्थ पिट का मान (Earth Pit Value in Ohms — ग्रिड के साथ व बिना ग्रिड) कितना होना चाहिए? इंडस्ट्रियल (<1–2 Ω), घर (<5 Ω), लाइटनिंग अरेस्टर (<10 Ω) मानक और टेस्टिंग तरीका।',
      h1: 'अर्थ पिट का प्रतिरोध मान कितना होना चाहिए? (Earth Pit Resistance Value)',
    },
  },

  '/guides/wind-turbine-gearbox-repair-or-replace': {
    en: {
      title: 'WTG Gearbox Overhaul vs. Replace: Decision Guide',
      description:
        'Should you overhaul or replace a wind turbine gearbox? Warning signs, oil & vibration diagnosis, in-tower bearing repair vs crane removal & how to cut WTG downtime in India.',
    },
    ta: {
      title: 'காற்றாலை கியர்பாக்ஸ்: ஓவர்ஹால் vs முழு மாற்றம் வழிகாட்டி',
      description:
        'காற்றாலை கியர்பாக்ஸை (Wind Turbine Gearbox) பழுதுநீக்கலாமா அல்லது மாற்றலாமா? எச்சரிக்கை அறிகுறிகள், ஆயில்/அதிர்வு ஆய்வு, கோபுரத்திலேயே பழுதுநீக்கம் & செலவு ஒப்பீடு.',
      h1: 'காற்றாலை கியர்பாக்ஸ்: பழுதுநீக்கமா அல்லது மாற்றமா? (Gearbox Repair vs Replace)',
    },
    hi: {
      title: 'WTG गियरबॉक्स ओवरहॉल या बदलाव? — निर्णय गाइड',
      description:
        'पवनचक्की गियरबॉक्स (Wind Turbine Gearbox) की मरम्मत कराएँ या नया बदलवाएँ? चेतावनी संकेत, ऑयल व कंपन जाँच, इन-टावर मरम्मत बनाम क्रेन बदलाव और लागत कारक।',
      h1: 'विंड टर्बाइन गियरबॉक्स: मरम्मत या बदलाव? (Gearbox Repair or Replace)',
    },
  },

  '/guides/lightning-protection-system-cost-factors': {
    en: {
      title: 'Lightning Protection System Cost India: Price Guide',
      description:
        'What decides lightning arrester & LPS installation cost in India? Compare ESE vs conventional cost drivers, roof size, earth pits, SPDs & how to compare contractor quotes fairly.',
    },
    ta: {
      title: 'இடிதாங்கி விலை & நிறுவல் செலவு (Price Guide Tamil Nadu)',
      description:
        'தமிழ்நாடு & இந்தியாவில் இடிதாங்கி விலை (Edithangi / Lightning Arrester Cost) எதைப் பொறுத்தது? ESE vs காப்பர் இடிதாங்கி, எர்த் பிட், SPD & சரியான விலைப்புள்ளி ஒப்பிடும் வழிகாட்டி.',
      h1: 'இடிதாங்கி & மின்னல் பாதுகாப்புச் செலவு காரணிகள் (Lightning Protection System Cost)',
    },
    hi: {
      title: 'तड़ित चालक की कीमत और खर्च (Lightning Arrester Cost)',
      description:
        'भारत में तड़ित चालक (Lightning Arrester Price & Cost) लगाने का खर्च किन बातों पर निर्भर करता है? ESE बनाम कॉपर रॉड, अर्थ पिट, SPD और कोटेशन तुलना गाइड।',
      h1: 'लाइटनिंग प्रोटेक्शन सिस्टम की कीमत और खर्च कारक (LPS Cost in India)',
    },
  },

  '/guides/ese-vs-conventional-lightning-arrester': {
    en: {
      title: 'ESE vs. Conventional Lightning Arrester Comparison',
      description:
        'Clear comparison of ESE (TOPBAS SIRIUS 107 m, UMBRAECO 51 m) vs conventional copper Franklin rod (5 m) lightning arresters: coverage, standards, maintenance & best building fit.',
    },
    ta: {
      title: 'ESE vs சாதாரண இடிதாங்கி — எது சிறந்தது? (5m vs 107m)',
      description:
        'ESE இடிதாங்கி (TOPBAS SIRIUS 107m, UMBRAECO 51m) மற்றும் சாதாரண காப்பர் இடிதாங்கி (5m) முழு ஒப்பீடு: பாதுகாப்பு ஆரம், தரநிலைகள், பராமரிப்பு & உங்கள் கட்டடத்துக்கு எது சரி?',
      h1: 'ESE vs சாதாரண இடிதாங்கி — எதைத் தேர்ந்தெடுப்பது? (ESE vs Conventional Arrester)',
    },
    hi: {
      title: 'ESE बनाम साधारण कॉपर तड़ित चालक (5m vs 107m तुलना)',
      description:
        'ESE लाइटनिंग अरेस्टर (TOPBAS SIRIUS 107m, UMBRAECO 51m) और साधारण कॉपर रॉड (5m) की पूरी तुलना: सुरक्षा दायरा, मानक, रखरखाव और आपकी इमारत के लिए सही चुनाव।',
      h1: 'ESE बनाम साधारण लाइटनिंग अरेस्टर — कौन-सा चुनें? (ESE vs Conventional)',
    },
  },

  '/guides/earth-pit-cover-and-earth-rod-buying-guide': {
    en: {
      title: 'Earth Rod & Earth Pit Cover Buying Guide (Copper/GI)',
      description:
        'How to choose the right earthing materials in India: Copper bonded (17.2 mm) vs Class B GI pipe (48 mm) earth rods, CARBOMAXX compound, and 6" polyplastic vs 10" FRP earth pit covers.',
    },
    ta: {
      title: 'எர்த் ராட் & எர்த் பிட் மூடி வாங்கும் வழிகாட்டி (Copper/GI)',
      description:
        'சரியான எர்த்திங் பொருட்களைத் தேர்ந்தெடுப்பது எப்படி? காப்பர் (17.2mm) vs GI எர்த் ராட் (48mm), CARBOMAXX காம்பவுண்ட், 6" பாலிபிளாஸ்டிக் vs 10" FRP எர்த் பிட் மூடி ஒப்பீடு.',
      h1: 'எர்த் ராட் & எர்த் பிட் மூடி வாங்கும் வழிகாட்டி (Earth Rod & Pit Cover Guide)',
    },
    hi: {
      title: 'अर्थ रॉड और अर्थ पिट कवर खरीद गाइड (Copper vs GI)',
      description:
        'भारत में सही अर्थिंग सामग्री कैसे चुनें? कॉपर बॉन्डेड (17.2mm) बनाम GI पाइप अर्थ रॉड (48mm), CARBOMAXX कंपाउंड और 6" पॉलीप्लास्टिक बनाम 10" FRP अर्थ पिट कवर की तुलना।',
      h1: 'अर्थ रॉड और अर्थ पिट कवर खरीद गाइड (Earth Rod & Pit Cover Buying Guide)',
    },
  },

  '/guides/wind-turbine-gearbox-and-generator-maintenance-checklist': {
    en: {
      title: 'Wind Turbine Maintenance Checklist (Gearbox & Gen)',
      description:
        'Practical wind turbine maintenance checklist from 25+ years in India’s wind belts: gearbox oil & bearing checks, in-nacelle generator inspection, hydraulics, PCBs & blade checks.',
    },
    ta: {
      title: 'காற்றாலை கியர்பாக்ஸ் & ஜெனரேட்டர் பராமரிப்பு சரிபார்ப்புப் பட்டியல் (WTG Checklist)',
      description:
        '25+ ஆண்டு காற்றாலை அனுபவத்திலிருந்து WTG பராமரிப்பு வழிகாட்டி: கியர்பாக்ஸ் ஆயில் & பேரிங், ஜெனரேட்டர் வைண்டிங், ஹைட்ராலிக், PCB & பிளேடு ஆய்வுப் பட்டியல்.',
      h1: 'காற்றாலை கியர்பாக்ஸ் & ஜெனரேட்டர் பராமரிப்புப் பட்டியல் (WTG Maintenance Checklist)',
    },
    hi: {
      title: 'विंड टर्बाइन रखरखाव चेकलिस्ट (Gearbox & Generator)',
      description:
        '25+ वर्षों के अनुभव पर आधारित पवनचक्की रखरखाव चेकलिस्ट: गियरबॉक्स ऑयल व बेयरिंग जाँच, जनरेटर वाइंडिंग व स्लीव रिंग, हाइड्रोलिक, PCB और ब्लेड निरीक्षण।',
      h1: 'विंड टर्बाइन गियरबॉक्स और जनरेटर रखरखाव चेकलिस्ट (WTG Maintenance Checklist)',
    },
  },

  // ─────────────────────────────── Rooftop Windmills (New) ───────────────────────────────
  '/rooftop-windmill-installation': {
    en: {
      title: 'Rooftop Windmill & Home Wind Turbine India',
      description:
        'Rooftop windmill & small wind turbine installation for homes, commercial roofs, coastal sites & hybrid solar+wind setups across India. 25+ yrs wind engineering. +91 94432 82312.',
    },
    ta: {
      title: 'வீட்டு கூரை காற்றாலை (Rooftop Windmill India)',
      description:
        'வீடுகள், வணிகக் கட்டடங்கள், கடற்கரை பகுதிகள் & சோலார்+காற்றாலை ஹைப்ரிட் அமைப்புகளுக்கு கூரை காற்றாலை (Rooftop Windmill / Home Wind Turbine). 25+ ஆண்டு அனுபவம். +91 94432 82312.',
      h1: 'வீட்டு & வணிக கூரை காற்றாலை (Rooftop Windmill Installation India)',
    },
    hi: {
      title: 'रूफ़टॉप पवनचक्की — घर के लिए विंड टर्बाइन (India)',
      description:
        'घरों, कमर्शियल छतों, तटीय क्षेत्रों और हाइब्रिड सोलर+विंड सिस्टम के लिए रूफ़टॉप पवनचक्की (Rooftop Windmill / Small Wind Turbine) परामर्श व इंस्टॉलेशन। 25+ वर्ष अनुभव। +91 94432 82312।',
      h1: 'रूफ़टॉप पवनचक्की और होम विंड टर्बाइन (Rooftop Windmill India)',
    },
  },

  // ─────────────────────────────── 3 New GSC-Backed Guides ───────────────────────────────
  '/guides/solar-earthing-and-lightning-protection': {
    en: {
      title: 'Solar Earthing & Lightning Protection Guide India',
      description:
        'How many earth pits for rooftop solar? Complete guide to solar earthing resistance (<2–5 Ω), DC/AC SPDs & non-shading lightning arresters for panels and inverters.',
    },
    ta: {
      title: 'சோலார் எர்த்திங் & இடிதாங்கி வழிகாட்டி (Solar Earthing)',
      description:
        'கூரை சோலார் பேனல்களுக்கு எத்தனை எர்த் பிட் தேவை? சோலார் எர்த்திங் மின்தடை (<2–5 Ω), AC/DC SPD மற்றும் நிழல் விழாமல் இடிதாங்கி பொருத்தும் முழு வழிகாட்டி.',
      h1: 'சோலார் எர்த்திங் & மின்னல் பாதுகாப்பு வழிகாட்டி (Solar Earthing Guide)',
    },
    hi: {
      title: 'सोलर अर्थिंग और लाइटनिंग प्रोटेक्शन गाइड (Solar Panels)',
      description:
        'रूफ़टॉप सोलर के लिए कितने अर्थ पिट चाहिए? सोलर अर्थिंग प्रतिरोध (<2–5 Ω), AC/DC SPD और बिना छाया के लाइटनिंग अरेस्टर लगाने की पूरी गाइड।',
      h1: 'सोलर पैनल अर्थिंग और लाइटनिंग प्रोटेक्शन गाइड (Solar Earthing Guide)',
    },
  },

  '/guides/type-1-vs-type-2-surge-protection-device': {
    en: {
      title: 'Type 1 vs Type 2 vs Type 1+2 SPD: Buying Guide',
      description:
        'Difference between Type 1 (Class B), Type 2 (Class C) and combined Type 1+2 surge protection devices (SPDs) for Indian homes, main panels & factories (Uc, Up, Iimp, In).',
    },
    ta: {
      title: 'Type 1 vs Type 2 vs Type 1+2 SPD வழிகாட்டி (Surge)',
      description:
        'வீடு & தொழிற்சாலை மின் பேனலுக்கு எது சரி? Type 1 (Class B), Type 2 (Class C) மற்றும் Type 1+2 SPD (TOPBAS TB7K320T12L) முழு ஒப்பீடு & வாங்கும் வழிகாட்டி.',
      h1: 'Type 1 vs Type 2 vs Type 1 + 2 சர்ஜ் பாதுகாப்புச் சாதனம் (SPD Guide)',
    },
    hi: {
      title: 'Type 1 vs Type 2 vs Type 1+2 SPD खरीद गाइड (India)',
      description:
        'घर और फ़ैक्ट्री पैनल के लिए कौन-सा SPD सही है? Type 1 (Class B), Type 2 (Class C) और Type 1+2 SPD (TOPBAS TB7K320T12L) की तुलना व रेटिंग गाइड।',
      h1: 'Type 1 बनाम Type 2 बनाम Type 1 + 2 सर्ज प्रोटेक्शन डिवाइस (SPD Guide)',
    },
  },

  '/guides/wind-turbine-converter-pcb-and-hydraulic-faults': {
    en: {
      title: 'WTG Converter, PCB & Hydraulic Faults Repair Guide',
      description:
        'Diagnose and fix wind turbine converter trips, SCR thyristor & control PCB faults, and hydraulic pitch/brake leaks across 225 kW–5 MW WTGs with standby PCB support.',
    },
    ta: {
      title: 'காற்றாலை PCB, கன்வெர்ட்டர் & ஹைட்ராலிக் கோளாறு வழிகாட்டி',
      description:
        '225 kW–5 MW காற்றாலைகளில் அடிக்கடி ஏற்படும் PCB டிரிப், கன்வெர்ட்டர் / SCR தைரிஸ்டர் கோளாறு & ஹைட்ராலிக் கசிவுகளைக் கண்டறிந்து சரிசெய்யும் வழிகாட்டி (E-Lab + Standby PCB).',
      h1: 'காற்றாலை கன்வெர்ட்டர், PCB & ஹைட்ராலிக் பழுதுநீக்க வழிகாட்டி',
    },
    hi: {
      title: 'WTG कन्वर्टर, PCB और हाइड्रोलिक फ़ॉल्ट मरम्मत गाइड',
      description:
        '225 kW–5 MW पवनचक्की में कन्वर्टर ट्रिप, SCR थायरिस्टर, कंट्रोल PCB और हाइड्रोलिक पिच/ब्रेक लीकेज की पहचान और E-Lab व स्टैंडबाय PCB मरम्मत गाइड।',
      h1: 'विंड टर्बाइन कन्वर्टर, PCB और हाइड्रोलिक फ़ॉल्ट गाइड',
    },
  },

  // ─────────────────────────────── 5 New National Location Pages ───────────────────────────────
  '/service-areas/chitradurga-gadag': {
    en: {
      title: 'Windmill O&M & Lightning Protection, Chitradurga',
      description:
        'Windmill O&M (225 kW–5 MW), gearbox overhaul, blade repair, MCR crane support, TOPBAS ESE arresters & earthing in Chitradurga, Gadag & Davanagere, Karnataka. +91 94432 82312.',
    },
    ta: {
      title: 'சித்ரதுர்கா & கடக் காற்றாலை பராமரிப்பு & இடிதாங்கி',
      description:
        'கர்நாடகா சித்ரதுர்கா, கடக் & தாவணகெரே பகுதிகளில் காற்றாலை O&M, கியர்பாக்ஸ் & பிளேடு பழுதுநீக்கம், MCR கிரேன் மற்றும் TOPBAS இடிதாங்கி & எர்த்திங் சேவைகள். +91 94432 82312.',
      h1: 'சித்ரதுர்கா & கடக் காற்றாலை பராமரிப்பு & மின்னல் பாதுகாப்பு',
    },
    hi: {
      title: 'चित्रदुर्ग व गदग (कर्नाटक) पवनचक्की O&M और अर्थिंग',
      description:
        'चित्रदुर्ग, गदग व दावणगेरे (कर्नाटक) में 225 kW–5 MW विंड टर्बाइन O&M, गियरबॉक्स व ब्लेड मरम्मत, MCR क्रेन और TOPBAS लाइटनिंग अरेस्टर व अर्थिंग। +91 94432 82312।',
      h1: 'चित्रदुर्ग और गदग में पवनचक्की रखरखाव व लाइटनिंग प्रोटेक्शन',
    },
  },

  '/service-areas/bengaluru': {
    en: {
      title: 'Lightning Arrester, Earthing & SPD in Bengaluru',
      description:
        'Authorised TOPBAS ESE lightning arresters (107 m), chemical earthing, Type 1+2 SPDs & solar protection for IT parks, factories & apartments in Bengaluru. +91 94432 82312.',
    },
    ta: {
      title: 'பெங்களூரு இடிதாங்கி, எர்த்திங் & SPD (Bengaluru)',
      description:
        'பெங்களூரு அடுக்குமாடிக் கட்டடங்கள், தொழிற்சாலைகள் & IT பூங்காக்களுக்கு TOPBAS ESE இடிதாங்கி (107m), கெமிக்கல் எர்த்திங் & Type 1+2 SPD விநியோகம் & நிறுவல். +91 94432 82312.',
      h1: 'பெங்களூருவில் இடிதாங்கி, கெமிக்கல் எர்த்திங் & SPD சேவைகள்',
    },
    hi: {
      title: 'बेंगलुरु में लाइटनिंग अरेस्टर, अर्थिंग व SPD सप्लायर',
      description:
        'बेंगलुरु में फ़ैक्टरी, अपार्टमेंट और IT पार्क के लिए अधिकृत TOPBAS ESE लाइटनिंग अरेस्टर (107m), केमिकल अर्थिंग और Type 1+2 SPD सप्लाई व इंस्टॉलेशन। +91 94432 82312।',
      h1: 'बेंगलुरु में लाइटनिंग अरेस्टर, केमिकल अर्थिंग और SPD सेवाएँ',
    },
  },

  '/service-areas/kochi-ernakulam': {
    en: {
      title: 'Lightning Arrester & Coastal Earthing, Kochi Kerala',
      description:
        'Corrosion-resistant TOPBAS ESE lightning arresters, copper chemical earthing, Type 1+2 SPDs, solar protection & rooftop wind consultation in Kochi, Kerala. +91 94432 82312.',
    },
    ta: {
      title: 'கொச்சி & எர்ணாகுளம் இடிதாங்கி, எர்த்திங் (Kochi)',
      description:
        'கொச்சி & கேரள கடலோரப் பகுதிகளுக்கு துருப்பிடிக்காத TOPBAS ESE இடிதாங்கி, காப்பர் கெமிக்கல் எர்த்திங், FRP எர்த் பிட், Type 1+2 SPD & சோலார் பாதுகாப்பு. +91 94432 82312.',
      h1: 'கொச்சி & எர்ணாகுளத்தில் இடிதாங்கி, எர்த்திங் & சோலார் சேவைகள்',
    },
    hi: {
      title: 'कोच्चि व एर्नाकुलम (केरल) लाइटनिंग अरेस्टर और अर्थिंग',
      description:
        'कोच्चि व केरल के तटीय क्षेत्रों के लिए जंग-रोधी TOPBAS ESE लाइटनिंग अरेस्टर, कॉपर केमिकल अर्थिंग, FRP पिट, Type 1+2 SPD और सोलर सुरक्षा। +91 94432 82312।',
      h1: 'कोच्चि और एर्नाकुलम में लाइटनिंग अरेस्टर, अर्थिंग व सोलर सेवाएँ',
    },
  },

  '/service-areas/kutch-bhuj': {
    en: {
      title: 'Windmill O&M, Gearbox & Earthing, Kutch Gujarat',
      description:
        'Multi-brand wind turbine O&M, gearbox overhaul, blade repair, WTG spares, TOPBAS ESE arresters & coastal earthing across Kutch, Bhuj & Jamnagar, Gujarat. +91 94432 82312.',
    },
    ta: {
      title: 'கட்ச் & பூஜ் (குஜராத்) காற்றாலை O&M & எர்த்திங்',
      description:
        'குஜராத் கட்ச், பூஜ் & ஜாம்நகர் காற்றாலைகளுக்கு கியர்பாக்ஸ் ஓவர்ஹால், பிளேடு பழுதுநீக்கம், WTG உதிரிபாகங்கள், E-Lab PCB & TOPBAS இடிதாங்கி விநியோகம். +91 94432 82312.',
      h1: 'கட்ச் & குஜராத்தில் காற்றாலை பராமரிப்பு & மின்னல் பாதுகாப்பு',
    },
    hi: {
      title: 'कच्छ व भुज (गुजरात) पवनचक्की O&M, गियरबॉक्स व अर्थिंग',
      description:
        'कच्छ, भुज व जामनगर (गुजरात) में मल्टी-ब्रांड पवनचक्की O&M, गियरबॉक्स ओवरहॉल, ब्लेड मरम्मत, WTG स्पेयर पार्ट्स और TOPBAS लाइटनिंग अरेस्टर सप्लाई। +91 94432 82312।',
      h1: 'कच्छ और गुजरात में पवनचक्की रखरखाव, गियरबॉक्स व अर्थिंग सेवाएँ',
    },
  },

  '/service-areas/satara-sangli': {
    en: {
      title: 'Windmill O&M & Lightning Protection, Satara',
      description:
        'Wind turbine O&M, gearbox overhaul, blade lightning repair, E-Lab PCB repair, WTG spares & TOPBAS earthing across Satara, Sangli, Kolhapur & Pune. +91 94432 82312.',
    },
    ta: {
      title: 'சதாரா & சாங்லி (மகாராஷ்டிரா) காற்றாலை O&M & இடிதாங்கி',
      description:
        'மகாராஷ்டிரா சதாரா, சாங்லி, கோலாப்பூர் & புனே பகுதிகளில் காற்றாலை O&M, கியர்பாக்ஸ், பிளேடு மின்னல் சேதப் பழுதுநீக்கம் & TOPBAS இடிதாங்கி சேவைகள். +91 94432 82312.',
      h1: 'சதாரா & சாங்லியில் காற்றாலை பராமரிப்பு & மின்னல் பாதுகாப்பு',
    },
    hi: {
      title: 'सातारा व सांगली (महाराष्ट्र) पवनचक्की O&M व अर्थिंग',
      description:
        'सातारा, सांगली, कोल्हापुर व पुणे (महाराष्ट्र) में पवनचक्की O&M, गियरबॉक्स ओवरहॉल, ब्लेड मरम्मत, E-Lab PCB व TOPBAS लाइटनिंग अरेस्टर और अर्थिंग। +91 94432 82312।',
      h1: 'सातारा और सांगली में पवनचक्की रखरखाव व लाइटनिंग प्रोटेक्शन',
    },
  },
};

/** Normalize a path to its English base route (strip leading /ta or /hi and trailing slash). */
function normalizePath(path: string): string {
  const clean = path.replace(/^\/(ta|hi)(?=\/|$)/, '') || '/';
  return clean.length > 1 ? clean.replace(/\/+$/, '') : clean;
}

/** Return the tailored SEO override for a route and locale, if defined. */
export function getSeoOverride(path: string, locale: Locale): SeoEntry | undefined {
  return SEO[normalizePath(path)]?.[locale];
}
