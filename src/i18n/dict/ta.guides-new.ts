/** Tamil — comparison tables for existing guides + 3 new buyer guides. */
const dict: Record<string, string> = {
  // ───────────── Existing guides: comparison tables ─────────────
  "Quick comparison of lightning arresters supplied by Henel Engineers": "ஹெனல் இன்ஜினியர்ஸ் வழங்கும் இடிதாங்கிகளின் விரைவு ஒப்பீடு",
  "Arrester Model": "இடிதாங்கி மாடல்",
  "Type": "வகை",
  "Max. Radius (Level IV)": "அதிகபட்ச ஆரம் (Level IV)",
  "Typical Fit": "பொருத்தமான கட்டடங்கள்",
  "Non-electronic ESE (ΔT 60 μs)": "Non-electronic ESE (ΔT 60 μs)",
  "Up to 107 m (5 m mast)": "107 மீ வரை (5 மீ கம்பம்)",
  "Factories, warehouses, campuses, tall towers": "தொழிற்சாலைகள், கிடங்குகள், வளாகங்கள், உயரமான கோபுரங்கள்",
  "Non-electronic ESE (ΔT 10 µs)": "Non-electronic ESE (ΔT 10 µs)",
  "Up to 51 m": "51 மீ வரை",
  "Commercial buildings, institutions, solar rooftops": "வணிகக் கட்டடங்கள், கல்வி நிறுவனங்கள், சோலார் கூரைகள்",
  "Copper Conventional": "காப்பர் சாதாரண இடிதாங்கி",
  "Copper Franklin rod": "காப்பர் ஃபிராங்க்ளின் கம்பி",
  "Copper Franklin rod (100 kA)": "காப்பர் ஃபிராங்க்ளின் கம்பி (100 kA)",
  "5 m": "5 மீ",
  "Small houses, single tanks or masts": "சிறிய வீடுகள், தனித் தொட்டிகள் அல்லது கம்பங்கள்",

  "General earth resistance targets (confirm with your project specification)": "பொதுவான எர்த் மின்தடை இலக்குகள் (உங்கள் திட்ட விவரக்குறிப்புடன் சரிபார்க்கவும்)",
  "Application": "பயன்பாடு",
  "Common Reference Target": "பொதுவான இலக்கு மதிப்பு",
  "Recommended Electrode Setup": "பரிந்துரைக்கப்படும் எர்த்திங் அமைப்பு",
  "Lightning protection earth pit": "இடிதாங்கி எர்த் பிட்",
  "Below 10 Ω (widely used target)": "10 Ω-க்குக் கீழ் (பரவலாகப் பயன்படும் இலக்கு)",
  "Copper bonded or GI rod + CARBOMAXX compound": "காப்பர் பாண்டட் அல்லது GI ராட் + CARBOMAXX காம்பவுண்ட்",
  "Commercial & industrial electrical earthing": "வணிக & தொழிற்சாலை மின் எர்த்திங்",
  "Often specified lower than 10 Ω": "பொதுவாக 10 Ω-க்குக் கீழே குறிப்பிடப்படும்",
  "Multiple spaced electrodes + chemical backfill": "இடைவெளி விட்ட பல எலக்ட்ரோடுகள் + கெமிக்கல் நிரப்புதல்",
  "Substations, power plants & sensitive electronics": "துணை மின்நிலையங்கள், மின்நிலையங்கள் & நுண்ணிய சாதனங்கள்",
  "Lowest resistance per project spec": "திட்ட விவரக்குறிப்பின்படி மிகக் குறைந்த மின்தடை",
  "Interconnected earth grid + copper bonded rods": "ஒன்றிணைக்கப்பட்ட எர்த் கிரிட் + காப்பர் பாண்டட் கம்பிகள்",

  "Repair vs. overhaul vs. replacement at a glance": "பழுதுநீக்கம் vs ஓவர்ஹால் vs மாற்றுதல் — ஒரு பார்வை",
  "Option": "விருப்பம்",
  "Best When": "எப்போது பொருத்தமானது",
  "Crane Needed?": "கிரேன் தேவையா?",
  "Targeted Repair": "குறிப்பிட்ட பழுதுநீக்கம்",
  "Fault is limited to specific bearings, seals or a single gear stage": "பழுது குறிப்பிட்ட பேரிங்குகள், சீல்கள் அல்லது ஒரு கியர் நிலையில் மட்டுமே இருந்தால்",
  "Often in-tower (no crane where fault allows)": "பெரும்பாலும் கோபுரத்திலேயே (பழுது அனுமதித்தால் கிரேன் தேவையில்லை)",
  "Complete Overhaul": "முழுமையான ஓவர்ஹால்",
  "Multiple bearings, shafts or gear stages show widespread wear": "பல பேரிங்குகள், ஷாஃப்டுகள் அல்லது கியர் நிலைகளில் பரவலான தேய்மானம் இருந்தால்",
  "Usually crane removal & workshop rebuild": "பொதுவாக கிரேன் மூலம் இறக்கி வொர்க்‌ஷாப்பில் சீரமைப்பு",
  "Full Replacement": "முழு மாற்றம்",
  "Casing is cracked or repair is no longer economical": "கேசிங் விரிசல் அடைந்தால் அல்லது பழுதுநீக்கம் லாபகரமாக இல்லாவிட்டால்",
  "Heavy-duty crane removal & refitting": "கனரக கிரேன் மூலம் அகற்றிப் புதிதாகப் பொருத்துதல்",

  "Main parts of a complete lightning protection quotation": "முழுமையான இடிதாங்கி விலைப்புள்ளியின் முக்கிய பகுதிகள்",
  "System Component": "அமைப்புப் பகுதி",
  "What Drives the Cost": "செலவைத் தீர்மானிக்கும் காரணிகள்",
  "Air terminal & mast": "இடிதாங்கி (Air terminal) & கம்பம்",
  "ESE (SIRIUS / UMBRAECO) vs conventional rod, mast height and brackets": "ESE (SIRIUS / UMBRAECO) vs சாதாரண கம்பி, கம்ப உயரம் மற்றும் பிராக்கெட்டுகள்",
  "Down conductors & accessories": "டவுன் கண்டக்டர்கள் & உபகரணங்கள்",
  "Building height, conductor route length, clamps and test joints": "கட்டட உயரம், கண்டக்டர் பாதை நீளம், கிளாம்புகள் மற்றும் டெஸ்ட் ஜாயின்ட்கள்",
  "Earthing system & earth pits": "எர்த்திங் அமைப்பு & எர்த் பிட்டுகள்",
  "Number of pits, copper vs GI rods, CARBOMAXX compound and pit covers": "எர்த் பிட் எண்ணிக்கை, காப்பர் vs GI ராட்கள், CARBOMAXX காம்பவுண்ட் & மூடிகள்",
  "Surge protection (SPD)": "சர்ஜ் பாதுகாப்பு (SPD)",
  "Type 1 + 2 SPD at main panel plus secondary SPDs for sensitive loads": "மெயின் பேனலில் Type 1 + 2 SPD மற்றும் நுட்பமான சாதனங்களுக்குக் கூடுதல் SPD-கள்",

  // ───────────── New Guide 1: ESE vs Conventional ─────────────
  "ESE vs Conventional Lightning Arrester": "ESE vs சாதாரண இடிதாங்கி",
  "Compare ESE (TOPBAS SIRIUS 107 m, UMBRAECO 51 m) vs conventional copper Franklin rod (5 m) lightning arresters: coverage, standards, installation and best building fit.":
    "ESE (TOPBAS SIRIUS 107m, UMBRAECO 51m) மற்றும் சாதாரண காப்பர் இடிதாங்கி (5m) ஒப்பீடு: பாதுகாப்பு ஆரம், தரநிலைகள், நிறுவல் மற்றும் சிறந்த கட்டடத் தேர்வு.",
  "ESE vs. Conventional Lightning Arrester: Which Should You Choose?": "ESE vs சாதாரண இடிதாங்கி: எதைத் தேர்ந்தெடுப்பது?",
  "Both ESE (Early Streamer Emission) and conventional copper lightning arresters protect structures from direct lightning strikes, but they cover very different roof sizes. Here is how they compare so you can pick the right system for your building.":
    "ESE (Early Streamer Emission) மற்றும் சாதாரண காப்பர் இடிதாங்கி இரண்டுமே கட்டடங்களை நேரடி மின்னலிலிருந்து பாதுகாக்கின்றன; ஆனால் அவற்றின் பாதுகாப்புப் பரப்பு பெரிதும் வேறுபடுகிறது. உங்கள் கட்டடத்துக்குச் சரியானதைத் தேர்ந்தெடுக்க இதோ முழு ஒப்பீடு.",
  "A conventional copper Franklin rod protects a 5 m radius, making it economical for small houses or single points.":
    "சாதாரண காப்பர் ஃபிராங்க்ளின் கம்பி 5 மீட்டர் ஆரத்தைப் பாதுகாக்கும்; சிறிய வீடுகள் அல்லது தனிப் புள்ளிகளுக்குச் சிக்கனமானது.",
  "An ESE lightning arrester launches an upward streamer earlier (ΔT) and covers a much larger area from one mast — up to 107 m for TOPBAS SIRIUS and 51 m for UMBRAECO (Level IV).":
    "ESE இடிதாங்கி முன்கூட்டியே மேல்நோக்கிய ஸ்ட்ரீமரை (ΔT) வெளியிட்டு, ஒரே கம்பத்திலிருந்து பெரிய பரப்பைப் பாதுகாக்கும் — TOPBAS SIRIUS-க்கு 107 மீ வரை, UMBRAECO-க்கு 51 மீ வரை (Level IV).",
  "Non-electronic ESE arresters require no battery or external power supply, keeping maintenance simple.":
    "Non-electronic ESE இடிதாங்கிகளுக்கு பேட்டரி அல்லது வெளிப்புற மின்சாரம் தேவையில்லை; பராமரிப்பு மிகவும் எளிது.",
  "Both systems still require proper down conductors, low-resistance earthing pits and surge protection devices (SPDs).":
    "இரண்டு அமைப்புகளுக்கும் சரியான டவுன் கண்டக்டர்கள், குறைந்த மின்தடை எர்த் பிட்டுகள் மற்றும் சர்ஜ் பாதுகாப்புச் சாதனங்கள் (SPD) அவசியம்.",
  "Lightning arrester mast installed on a building rooftop under construction": "கட்டப்பட்டு வரும் கட்டடத்தின் கூரையில் நிறுவப்பட்ட இடிதாங்கி கம்பம்",
  "Side-by-side comparison: ESE vs. conventional arrester": "நேரடி ஒப்பீடு: ESE vs சாதாரண இடிதாங்கி",
  "The core difference is protection radius per air terminal. On a small roof, one conventional rod can be enough; on a large industrial shed, school campus or apartment block, an ESE arrester replaces a grid of multiple rods and conductors.":
    "ஒரு ஏர் டெர்மினலின் பாதுகாப்பு ஆரம்தான் முக்கிய வேறுபாடு. சிறிய கூரைக்கு ஒரு சாதாரண கம்பி போதும்; பெரிய தொழிற்சாலை, பள்ளி வளாகம் அல்லது அடுக்குமாடிக் கட்டடத்தில், பல கம்பிகளுக்குப் பதிலாக ஒரே ESE இடிதாங்கி பயன்படும்.",
  "ESE vs. Conventional Lightning Arrester Comparison": "ESE vs சாதாரண இடிதாங்கி ஒப்பீடு",
  "Feature": "அம்சம்",
  "TOPBAS SIRIUS (ESE)": "TOPBAS SIRIUS (ESE)",
  "UMBRAECO (ESE)": "UMBRAECO (ESE)",
  "Max. Protection Radius": "அதிகபட்ச பாதுகாப்பு ஆரம்",
  "Up to 107 m (5 m mast, Level IV)": "107 மீ வரை (5 மீ கம்பம், Level IV)",
  "Up to 51 m (Level IV)": "51 மீ வரை (Level IV)",
  "Impulse / Current Rating": "மின்னோட்டத் திறன் / தரநிலை",
  "NF C 17-102 (2011), CE": "NF C 17-102 (2011), CE",
  "Power / Battery": "மின்சாரம் / பேட்டரி",
  "None required": "தேவையில்லை",
  "Best Suited For": "மிகவும் பொருத்தமானது",
  "Factories, warehouses, campuses, towers": "தொழிற்சாலைகள், கிடங்குகள், வளாகங்கள், கோபுரங்கள்",
  "Commercial buildings, solar rooftops": "வணிகக் கட்டடங்கள், சோலார் கூரைகள்",
  "Houses, small roofs, single tanks": "வீடுகள், சிறிய கூரைகள், தனித் தொட்டிகள்",
  "When a conventional copper arrester makes sense": "சாதாரண காப்பர் இடிதாங்கி எப்போது பொருத்தமானது?",
  "Choose a copper bonded conventional lightning arrester when you are protecting a compact home, a small standalone building, or a single rooftop feature like a water tank or short mast. It is simple, Made in India, rated at 100 kA and economical for small zones.":
    "சிறிய வீடு, தனிக் கட்டடம் அல்லது தண்ணீர்த் தொட்டி போன்ற சிறிய பகுதியைப் பாதுகாக்க காப்பர் பாண்டட் சாதாரண இடிதாங்கியைத் தேர்ந்தெடுக்கலாம். இது எளிமையானது, இந்தியத் தயாரிப்பு, 100 kA திறன் கொண்டது மற்றும் சிறிய பரப்புக்குச் சிக்கனமானது.",
  "When an ESE lightning arrester is the better choice": "ESE இடிதாங்கி எப்போது சிறந்த தேர்வு?",
  "For large factories, warehouses, apartments, hospitals, temples, churches and rooftops with solar panels, one ESE mast avoids drilling dozens of conductor anchor points across the roof. Keeping the roof clear is especially helpful on metal sheet roofs and solar rooftops where shading and penetrations should be kept to a minimum.":
    "பெரிய தொழிற்சாலைகள், கிடங்குகள், அடுக்குமாடிக் கட்டடங்கள், மருத்துவமனைகள், கோயில்கள், தேவாலயங்கள் மற்றும் சோலார் கூரைகளுக்கு, ஒரே ESE கம்பம் கூரையில் பல துளைகள் இடுவதைத் தவிர்க்கிறது. மெட்டல் ஷீட் மற்றும் சோலார் கூரைகளில் நிழல் மற்றும் துளைகளைக் குறைக்க இது மிகவும் உதவுகிறது.",
  "What stays the same for both systems": "இரண்டு அமைப்புகளுக்கும் பொதுவானவை",
  "Whether you pick ESE or conventional, an air terminal never works alone. Both must be installed with dedicated down conductors, test joints, a tested low-resistance earthing system and a Type 1 + 2 surge protection device at the main electrical panel.":
    "ESE அல்லது சாதாரண இடிதாங்கி எதைத் தேர்ந்தெடுத்தாலும், அது தனியாகச் செயல்படாது. இரண்டுக்கும் தனி டவுன் கண்டக்டர்கள், டெஸ்ட் ஜாயின்ட்கள், குறைந்த மின்தடை எர்த்திங் அமைப்பு மற்றும் மெயின் பேனலில் Type 1 + 2 SPD அவசியம்.",
  "Is an ESE lightning arrester better than a conventional copper rod?": "சாதாரண காப்பர் கம்பியை விட ESE இடிதாங்கி சிறந்ததா?",
  "Neither is universally better — it depends on the area to be protected. ESE arresters like TOPBAS SIRIUS (up to 107 m) and UMBRAECO (up to 51 m) are ideal for medium and large buildings, while a 5 m copper conventional rod is economical for small houses and single points.":
    "இரண்டில் எது சிறந்தது என்பது பாதுகாக்க வேண்டிய பரப்பைப் பொறுத்தது. நடுத்தர மற்றும் பெரிய கட்டடங்களுக்கு TOPBAS SIRIUS (107 மீ) மற்றும் UMBRAECO (51 மீ) ESE இடிதாங்கிகள் சிறந்தவை; சிறிய வீடுகளுக்கு 5 மீ காப்பர் சாதாரண கம்பி சிக்கனமானது.",
  "Do ESE lightning arresters require batteries or electricity?": "ESE இடிதாங்கிகளுக்கு பேட்டரி அல்லது மின்சாரம் தேவையா?",
  "No. Both TOPBAS SIRIUS and UMBRAECO supplied by Henel Engineers are non-electronic ESE lightning arresters that need no battery or external power supply.":
    "இல்லை. ஹெனல் இன்ஜினியர்ஸ் வழங்கும் TOPBAS SIRIUS மற்றும் UMBRAECO இரண்டுமே Non-electronic ESE இடிதாங்கிகள்; இவற்றுக்கு பேட்டரி அல்லது மின்சாரம் தேவையில்லை.",
  "How do I choose the right lightning arrester for my site?": "என் கட்டடத்துக்குச் சரியான இடிதாங்கியை எப்படித் தேர்ந்தெடுப்பது?",
  "UMBRAECO ESE lightning arrester": "UMBRAECO ESE இடிதாங்கி",

  // ───────────── New Guide 2: Earth Pit Cover & Earth Rod ─────────────
  "Earth Rod & Earth Pit Cover Buying Guide": "எர்த் ராட் & எர்த் பிட் மூடி வாங்கும் வழிகாட்டி",
  "How to choose between copper bonded (17.2 mm) and Class B GI (48 mm) earth rods, CARBOMAXX backfill compound, and 6-inch polyplastic vs 10-inch FRP earth pit covers.":
    "காப்பர் பாண்டட் (17.2 mm) vs Class B GI (48 mm) எர்த் ராட்கள், CARBOMAXX காம்பவுண்ட் மற்றும் 6-இன்ச் பாலிபிளாஸ்டிக் vs 10-இன்ச் FRP எர்த் பிட் மூடிகளைத் தேர்ந்தெடுக்கும் வழிகாட்டி.",
  "Earth Rod & Earth Pit Cover Buying Guide: Copper vs. GI & Polyplastic vs. FRP": "எர்த் ராட் & எர்த் பிட் மூடி வாங்கும் வழிகாட்டி: காப்பர் vs GI & பாலிபிளாஸ்டிக் vs FRP",
  "A reliable chemical earthing pit depends on three parts working together: the earth rod, the backfill compound around it, and the earth pit chamber cover on top. This guide helps you pick the right combination for your soil and budget.":
    "நம்பகமான கெமிக்கல் எர்த்திங் பிட் மூன்று பகுதிகள் இணைந்து செயல்படுவதைப் பொறுத்தது: எர்த் ராட், அதைச் சுற்றியுள்ள காம்பவுண்ட், மற்றும் மேலே உள்ள எர்த் பிட் மூடி. உங்கள் மண் நிலை மற்றும் பட்ஜெட்டுக்குச் சரியானதைத் தேர்ந்தெடுக்க இந்த வழிகாட்டி உதவும்.",
  "Copper bonded earth rods (17.2 mm, 1–3 m) resist corrosion best, making them ideal for coastal soil, lightning protection and long service life.":
    "காப்பர் பாண்டட் எர்த் ராட்கள் (17.2 mm, 1–3 m) அரிப்பை நன்கு எதிர்க்கும்; கடலோர மண், இடிதாங்கி எர்த்திங் மற்றும் நீண்ட ஆயுளுக்கு மிகவும் ஏற்றவை.",
  "Class B GI pipe earth rods (48 mm, 3 mm wall, 1–3 m) are a strong, economical choice for general residential and commercial earthing.":
    "Class B GI குழாய் எர்த் ராட்கள் (48 mm, 3 mm தடிமன், 1–3 m) பொதுவான வீடு மற்றும் வணிக எர்த்திங்கிற்கு உறுதியான, சிக்கனமான தேர்வு.",
  "CARBOMAXX conductive earthing compound (10 kg & 25 kg bags) improves electrode-to-soil contact in rocky, sandy or dry ground.":
    "CARBOMAXX எர்த்திங் காம்பவுண்ட் (10 kg & 25 kg பைகள்) பாறை, மணல் அல்லது வறண்ட நிலத்தில் எலக்ட்ரோடு–மண் தொடர்பை மேம்படுத்தும்.",
  "Choose a 6-inch polyplastic cover for standard light-duty pits and a 10-inch corrosion-resistant FRP cover for industrial or coastal sites.":
    "சாதாரண பிட்டுகளுக்கு 6-இன்ச் பாலிபிளாஸ்டிக் மூடியும், தொழிற்சாலை அல்லது கடலோரத் தளங்களுக்கு 10-இன்ச் அரிப்பு எதிர்ப்பு FRP மூடியும் தேர்ந்தெடுக்கவும்.",
  "Building under construction equipped with lightning protection and earthing system": "மின்னல் பாதுகாப்பு மற்றும் எர்த்திங் அமைப்பு பொருத்தப்பட்ட கட்டடம்",
  "Copper bonded vs. GI earth rod": "காப்பர் பாண்டட் vs GI எர்த் ராட்",
  "The electrode carries fault and lightning current into the earth. Both copper bonded and GI pipe electrodes are supplied by Henel Engineers in 1 m, 2 m and 3 m lengths.":
    "எலக்ட்ரோடு பழுது மற்றும் மின்னல் மின்னோட்டத்தைப் பூமிக்குள் கொண்டு செல்கிறது. காப்பர் பாண்டட் மற்றும் GI குழாய் எலக்ட்ரோடுகள் இரண்டையும் ஹெனல் இன்ஜினியர்ஸ் 1 m, 2 m, 3 m நீளங்களில் வழங்குகிறது.",
  "Copper Bonded vs. GI Earth Rod Specifications": "காப்பர் பாண்டட் vs GI எர்த் ராட் விவரக்குறிப்புகள்",
  "Specification": "விவரக்குறிப்பு",
  "Copper Bonded Earth Rod": "காப்பர் பாண்டட் எர்த் ராட்",
  "GI Earth Rod": "GI எர்த் ராட்",
  "Copper layer bonded to steel core": "எஃகு மையத்தின் மேல் செம்பு அடுக்கு",
  "Class B GI (galvanised iron) pipe": "Class B GI (கால்வனைஸ்டு இரும்பு) குழாய்",
  "48 mm (3 mm wall thickness)": "48 mm (3 mm சுவர் தடிமன்)",
  "Available Lengths": "கிடைக்கும் நீளங்கள்",
  "1 m, 2 m, 3 m": "1 மீ, 2 மீ, 3 மீ",
  "Minimum Order": "குறைந்தபட்ச ஆர்டர்",
  "1 piece": "1 பீஸ்",
  "Single & project quantities": "தனி & திட்ட அளவுகளில்",
  "Best For": "எதற்குச் சிறந்தது",
  "Coastal/corrosive soil, lightning protection, long life": "கடலோர/அரிக்கும் மண், இடிதாங்கி எர்த்திங், நீண்ட ஆயுள்",
  "Economical electrical & pipe earthing": "சிக்கனமான மின் & குழாய் எர்த்திங்",
  "Polyplastic vs. FRP earth pit chamber cover": "பாலிபிளாஸ்டிக் vs FRP எர்த் பிட் மூடி",
  "An earth pit cover shields the electrode clamp from damage and moisture while letting engineers open the lid for periodic earth resistance testing.":
    "எர்த் பிட் மூடி எலக்ட்ரோடு இணைப்பைச் சேதத்திலிருந்து பாதுகாப்பதோடு, அவ்வப்போது எர்த் மின்தடைச் சோதனை செய்ய மூடியைத் திறக்க எளிதாக உதவுகிறது.",
  "Earth Pit Chamber Cover Comparison": "எர்த் பிட் சேம்பர் மூடி ஒப்பீடு",
  "6-Inch Polyplastic Cover": "6-இன்ச் பாலிபிளாஸ்டிக் மூடி",
  "10-Inch FRP Cover": "10-இன்ச் FRP மூடி",
  "Black polyplastic (polished finish)": "கருப்பு பாலிபிளாஸ்டிக் (பாலிஷ் செய்யப்பட்ட பூச்சு)",
  "Fibre Reinforced Plastic (FRP)": "ஃபைபர் ரீஇன்ஃபோர்ஸ்டு பிளாஸ்டிக் (FRP)",
  "Dimensions (Top × Bottom × Height)": "அளவுகள் (மேல் × அடி × உயரம்)",
  "155 mm × 210 mm × 240 mm": "155 மிமீ × 210 மிமீ × 240 மிமீ",
  "254 mm × 210 mm × 240 mm": "254 மிமீ × 210 மிமீ × 240 மிமீ",
  "Key Advantage": "முக்கிய நன்மை",
  "Compact, economical inspection chamber": "சிறிய, சிக்கனமான ஆய்வு சேம்பர்",
  "Wider 10-inch access & corrosion resistant": "அகலமான 10-இன்ச் அணுகல் & அரிப்பை எதிர்க்கும்",
  "Homes, small commercial pits": "வீடுகள், சிறிய வணிகப் பிட்டுகள்",
  "Industrial plants, coastal & heavy-use sites": "தொழிற்சாலைகள், கடலோர & அதிகப் பயன்பாட்டுத் தளங்கள்",
  "When to add CARBOMAXX earthing compound": "CARBOMAXX எர்த்திங் காம்பவுண்ட் எப்போது சேர்க்க வேண்டும்?",
  "In dry, sandy or rocky soils, a bare earth rod often struggles to maintain low earth resistance through summer. Packing CARBOMAXX earthing compound (available in 10 kg and 25 kg bags, Made in India) around the electrode helps achieve and hold a lower, steadier earth resistance.":
    "வறண்ட, மணல் அல்லது பாறை மண்ணில், வெறும் எர்த் ராட் கோடையில் குறைந்த மின்தடையைத் தக்கவைக்கச் சிரமப்படும். எலக்ட்ரோடைச் சுற்றி CARBOMAXX எர்த்திங் காம்பவுண்ட் (10 kg & 25 kg பைகள், இந்தியத் தயாரிப்பு) நிரப்புவது குறைந்த, நிலையான மின்தடையைப் பெற உதவுகிறது.",
  "Can I buy a single copper bonded earth rod or earth pit cover?": "ஒரு காப்பர் பாண்டட் எர்த் ராட் அல்லது எர்த் பிட் மூடி மட்டும் வாங்க முடியுமா?",
  "Yes. Henel Engineers supplies copper bonded earth rods with a minimum order quantity of 1 piece, as well as GI earth rods, CARBOMAXX bags and earth pit covers for both small and large orders across India.":
    "ஆம். ஹெனல் இன்ஜினியர்ஸ் குறைந்தபட்சம் 1 பீஸ் ஆர்டரிலிருந்தே காப்பர் பாண்டட் எர்த் ராட்களையும், GI ராட்கள், CARBOMAXX பைகள் மற்றும் எர்த் பிட் மூடிகளையும் இந்தியா முழுவதும் வழங்குகிறது.",
  "When should I choose a 10-inch FRP earth pit cover over a 6-inch polyplastic cover?": "6-இன்ச் பாலிபிளாஸ்டிக் மூடியை விட 10-இன்ச் FRP மூடியை எப்போது தேர்ந்தெடுக்க வேண்டும்?",
  "Choose the 10-inch FRP cover when you need corrosion resistance in coastal or industrial environments or wider top access (254 mm) for testing and multiple connections.":
    "கடலோர அல்லது தொழிற்சாலைச் சூழலில் அரிப்பு எதிர்ப்பு தேவைப்படும்போது, அல்லது சோதனைக்கும் பல இணைப்புகளுக்கும் அகலமான (254 mm) மேல் அணுகல் தேவைப்படும்போது 10-இன்ச் FRP மூடியைத் தேர்ந்தெடுக்கவும்.",
  "How do I order earthing materials or full installation?": "எர்த்திங் பொருட்கள் அல்லது முழு நிறுவலை எப்படி ஆர்டர் செய்வது?",
  "FRP earth pit cover (10 inch)": "FRP எர்த் பிட் மூடி (10 இன்ச்)",

  // ───────────── New Guide 3: Wind Turbine Maintenance Checklist ─────────────
  "Wind Turbine Gearbox & Generator Checklist": "காற்றாலை கியர்பாக்ஸ் & ஜெனரேட்டர் பராமரிப்புப் பட்டியல்",
  "Preventive maintenance checklist for wind turbine gearboxes, generators, hydraulics, control PCBs and blades — from 25+ years of WTG O&M experience across India.":
    "இந்தியா முழுவதும் 25+ ஆண்டு WTG O&M அனுபவத்திலிருந்து காற்றாலை கியர்பாக்ஸ், ஜெனரேட்டர், ஹைட்ராலிக், PCB மற்றும் பிளேடு முன்னெச்சரிக்கைப் பராமரிப்புப் பட்டியல்.",
  "Wind Turbine Gearbox & Generator Preventive Maintenance Checklist": "காற்றாலை கியர்பாக்ஸ் & ஜெனரேட்டர் முன்னெச்சரிக்கைப் பராமரிப்புப் பட்டியல்",
  "Unplanned breakdowns during peak wind season cost far more in lost generation than scheduled maintenance. Drawn from more than 25 years of WTG operation and maintenance across India, this checklist covers the core checks that keep turbines generating reliably.":
    "அதிகக் காற்றுக் காலத்தில் எதிர்பாராத பழுது ஏற்படுவது, திட்டமிட்ட பராமரிப்பை விட மிக அதிக மின் உற்பத்தி இழப்பை ஏற்படுத்தும். 25 ஆண்டுகளுக்கும் மேலான WTG அனுபவத்திலிருந்து உருவாக்கப்பட்ட இந்தப் பட்டியல் முக்கிய ஆய்வுகளை விளக்குகிறது.",
  "Regular gearbox oil sampling, filter checks and bearing/vibration monitoring catch early wear before a full failure.":
    "முறையான கியர்பாக்ஸ் ஆயில் சோதனை, ஃபில்டர் ஆய்வு மற்றும் பேரிங்/அதிர்வு கண்காணிப்பு, பெரிய பழுது ஏற்படும் முன்பே தேய்மானத்தைக் கண்டறியும்.",
  "Generator winding insulation, bearing condition and sleeve/slip ring checks prevent costly outages — and many repairs can be done in-nacelle.":
    "ஜெனரேட்டர் வைண்டிங், பேரிங் மற்றும் ஸ்லீவ்/ஸ்லிப் ரிங் ஆய்வுகள் பெரிய நிறுத்தங்களைத் தடுக்கும் — பல பழுதுநீக்கங்களை நாசெல்லிலேயே செய்யலாம்.",
  "Hydraulic units, pitch cylinders, brakes and control PCBs need scheduled inspection so safety systems always respond cleanly.":
    "பாதுகாப்பு அமைப்புகள் சரியாகச் செயல்பட ஹைட்ராலிக் யூனிட்கள், பிட்ச் சிலிண்டர்கள், பிரேக்குகள் மற்றும் கட்டுப்பாட்டு PCB-களைத் திட்டமிட்டு ஆய்வு செய்ய வேண்டும்.",
  "Inspecting blades for cracks, erosion and lightning strikes protects aerodynamic output and structural safety.":
    "பிளேடுகளில் விரிசல், தேய்மானம் மற்றும் மின்னல் சேதத்தை ஆய்வு செய்வது மின் உற்பத்தியையும் பாதுகாப்பையும் உறுதி செய்யும்.",
  "Technician on a wind turbine tower carrying out scheduled maintenance": "காற்றாலைக் கோபுரத்தில் திட்டமிட்ட பராமரிப்புப் பணியில் ஈடுபட்டுள்ள தொழில்நுட்ப வல்லுநர்",
  "Core WTG subsystem inspection checklist": "முக்கிய WTG துணை அமைப்பு ஆய்வுப் பட்டியல்",
  "A structured Comprehensive Maintenance Contract (CMC) checks mechanical, electrical and hydraulic subsystems together during scheduled visits so small issues are fixed before wind season peaks.":
    "திட்டமிட்ட விரிவான பராமரிப்பு ஒப்பந்தம் (CMC), காற்றுக் காலம் உச்சத்தை அடையும் முன்பே இயந்திர, மின் மற்றும் ஹைட்ராலிக் அமைப்புகளை ஒன்றாக ஆய்வு செய்து சிறிய கோளாறுகளைச் சரிசெய்கிறது.",
  "Key preventive maintenance checks across major WTG subsystems": "முக்கிய WTG துணை அமைப்புகளில் மேற்கொள்ளப்படும் முன்னெச்சரிக்கை ஆய்வுகள்",
  "Subsystem": "துணை அமைப்பு",
  "Key Preventive Checks": "முக்கிய முன்னெச்சரிக்கை ஆய்வுகள்",
  "What It Prevents": "எதைத் தடுக்கிறது",
  "Gearbox": "கியர்பாக்ஸ்",
  "Oil sampling & level, filter & magnetic plug, vibration, temperature, bearing & gear tooth check": "ஆயில் சோதனை & அளவு, ஃபில்டர் & மேக்னடிக் பிளக், அதிர்வு, வெப்பநிலை, பேரிங் & கியர் பல் ஆய்வு",
  "Seized bearings, stripped gears, crane-heavy replacements": "பேரிங் இறுகுதல், கியர் சேதம் மற்றும் பெரிய கிரேன் மாற்றச் செலவு",
  "Generator & Transformer": "ஜெனரேட்டர் & டிரான்ஸ்ஃபார்மர்",
  "Winding condition, bearing wear, sleeve/slip ring inspection, terminal tightness": "வைண்டிங் நிலை, பேரிங் தேய்மானம், ஸ்லீவ்/ஸ்லிப் ரிங் ஆய்வு, டெர்மினல் இறுக்கம்",
  "Unplanned electrical trips and burnt windings": "எதிர்பாராத மின் டிரிப் மற்றும் வைண்டிங் எரிதல்",
  "Hydraulic Unit & Brakes": "ஹைட்ராலிக் யூனிட் & பிரேக்குகள்",
  "Pump pressure, pitch cylinder leaks, brake pads, grease pump & oil seals": "பம்ப் அழுத்தம், பிட்ச் சிலிண்டர் கசிவு, பிரேக் பேடுகள், கிரீஸ் பம்ப் & ஆயில் சீல்கள்",
  "Pitch/brake failure and oil leaks": "பிட்ச்/பிரேக் கோளாறு மற்றும் ஆயில் கசிவு",
  "Control PCBs": "கட்டுப்பாட்டு PCB-கள்",
  "Diagnostic logs, board cleanliness, connector integrity (standby PCB ready)": "கோளாறு பதிவுகள், போர்டு சுத்தம், கனெக்டர் நிலை (மாற்று PCB தயார் நிலை)",
  "Prolonged turbine stoppage from control faults": "கட்டுப்பாட்டுக் கோளாறால் காற்றாலை நீண்ட நேரம் நிற்பதைத் தடுக்கும்",
  "Rotor Blades": "ரோட்டர் பிளேடுகள்",
  "Visual check for cracks, leading-edge erosion and lightning strike damage": "விரிசல், முனைத் தேய்மானம் மற்றும் மின்னல் சேதத்துக்கான நேரடி ஆய்வு",
  "Output loss and progressive structural damage": "மின் உற்பத்தி இழப்பு மற்றும் தொடர் கட்டமைப்புச் சேதம்",
  "Reducing downtime when a fault is found": "கோளாறு கண்டறியப்படும்போது நிறுத்த நேரத்தைக் குறைப்பது",
  "Even well-maintained turbines experience component wear over decades of operation. Three field practices significantly cut machine downtime:":
    "நன்கு பராமரிக்கப்படும் காற்றாலைகளிலும் பல ஆண்டு இயக்கத்தில் தேய்மானம் ஏற்படும். மூன்று கள நடைமுறைகள் நிறுத்த நேரத்தை வெகுவாகக் குறைக்கின்றன:",
  "In-tower gearbox servicing and in-nacelle generator rewinding wherever the fault allows, avoiding crane mobilisation delays":
    "பழுது அனுமதிக்கும் இடங்களில் கோபுரத்திலேயே கியர்பாக்ஸ் சர்வீஸ் மற்றும் நாசெல்லிலேயே ஜெனரேட்டர் ரீவைண்டிங் செய்வதால் கிரேன் தாமதம் தவிர்க்கப்படுகிறது",
  "Keeping a standby PCB available so the turbine continues generating while the faulty board is repaired":
    "பழுதான போர்டு சரிசெய்யப்படும்போது காற்றாலை தொடர்ந்து இயங்க மாற்று (Standby) PCB தயாராக வைத்திருத்தல்",
  "Having mechanical, electrical, spare-parts sourcing and 24x7 breakdown teams under a single O&M provider":
    "இயந்திர, மின், உதிரிபாக விநியோகம் மற்றும் 24x7 பழுது உதவி ஆகிய அனைத்தும் ஒரே O&M நிறுவனத்தில் இருப்பது",
  "Windmill O&M from Henel Engineers": "ஹெனல் இன்ஜினியர்ஸின் காற்றாலை O&M சேவைகள்",
  "Henel Engineers manages 30+ active Comprehensive Maintenance Contracts (CMC) and supports 7+ WTG makes across India, backed by dedicated field technicians, service vehicles, spare parts supply and 24x7 breakdown support.":
    "ஹெனல் இன்ஜினியர்ஸ் இந்தியா முழுவதும் 30+ நடப்பு விரிவான பராமரிப்பு ஒப்பந்தங்களை (CMC) நிர்வகித்து, 7+ WTG வகைகளுக்கு அர்ப்பணிக்கப்பட்ட களக் குழுக்கள், வாகனங்கள், உதிரிபாகங்கள் மற்றும் 24x7 பழுது உதவியுடன் சேவை செய்கிறது.",
  "How does a Comprehensive Maintenance Contract (CMC) help prevent breakdowns?": "விரிவான பராமரிப்பு ஒப்பந்தம் (CMC) பழுதுகளைத் தடுக்க எப்படி உதவுகிறது?",
  "A CMC combines scheduled preventive inspections, oil and component checks, fault diagnosis and 24x7 breakdown support so developing faults are caught before peak wind season.":
    "CMC என்பது திட்டமிட்ட முன்னெச்சரிக்கை ஆய்வுகள், ஆயில் மற்றும் பாகச் சோதனைகள், கோளாறு கண்டறிதல் மற்றும் 24x7 பழுது உதவியை இணைத்து, காற்றுக் காலம் உச்சத்தை அடையும் முன்பே பழுதுகளைக் கண்டறிகிறது.",
  "Can generator rewinding and bearing replacement be done without a crane?": "கிரேன் இல்லாமல் ஜெனரேட்டர் ரீவைண்டிங் மற்றும் பேரிங் மாற்றம் செய்ய முடியுமா?",
  "Wherever possible, Henel Engineers carries out generator rewinding and bearing replacement inside the nacelle without dismantling the generator, reducing crane costs and downtime.":
    "முடிந்த இடங்களில் எல்லாம், ஜெனரேட்டரைக் கீழே இறக்காமல் நாசெல்லுக்குள்ளேயே ஹெனல் இன்ஜினியர்ஸ் ரீவைண்டிங் மற்றும் பேரிங் மாற்றம் செய்கிறது; இதனால் கிரேன் செலவும் நிறுத்த நேரமும் குறைகிறது.",
  "How do I discuss a WTG maintenance contract or inspection?": "WTG பராமரிப்பு ஒப்பந்தம் அல்லது ஆய்வைப் பற்றி எப்படிப் பேசுவது?",
  "Generator & transformer rewinding": "ஜெனரேட்டர் & டிரான்ஸ்ஃபார்மர் ரீவைண்டிங்",
  "Hydraulic servicing & PCB repair": "ஹைட்ராலிக் சர்வீஸ் & PCB பழுதுநீக்கம்",
};
export default dict;
