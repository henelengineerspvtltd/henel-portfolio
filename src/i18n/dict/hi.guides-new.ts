/** Hindi — comparison tables for existing guides + 3 new buyer guides. */
const dict: Record<string, string> = {
  // ───────────── Existing guides: comparison tables ─────────────
  "Quick comparison of lightning arresters supplied by Henel Engineers": "हेनेल इंजीनियर्स द्वारा आपूर्ति किए जाने वाले लाइटनिंग अरेस्टर की त्वरित तुलना",
  "Arrester Model": "अरेस्टर मॉडल",
  "Type": "प्रकार",
  "Max. Radius (Level IV)": "अधिकतम दायरा (Level IV)",
  "Typical Fit": "उपयुक्त इमारतें",
  "Non-electronic ESE (ΔT 60 μs)": "नॉन-इलेक्ट्रॉनिक ESE (ΔT 60 μs)",
  "Up to 107 m (5 m mast)": "107 मी तक (5 मी मास्ट)",
  "Factories, warehouses, campuses, tall towers": "फ़ैक्ट्रियाँ, गोदाम, कैंपस, ऊँचे टावर",
  "Non-electronic ESE (ΔT 10 µs)": "नॉन-इलेक्ट्रॉनिक ESE (ΔT 10 µs)",
  "Up to 51 m": "51 मी तक",
  "Commercial buildings, institutions, solar rooftops": "व्यावसायिक इमारतें, संस्थान, सोलर रूफ़टॉप",
  "Copper Conventional": "कॉपर साधारण तड़ित चालक",
  "Copper Franklin rod": "कॉपर फ़्रैंकलिन रॉड",
  "Copper Franklin rod (100 kA)": "कॉपर फ़्रैंकलिन रॉड (100 kA)",
  "5 m": "5 मी",
  "Small houses, single tanks or masts": "छोटे घर, अकेली टंकी या छोटा मास्ट",

  "General earth resistance targets (confirm with your project specification)": "सामान्य अर्थ प्रतिरोध लक्ष्य (अपने प्रोजेक्ट स्पेसिफ़िकेशन से पुष्टि करें)",
  "Application": "उपयोग",
  "Common Reference Target": "सामान्य संदर्भ लक्ष्य",
  "Recommended Electrode Setup": "सुझाई गई अर्थिंग व्यवस्था",
  "Lightning protection earth pit": "लाइटनिंग प्रोटेक्शन अर्थ पिट",
  "Below 10 Ω (widely used target)": "10 Ω से कम (व्यापक रूप से प्रयुक्त लक्ष्य)",
  "Copper bonded or GI rod + CARBOMAXX compound": "कॉपर बॉन्डेड या GI रॉड + CARBOMAXX कंपाउंड",
  "Commercial & industrial electrical earthing": "व्यावसायिक और औद्योगिक इलेक्ट्रिकल अर्थिंग",
  "Often specified lower than 10 Ω": "अक्सर 10 Ω से कम निर्धारित",
  "Multiple spaced electrodes + chemical backfill": "उचित दूरी पर कई इलेक्ट्रोड + केमिकल बैकफ़िल",
  "Substations, power plants & sensitive electronics": "सबस्टेशन, पावर प्लांट और संवेदनशील इलेक्ट्रॉनिक्स",
  "Lowest resistance per project spec": "प्रोजेक्ट स्पेसिफ़िकेशन के अनुसार न्यूनतम प्रतिरोध",
  "Interconnected earth grid + copper bonded rods": "इंटरकनेक्टेड अर्थ ग्रिड + कॉपर बॉन्डेड रॉड",

  "Repair vs. overhaul vs. replacement at a glance": "मरम्मत बनाम ओवरहॉल बनाम बदलाव — एक नज़र में",
  "Option": "विकल्प",
  "Best When": "कब सबसे उपयुक्त",
  "Crane Needed?": "क्या क्रेन चाहिए?",
  "Targeted Repair": "सीमित मरम्मत (Repair)",
  "Fault is limited to specific bearings, seals or a single gear stage": "जब खराबी केवल कुछ बेयरिंग, सील या एक गियर स्टेज तक सीमित हो",
  "Often in-tower (no crane where fault allows)": "अक्सर टावर में ही (खराबी अनुमति दे तो क्रेन नहीं चाहिए)",
  "Complete Overhaul": "पूरा ओवरहॉल (Overhaul)",
  "Multiple bearings, shafts or gear stages show widespread wear": "जब कई बेयरिंग, शाफ़्ट या गियर स्टेज में व्यापक घिसाव हो",
  "Usually crane removal & workshop rebuild": "आमतौर पर क्रेन से उतारकर वर्कशॉप में रीबिल्ड",
  "Full Replacement": "पूरा बदलाव (Replacement)",
  "Casing is cracked or repair is no longer economical": "जब केसिंग टूट गई हो या मरम्मत किफ़ायती न रह गई हो",
  "Heavy-duty crane removal & refitting": "हैवी-ड्यूटी क्रेन से उतारना और नया लगाना",

  "Main parts of a complete lightning protection quotation": "संपूर्ण लाइटनिंग प्रोटेक्शन कोटेशन के मुख्य हिस्से",
  "System Component": "सिस्टम का हिस्सा",
  "What Drives the Cost": "खर्च तय करने वाले कारक",
  "Air terminal & mast": "एयर टर्मिनल और मास्ट",
  "ESE (SIRIUS / UMBRAECO) vs conventional rod, mast height and brackets": "ESE (SIRIUS / UMBRAECO) बनाम साधारण रॉड, मास्ट की ऊँचाई और ब्रैकेट",
  "Down conductors & accessories": "डाउन कंडक्टर और एक्सेसरीज़",
  "Building height, conductor route length, clamps and test joints": "इमारत की ऊँचाई, कंडक्टर मार्ग की लंबाई, क्लैम्प और टेस्ट जॉइंट",
  "Earthing system & earth pits": "अर्थिंग सिस्टम और अर्थ पिट",
  "Number of pits, copper vs GI rods, CARBOMAXX compound and pit covers": "पिट की संख्या, कॉपर बनाम GI रॉड, CARBOMAXX कंपाउंड और पिट कवर",
  "Surge protection (SPD)": "सर्ज प्रोटेक्शन (SPD)",
  "Type 1 + 2 SPD at main panel plus secondary SPDs for sensitive loads": "मेन पैनल पर Type 1 + 2 SPD और संवेदनशील उपकरणों के लिए अतिरिक्त SPD",

  // ───────────── New Guide 1: ESE vs Conventional ─────────────
  "ESE vs Conventional Lightning Arrester": "ESE बनाम साधारण लाइटनिंग अरेस्टर",
  "Compare ESE (TOPBAS SIRIUS 107 m, UMBRAECO 51 m) vs conventional copper Franklin rod (5 m) lightning arresters: coverage, standards, installation and best building fit.":
    "ESE (TOPBAS SIRIUS 107m, UMBRAECO 51m) बनाम साधारण कॉपर फ़्रैंकलिन रॉड (5m) तड़ित चालक की तुलना: सुरक्षा दायरा, मानक, इंस्टॉलेशन और सही इमारत।",
  "ESE vs. Conventional Lightning Arrester: Which Should You Choose?": "ESE बनाम साधारण लाइटनिंग अरेस्टर: कौन-सा चुनें?",
  "Both ESE (Early Streamer Emission) and conventional copper lightning arresters protect structures from direct lightning strikes, but they cover very different roof sizes. Here is how they compare so you can pick the right system for your building.":
    "ESE (अर्ली स्ट्रीमर एमिशन) और साधारण कॉपर तड़ित चालक दोनों इमारतों को सीधी बिजली से बचाते हैं, लेकिन दोनों के सुरक्षा दायरे में बड़ा अंतर है। अपनी इमारत के लिए सही विकल्प चुनने हेतु यह तुलना देखें।",
  "A conventional copper Franklin rod protects a 5 m radius, making it economical for small houses or single points.":
    "साधारण कॉपर फ़्रैंकलिन रॉड 5 मीटर दायरे की रक्षा करती है, इसलिए छोटे घरों या एकल बिंदु के लिए किफ़ायती है।",
  "An ESE lightning arrester launches an upward streamer earlier (ΔT) and covers a much larger area from one mast — up to 107 m for TOPBAS SIRIUS and 51 m for UMBRAECO (Level IV).":
    "ESE लाइटनिंग अरेस्टर पहले ऊपर की ओर स्ट्रीमर (ΔT) छोड़ता है और एक ही मास्ट से बड़ा क्षेत्र कवर करता है — TOPBAS SIRIUS 107 मी और UMBRAECO 51 मी तक (Level IV)।",
  "Non-electronic ESE arresters require no battery or external power supply, keeping maintenance simple.":
    "नॉन-इलेक्ट्रॉनिक ESE अरेस्टर को बैटरी या बाहरी बिजली की ज़रूरत नहीं होती, जिससे रखरखाव आसान रहता है।",
  "Both systems still require proper down conductors, low-resistance earthing pits and surge protection devices (SPDs).":
    "दोनों सिस्टम के साथ सही डाउन कंडक्टर, कम प्रतिरोध वाले अर्थ पिट और सर्ज प्रोटेक्शन डिवाइस (SPD) ज़रूरी हैं।",
  "Lightning arrester mast installed on a building rooftop under construction": "निर्माणाधीन इमारत की छत पर लगा लाइटनिंग अरेस्टर मास्ट",
  "Side-by-side comparison: ESE vs. conventional arrester": "सीधी तुलना: ESE बनाम साधारण अरेस्टर",
  "The core difference is protection radius per air terminal. On a small roof, one conventional rod can be enough; on a large industrial shed, school campus or apartment block, an ESE arrester replaces a grid of multiple rods and conductors.":
    "मुख्य अंतर प्रति एयर टर्मिनल सुरक्षा दायरे का है। छोटी छत पर एक साधारण रॉड पर्याप्त हो सकती है; बड़े औद्योगिक शेड, स्कूल कैंपस या अपार्टमेंट में एक ESE अरेस्टर कई रॉड व कंडक्टर की जगह ले लेता है।",
  "ESE vs. Conventional Lightning Arrester Comparison": "ESE बनाम साधारण लाइटनिंग अरेस्टर तुलना",
  "Feature": "विशेषता",
  "TOPBAS SIRIUS (ESE)": "TOPBAS SIRIUS (ESE)",
  "UMBRAECO (ESE)": "UMBRAECO (ESE)",
  "Max. Protection Radius": "अधिकतम सुरक्षा दायरा",
  "Up to 107 m (5 m mast, Level IV)": "107 मी तक (5 मी मास्ट, Level IV)",
  "Up to 51 m (Level IV)": "51 मी तक (Level IV)",
  "Impulse / Current Rating": "इम्पल्स / करंट रेटिंग",
  "NF C 17-102 (2011), CE": "NF C 17-102 (2011), CE",
  "Power / Battery": "बिजली / बैटरी",
  "None required": "आवश्यक नहीं",
  "Best Suited For": "सबसे उपयुक्त",
  "Factories, warehouses, campuses, towers": "फ़ैक्ट्रियाँ, गोदाम, कैंपस, टावर",
  "Commercial buildings, solar rooftops": "व्यावसायिक इमारतें, सोलर रूफ़टॉप",
  "Houses, small roofs, single tanks": "घर, छोटी छतें, अकेली पानी की टंकी",
  "When a conventional copper arrester makes sense": "साधारण कॉपर अरेस्टर कब सही रहता है?",
  "Choose a copper bonded conventional lightning arrester when you are protecting a compact home, a small standalone building, or a single rooftop feature like a water tank or short mast. It is simple, Made in India, rated at 100 kA and economical for small zones.":
    "छोटे घर, छोटी स्वतंत्र इमारत या छत की पानी की टंकी जैसे एकल बिंदु के लिए कॉपर बॉन्डेड साधारण लाइटनिंग अरेस्टर चुनें। यह सरल, भारत में निर्मित, 100 kA रेटेड और छोटे दायरे के लिए किफ़ायती है।",
  "When an ESE lightning arrester is the better choice": "ESE लाइटनिंग अरेस्टर कब बेहतर विकल्प है?",
  "For large factories, warehouses, apartments, hospitals, temples, churches and rooftops with solar panels, one ESE mast avoids drilling dozens of conductor anchor points across the roof. Keeping the roof clear is especially helpful on metal sheet roofs and solar rooftops where shading and penetrations should be kept to a minimum.":
    "बड़ी फ़ैक्ट्रियों, गोदामों, अपार्टमेंट, अस्पतालों, मंदिरों, चर्चों और सोलर पैनल वाली छतों पर एक ESE मास्ट छत में दर्जनों ड्रिलिंग से बचाता है। मेटल शीट और सोलर छतों पर छाया व छेद कम रखने में यह बहुत उपयोगी है।",
  "What stays the same for both systems": "दोनों सिस्टम में क्या एक जैसा रहता है?",
  "Whether you pick ESE or conventional, an air terminal never works alone. Both must be installed with dedicated down conductors, test joints, a tested low-resistance earthing system and a Type 1 + 2 surge protection device at the main electrical panel.":
    "चाहे ESE चुनें या साधारण अरेस्टर, कोई भी एयर टर्मिनल अकेले काम नहीं करता। दोनों के साथ अलग डाउन कंडक्टर, टेस्ट जॉइंट, परीक्षित कम-प्रतिरोध अर्थिंग सिस्टम और मेन पैनल पर Type 1 + 2 SPD ज़रूरी है।",
  "Is an ESE lightning arrester better than a conventional copper rod?": "क्या ESE लाइटनिंग अरेस्टर साधारण कॉपर रॉड से बेहतर है?",
  "Neither is universally better — it depends on the area to be protected. ESE arresters like TOPBAS SIRIUS (up to 107 m) and UMBRAECO (up to 51 m) are ideal for medium and large buildings, while a 5 m copper conventional rod is economical for small houses and single points.":
    "कोई एक हर जगह बेहतर नहीं है — यह सुरक्षित किए जाने वाले क्षेत्र पर निर्भर करता है। मध्यम और बड़ी इमारतों के लिए TOPBAS SIRIUS (107 मी) व UMBRAECO (51 मी) ESE अरेस्टर उपयुक्त हैं, जबकि छोटे घरों के लिए 5 मी कॉपर साधारण रॉड किफ़ायती है।",
  "Do ESE lightning arresters require batteries or electricity?": "क्या ESE लाइटनिंग अरेस्टर को बैटरी या बिजली चाहिए?",
  "No. Both TOPBAS SIRIUS and UMBRAECO supplied by Henel Engineers are non-electronic ESE lightning arresters that need no battery or external power supply.":
    "नहीं। हेनेल इंजीनियर्स द्वारा दिए जाने वाले TOPBAS SIRIUS और UMBRAECO दोनों नॉन-इलेक्ट्रॉनिक ESE अरेस्टर हैं, जिन्हें बैटरी या बिजली नहीं चाहिए।",
  "How do I choose the right lightning arrester for my site?": "अपनी साइट के लिए सही लाइटनिंग अरेस्टर कैसे चुनूँ?",
  "UMBRAECO ESE lightning arrester": "UMBRAECO ESE लाइटनिंग अरेस्टर",

  // ───────────── New Guide 2: Earth Pit Cover & Earth Rod ─────────────
  "Earth Rod & Earth Pit Cover Buying Guide": "अर्थ रॉड और अर्थ पिट कवर खरीद गाइड",
  "How to choose between copper bonded (17.2 mm) and Class B GI (48 mm) earth rods, CARBOMAXX backfill compound, and 6-inch polyplastic vs 10-inch FRP earth pit covers.":
    "कॉपर बॉन्डेड (17.2 mm) बनाम क्लास B GI (48 mm) अर्थ रॉड, CARBOMAXX कंपाउंड और 6-इंच पॉलीप्लास्टिक बनाम 10-इंच FRP अर्थ पिट कवर चुनने का तरीका।",
  "Earth Rod & Earth Pit Cover Buying Guide: Copper vs. GI & Polyplastic vs. FRP": "अर्थ रॉड और अर्थ पिट कवर खरीद गाइड: कॉपर बनाम GI व पॉलीप्लास्टिक बनाम FRP",
  "A reliable chemical earthing pit depends on three parts working together: the earth rod, the backfill compound around it, and the earth pit chamber cover on top. This guide helps you pick the right combination for your soil and budget.":
    "भरोसेमंद केमिकल अर्थिंग पिट तीन चीज़ों के सही मेल से बनता है: अर्थ रॉड, उसके चारों ओर बैकफ़िल कंपाउंड और ऊपर अर्थ पिट चैंबर कवर। यह गाइड मिट्टी और बजट के अनुसार सही चुनाव में मदद करती है।",
  "Copper bonded earth rods (17.2 mm, 1–3 m) resist corrosion best, making them ideal for coastal soil, lightning protection and long service life.":
    "कॉपर बॉन्डेड अर्थ रॉड (17.2 mm, 1–3 m) जंग से सबसे बेहतर बचती हैं — तटीय मिट्टी, लाइटनिंग प्रोटेक्शन और लंबी उम्र के लिए आदर्श।",
  "Class B GI pipe earth rods (48 mm, 3 mm wall, 1–3 m) are a strong, economical choice for general residential and commercial earthing.":
    "क्लास B GI पाइप अर्थ रॉड (48 mm, 3 mm मोटाई, 1–3 m) सामान्य घरेलू और व्यावसायिक अर्थिंग के लिए मज़बूत व किफ़ायती विकल्प हैं।",
  "CARBOMAXX conductive earthing compound (10 kg & 25 kg bags) improves electrode-to-soil contact in rocky, sandy or dry ground.":
    "CARBOMAXX अर्थिंग कंपाउंड (10 kg व 25 kg बैग) पथरीली, रेतीली या सूखी मिट्टी में इलेक्ट्रोड व ज़मीन का संपर्क बेहतर करता है।",
  "Choose a 6-inch polyplastic cover for standard light-duty pits and a 10-inch corrosion-resistant FRP cover for industrial or coastal sites.":
    "सामान्य पिट के लिए 6-इंच पॉलीप्लास्टिक कवर और औद्योगिक या तटीय साइटों के लिए 10-इंच जंग-रोधी FRP कवर चुनें।",
  "Building under construction equipped with lightning protection and earthing system": "लाइटनिंग प्रोटेक्शन और अर्थिंग सिस्टम से सुसज्जित निर्माणाधीन इमारत",
  "Copper bonded vs. GI earth rod": "कॉपर बॉन्डेड बनाम GI अर्थ रॉड",
  "The electrode carries fault and lightning current into the earth. Both copper bonded and GI pipe electrodes are supplied by Henel Engineers in 1 m, 2 m and 3 m lengths.":
    "इलेक्ट्रोड फ़ॉल्ट और बिजली के करंट को ज़मीन में ले जाता है। हेनेल इंजीनियर्स कॉपर बॉन्डेड और GI पाइप दोनों इलेक्ट्रोड 1 m, 2 m और 3 m लंबाई में देती है।",
  "Copper Bonded vs. GI Earth Rod Specifications": "कॉपर बॉन्डेड बनाम GI अर्थ रॉड स्पेसिफ़िकेशन",
  "Specification": "विवरण",
  "Copper Bonded Earth Rod": "कॉपर बॉन्डेड अर्थ रॉड",
  "GI Earth Rod": "GI अर्थ रॉड",
  "Copper layer bonded to steel core": "स्टील कोर पर जुड़ी तांबे की परत",
  "Class B GI (galvanised iron) pipe": "क्लास B GI (गैल्वनाइज़्ड आयरन) पाइप",
  "48 mm (3 mm wall thickness)": "48 mm (3 mm दीवार मोटाई)",
  "Available Lengths": "उपलब्ध लंबाई",
  "1 m, 2 m, 3 m": "1 मी, 2 मी, 3 मी",
  "Minimum Order": "न्यूनतम ऑर्डर",
  "1 piece": "1 पीस",
  "Single & project quantities": "सिंगल और प्रोजेक्ट मात्रा में",
  "Best For": "किसके लिए श्रेष्ठ",
  "Coastal/corrosive soil, lightning protection, long life": "तटीय/संक्षारक मिट्टी, लाइटनिंग प्रोटेक्शन, लंबी उम्र",
  "Economical electrical & pipe earthing": "किफ़ायती इलेक्ट्रिकल व पाइप अर्थिंग",
  "Polyplastic vs. FRP earth pit chamber cover": "पॉलीप्लास्टिक बनाम FRP अर्थ पिट चैंबर कवर",
  "An earth pit cover shields the electrode clamp from damage and moisture while letting engineers open the lid for periodic earth resistance testing.":
    "अर्थ पिट कवर इलेक्ट्रोड क्लैम्प को नुकसान से बचाता है और समय-समय पर अर्थ प्रतिरोध परीक्षण के लिए ढक्कन खोलने की आसान सुविधा देता है।",
  "Earth Pit Chamber Cover Comparison": "अर्थ पिट चैंबर कवर तुलना",
  "6-Inch Polyplastic Cover": "6-इंच पॉलीप्लास्टिक कवर",
  "10-Inch FRP Cover": "10-इंच FRP कवर",
  "Black polyplastic (polished finish)": "काला पॉलीप्लास्टिक (पॉलिश फ़िनिश)",
  "Fibre Reinforced Plastic (FRP)": "फ़ाइबर रीइन्फ़ोर्स्ड प्लास्टिक (FRP)",
  "Dimensions (Top × Bottom × Height)": "आयाम (ऊपर × नीचे × ऊँचाई)",
  "155 mm × 210 mm × 240 mm": "155 मिमी × 210 मिमी × 240 मिमी",
  "254 mm × 210 mm × 240 mm": "254 मिमी × 210 मिमी × 240 मिमी",
  "Key Advantage": "मुख्य लाभ",
  "Compact, economical inspection chamber": "कॉम्पैक्ट और किफ़ायती इंस्पेक्शन चैंबर",
  "Wider 10-inch access & corrosion resistant": "चौड़ा 10-इंच एक्सेस और जंग-रोधी",
  "Homes, small commercial pits": "घर और छोटे व्यावसायिक पिट",
  "Industrial plants, coastal & heavy-use sites": "औद्योगिक प्लांट, तटीय व भारी उपयोग वाली साइटें",
  "When to add CARBOMAXX earthing compound": "CARBOMAXX अर्थिंग कंपाउंड कब डालें?",
  "In dry, sandy or rocky soils, a bare earth rod often struggles to maintain low earth resistance through summer. Packing CARBOMAXX earthing compound (available in 10 kg and 25 kg bags, Made in India) around the electrode helps achieve and hold a lower, steadier earth resistance.":
    "सूखी, रेतीली या पथरीली मिट्टी में अकेली अर्थ रॉड गर्मियों में कम प्रतिरोध नहीं रख पाती। इलेक्ट्रोड के चारों ओर CARBOMAXX अर्थिंग कंपाउंड (10 kg व 25 kg बैग, भारत में निर्मित) भरने से कम और स्थिर प्रतिरोध मिलता है।",
  "Can I buy a single copper bonded earth rod or earth pit cover?": "क्या मैं एक कॉपर बॉन्डेड अर्थ रॉड या अर्थ पिट कवर खरीद सकता हूँ?",
  "Yes. Henel Engineers supplies copper bonded earth rods with a minimum order quantity of 1 piece, as well as GI earth rods, CARBOMAXX bags and earth pit covers for both small and large orders across India.":
    "हाँ। हेनेल इंजीनियर्स न्यूनतम 1 पीस ऑर्डर से कॉपर बॉन्डेड अर्थ रॉड, GI रॉड, CARBOMAXX बैग और अर्थ पिट कवर पूरे भारत में देती है।",
  "When should I choose a 10-inch FRP earth pit cover over a 6-inch polyplastic cover?": "6-इंच पॉलीप्लास्टिक की जगह 10-इंच FRP अर्थ पिट कवर कब चुनें?",
  "Choose the 10-inch FRP cover when you need corrosion resistance in coastal or industrial environments or wider top access (254 mm) for testing and multiple connections.":
    "जब तटीय या औद्योगिक माहौल में जंग-रोधी मजबूती चाहिए या टेस्टिंग व कई कनेक्शन के लिए चौड़ा (254 mm) ऊपरी खुला हिस्सा चाहिए, तो 10-इंच FRP कवर चुनें।",
  "How do I order earthing materials or full installation?": "अर्थिंग सामग्री या पूरा इंस्टॉलेशन कैसे ऑर्डर करें?",
  "FRP earth pit cover (10 inch)": "FRP अर्थ पिट कवर (10 इंच)",

  // ───────────── New Guide 3: Wind Turbine Maintenance Checklist ─────────────
  "Wind Turbine Gearbox & Generator Checklist": "विंड टर्बाइन गियरबॉक्स और जनरेटर चेकलिस्ट",
  "Preventive maintenance checklist for wind turbine gearboxes, generators, hydraulics, control PCBs and blades — from 25+ years of WTG O&M experience across India.":
    "पूरे भारत में 25+ वर्षों के WTG O&M अनुभव पर आधारित विंड टर्बाइन गियरबॉक्स, जनरेटर, हाइड्रोलिक, कंट्रोल PCB और ब्लेड की निवारक रखरखाव चेकलिस्ट।",
  "Wind Turbine Gearbox & Generator Preventive Maintenance Checklist": "विंड टर्बाइन गियरबॉक्स और जनरेटर निवारक रखरखाव चेकलिस्ट",
  "Unplanned breakdowns during peak wind season cost far more in lost generation than scheduled maintenance. Drawn from more than 25 years of WTG operation and maintenance across India, this checklist covers the core checks that keep turbines generating reliably.":
    "तेज़ हवा के मौसम में अचानक ब्रेकडाउन से होने वाला बिजली उत्पादन नुकसान नियमित रखरखाव के खर्च से कहीं अधिक होता है। 25+ वर्षों के WTG अनुभव से बनी यह चेकलिस्ट सभी मुख्य जाँच कवर करती है।",
  "Regular gearbox oil sampling, filter checks and bearing/vibration monitoring catch early wear before a full failure.":
    "नियमित गियरबॉक्स ऑयल सैंपलिंग, फ़िल्टर जाँच और बेयरिंग/कंपन निगरानी बड़े ब्रेकडाउन से पहले शुरुआती घिसाव पकड़ लेती है।",
  "Generator winding insulation, bearing condition and sleeve/slip ring checks prevent costly outages — and many repairs can be done in-nacelle.":
    "जनरेटर वाइंडिंग, बेयरिंग और स्लीव/स्लिप रिंग की जाँच महँगे आउटेज रोकती है — और कई मरम्मत नैसेल में ही हो सकती हैं।",
  "Hydraulic units, pitch cylinders, brakes and control PCBs need scheduled inspection so safety systems always respond cleanly.":
    "सुरक्षा प्रणालियाँ हमेशा ठीक से काम करें, इसके लिए हाइड्रोलिक यूनिट, पिच सिलेंडर, ब्रेक और कंट्रोल PCB का नियमित निरीक्षण ज़रूरी है।",
  "Inspecting blades for cracks, erosion and lightning strikes protects aerodynamic output and structural safety.":
    "ब्लेड में दरार, घिसाव और बिजली से नुकसान की जाँच उत्पादन और ढाँचे की सुरक्षा बनाए रखती है।",
  "Technician on a wind turbine tower carrying out scheduled maintenance": "विंड टर्बाइन टावर पर नियमित रखरखाव करता तकनीशियन",
  "Core WTG subsystem inspection checklist": "मुख्य WTG उप-प्रणाली निरीक्षण चेकलिस्ट",
  "A structured Comprehensive Maintenance Contract (CMC) checks mechanical, electrical and hydraulic subsystems together during scheduled visits so small issues are fixed before wind season peaks.":
    "सुव्यवस्थित कॉम्प्रिहेंसिव मेंटेनेंस कॉन्ट्रैक्ट (CMC) नियमित विज़िट में मैकेनिकल, इलेक्ट्रिकल और हाइड्रोलिक हिस्सों की एक साथ जाँच करता है ताकि विंड सीज़न से पहले छोटी खामियाँ ठीक हो जाएँ।",
  "Key preventive maintenance checks across major WTG subsystems": "प्रमुख WTG उप-प्रणालियों में मुख्य निवारक रखरखाव जाँच",
  "Subsystem": "उप-प्रणाली",
  "Key Preventive Checks": "मुख्य निवारक जाँच",
  "What It Prevents": "किस नुकसान से बचाता है",
  "Gearbox": "गियरबॉक्स",
  "Oil sampling & level, filter & magnetic plug, vibration, temperature, bearing & gear tooth check": "ऑयल सैंपलिंग व स्तर, फ़िल्टर व मैग्नेटिक प्लग, कंपन, तापमान, बेयरिंग और गियर दाँतों की जाँच",
  "Seized bearings, stripped gears, crane-heavy replacements": "बेयरिंग जाम होना, गियर टूटना और महँगा क्रेन बदलाव",
  "Generator & Transformer": "जनरेटर और ट्रांसफ़ॉर्मर",
  "Winding condition, bearing wear, sleeve/slip ring inspection, terminal tightness": "वाइंडिंग स्थिति, बेयरिंग घिसाव, स्लीव/स्लिप रिंग निरीक्षण, टर्मिनल कसावट",
  "Unplanned electrical trips and burnt windings": "अचानक इलेक्ट्रिकल ट्रिप और वाइंडिंग जलना",
  "Hydraulic Unit & Brakes": "हाइड्रोलिक यूनिट और ब्रेक",
  "Pump pressure, pitch cylinder leaks, brake pads, grease pump & oil seals": "पंप प्रेशर, पिच सिलेंडर रिसाव, ब्रेक पैड, ग्रीस पंप और ऑयल सील",
  "Pitch/brake failure and oil leaks": "पिच/ब्रेक विफलता और ऑयल रिसाव",
  "Control PCBs": "कंट्रोल PCB",
  "Diagnostic logs, board cleanliness, connector integrity (standby PCB ready)": "डायग्नोस्टिक लॉग, बोर्ड सफ़ाई, कनेक्टर जाँच (स्टैंडबाय PCB तैयार)",
  "Prolonged turbine stoppage from control faults": "कंट्रोल फ़ॉल्ट के कारण टर्बाइन का लंबे समय तक बंद रहना",
  "Rotor Blades": "रोटर ब्लेड",
  "Visual check for cracks, leading-edge erosion and lightning strike damage": "दरार, किनारों के घिसाव और बिजली से हुए नुकसान का निरीक्षण",
  "Output loss and progressive structural damage": "उत्पादन हानि और बढ़ता संरचनात्मक नुकसान",
  "Reducing downtime when a fault is found": "खराबी मिलने पर डाउनटाइम कैसे कम करें?",
  "Even well-maintained turbines experience component wear over decades of operation. Three field practices significantly cut machine downtime:":
    "अच्छी तरह रखरखाव किए गए टर्बाइन में भी दशकों के संचालन में पुर्ज़े घिसते हैं। तीन फ़ील्ड तरीके मशीन का डाउनटाइम काफ़ी घटाते हैं:",
  "In-tower gearbox servicing and in-nacelle generator rewinding wherever the fault allows, avoiding crane mobilisation delays":
    "जहाँ खराबी अनुमति दे, टावर में ही गियरबॉक्स सर्विस और नैसेल में जनरेटर रिवाइंडिंग — जिससे क्रेन की देरी और खर्च बचता है",
  "Keeping a standby PCB available so the turbine continues generating while the faulty board is repaired":
    "स्टैंडबाय PCB तैयार रखना ताकि खराब बोर्ड की मरम्मत के दौरान टर्बाइन बिजली बनाता रहे",
  "Having mechanical, electrical, spare-parts sourcing and 24x7 breakdown teams under a single O&M provider":
    "मैकेनिकल, इलेक्ट्रिकल, स्पेयर पार्ट्स आपूर्ति और 24x7 ब्रेकडाउन टीम का एक ही O&M प्रदाता के पास होना",
  "Windmill O&M from Henel Engineers": "हेनेल इंजीनियर्स की पवनचक्की O&M सेवाएँ",
  "Henel Engineers manages 30+ active Comprehensive Maintenance Contracts (CMC) and supports 7+ WTG makes across India, backed by dedicated field technicians, service vehicles, spare parts supply and 24x7 breakdown support.":
    "हेनेल इंजीनियर्स पूरे भारत में 30+ सक्रिय कॉम्प्रिहेंसिव मेंटेनेंस कॉन्ट्रैक्ट (CMC) संभालती है और 7+ WTG मेक का समर्थन करती है — समर्पित फ़ील्ड टीम, वाहन, स्पेयर पार्ट्स और 24x7 ब्रेकडाउन सहायता के साथ।",
  "How does a Comprehensive Maintenance Contract (CMC) help prevent breakdowns?": "कॉम्प्रिहेंसिव मेंटेनेंस कॉन्ट्रैक्ट (CMC) ब्रेकडाउन रोकने में कैसे मदद करता है?",
  "A CMC combines scheduled preventive inspections, oil and component checks, fault diagnosis and 24x7 breakdown support so developing faults are caught before peak wind season.":
    "CMC नियमित निवारक निरीक्षण, ऑयल व पुर्ज़ों की जाँच, फ़ॉल्ट डायग्नोसिस और 24x7 ब्रेकडाउन सहायता को जोड़ता है ताकि पीक विंड सीज़न से पहले ही खराबी पकड़ी जा सके।",
  "Can generator rewinding and bearing replacement be done without a crane?": "क्या क्रेन के बिना जनरेटर रिवाइंडिंग और बेयरिंग बदलाव हो सकता है?",
  "Wherever possible, Henel Engineers carries out generator rewinding and bearing replacement inside the nacelle without dismantling the generator, reducing crane costs and downtime.":
    "जहाँ भी संभव हो, हेनेल इंजीनियर्स जनरेटर को उतारे बिना नैसेल के अंदर ही रिवाइंडिंग और बेयरिंग बदलाव करती है, जिससे क्रेन खर्च और डाउनटाइम कम होता है।",
  "How do I discuss a WTG maintenance contract or inspection?": "WTG रखरखाव अनुबंध या निरीक्षण पर बात कैसे करें?",
  "Generator & transformer rewinding": "जनरेटर और ट्रांसफ़ॉर्मर रिवाइंडिंग",
  "Hydraulic servicing & PCB repair": "हाइड्रोलिक सर्विसिंग और PCB मरम्मत",
};
export default dict;
