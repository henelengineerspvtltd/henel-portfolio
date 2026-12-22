import type { FaqItem } from './structured-data';

/**
 * Real-world "What should I do?" problem-solving & troubleshooting FAQs for /faq.
 * Zero extra URLs added — expands /faq, FAQPage JSON-LD, and /llms-full.txt cleanly.
 */

export const lightningProblemFaqs: FaqItem[] = [
  {
    question: 'Lightning struck near my house and burnt my TV, AC, inverter, or Wi-Fi router — what should I do?',
    answer:
      'First switch off the main breaker and check for burnt smell, melted sockets, or tripped ELCB/RCCB before touching any appliance. Even a strike 100–500 metres away sends a high-voltage surge through overhead power lines and broadband cables. To stop repeat damage during future storms, install proper chemical earthing, a Type 1+2 Surge Protection Device (SPD) at the main distribution board, and an ESE or conventional lightning arrester. Call Henel Engineers on +91 94432 82312 for a site inspection.',
  },
  {
    question: 'Why did my appliances burn during lightning even when the wall switch was turned OFF?',
    answer:
      'A standard wall switch only separates contacts by a few millimetres, which a multi-kilovolt lightning surge can easily jump across. Surges also travel through the neutral wire, earth wire, Dish TV coaxial cable, and broadband router line even when switches are off. Complete protection requires a main-panel Surge Protection Device (SPD) combined with low-resistance earthing.',
  },
  {
    question: 'My MCB, ELCB, or RCCB keeps tripping during thunderstorms and heavy rain — why?',
    answer:
      'Frequent RCCB/ELCB tripping during rain usually happens because of moisture entering outdoor junction boxes, leaking garden/terrace lights, high neutral-to-earth voltage, or transient lightning surges on the incoming supply. Have an electrician isolate damp outdoor circuits, verify earth pit resistance, and fit a Type 1+2 SPD at the main board.',
  },
  {
    question: 'Can lightning surges travel through Dish TV, CCTV, broadband/LAN, or solar DC cables?',
    answer:
      'Yes. Any metal conductor entering a building from outside — including DTH dish cables, outdoor CCTV wiring, Ethernet/fiber-media power lines, and rooftop solar DC strings — can carry induced lightning surges straight into TVs, NVRs, routers, and inverters. Proper bonding, dedicated earthing, and surge protection stop these pathways.',
  },
  {
    question: 'Does installing a lightning arrester attract more lightning to my house?',
    answer:
      'No. A lightning arrester does not increase the chance of lightning striking your area. When a lightning leader approaches within striking distance anyway, the air terminal intercepts it at a controlled high point and diverts the current safely into the earth pit instead of letting it hit your roof slab, water tank, or electrical wiring.',
  },
  {
    question: 'Lightning hit our factory CNC machine, VFD, or PLC panel — how do we stop repeat board failures?',
    answer:
      'Industrial electronics like CNC controllers, VFDs, and PLCs are damaged by both direct strikes and ground potential rise (GPR) from nearby strikes. Stopping repeat downtime requires three layers working together: an external ESE lightning arrester (such as TOPBAS SIRIUS up to 107 m radius), low-resistance chemical earthing with bonded pits, and Type 1+2 SPDs on the main LT panel and critical drives. Henel Engineers designs and installs industrial LPS across India.',
  },
  {
    question: 'Can a lightning arrester be installed on an already-built house without breaking concrete?',
    answer:
      'Yes. On completed houses and commercial buildings, the lightning arrester mast is anchored neatly on the terrace parapet or lift room, the insulated/clamped down conductor is routed cleanly along an exterior wall corner, and the earth pit is installed in the setback or garden area without breaking interior slabs or plaster.',
  },
  {
    question: 'Is a rooftop overhead water tank, solar frame, or metal shed at higher lightning risk?',
    answer:
      'Yes. The highest exposed points on a roof — such as concrete water tanks, metallic solar mounting structures, GI sheds, and elevator machine rooms — are the most likely strike points. A properly elevated lightning arrester mast placed above the highest roof feature protects both the structure and rooftop solar equipment.',
  },
  {
    question: 'Should I unplug my TV, fridge, AC, and Wi-Fi router during a thunderstorm?',
    answer:
      'If your building does not yet have a Type 1+2 Surge Protection Device (SPD) and verified earthing, unplugging sensitive electronics (TV, Wi-Fi router, computer, and Dish TV cable) before a storm arrives is a smart precaution. Once a proper SPD and earthing system are installed, your appliances stay protected automatically even when you are away.',
  },
  {
    question: 'My house is on a hilltop, open farmland, or near a coastal area — is a conventional rod enough or do I need ESE?',
    answer:
      'A single conventional copper rod covers roughly a 5-metre radius, which is only suitable for compact roofs. For exposed hilltop homes, large bungalows, estates, or wide roofs, a non-electronic ESE lightning arrester (such as UMBRAECO up to 51 m or TOPBAS SIRIUS up to 107 m at Level IV) protects the entire structure and surrounding yard from a single mast.',
  },
  {
    question: 'What happens if a lightning arrester is connected to the same earth pit as house earthing?',
    answer:
      'Connecting a lightning down conductor directly into your regular domestic appliance earth pit without proper equipotential bonding can inject massive lightning voltage directly into every earthed metal appliance inside the house. Lightning arresters should have dedicated earth pits, properly bonded at ground level through an equipotential bonding bar or SPD as per engineering standards.',
  },
  {
    question: 'Why do I need a Surge Protection Device (SPD) at the main panel if I already have a roof lightning arrester?',
    answer:
      'A roof lightning arrester protects the physical building from direct lightning fire and structural damage, while a Surge Protection Device (SPD) protects indoor wiring, TVs, ACs, inverters, and machinery from voltage spikes travelling in through EB/utility power lines. Both work together for complete protection.',
  },
  {
    question: 'My neighbour has a tall building or lightning arrester — does that protect my house too?',
    answer:
      'Not reliably. Protection radius depends on the arrester type, mast height, and protection level, and a neighbour’s building offers zero protection against electrical surges entering through your EB power line or side-flash strikes. Each building should have its own assessed earthing, SPD, and lightning protection.',
  },
  {
    question: 'Can lightning damage a submersible borewell pump or agricultural motor starter?',
    answer:
      'Yes. Open rural power lines and long submersible cables pick up strong induced surges during thunderstorms, burning motor windings and starters. Installing proper earthing at the starter panel along with a suitable Surge Protection Device (SPD) significantly reduces monsoon motor burnouts.',
  },
  {
    question: 'Why do LED street lights and outdoor CCTV cameras fail repeatedly during monsoon storms?',
    answer:
      'Outdoor LED drivers and IP cameras sit on exposed poles and exterior walls with long power/data cable runs, making them prime targets for induced lightning surges. Proper pole earthing, shielded cabling, and panel-level surge protection drastically cut repeat replacements.',
  },
  {
    question: 'How do I check if an existing old lightning arrester on my building is still working?',
    answer:
      'Check for loose mast clamps, corroded or broken down-conductor strips/cables, missing test joints, rusted earth rod clamps, and measure the earth pit resistance with a digital earth tester. Henel Engineers inspects, tests, and upgrades existing lightning protection and earthing systems.',
  },
  {
    question: 'Does a lightning arrester need annual maintenance or battery replacement?',
    answer:
      'Non-electronic ESE arresters (like TOPBAS SIRIUS and UMBRAECO) and conventional copper rods contain no batteries or electronics. Routine annual inspection before the monsoon — checking mast fasteners, down conductor continuity, SPD status indicators, and earth pit resistance — keeps the system reliable for years.',
  },
  {
    question: 'Why did my voltage stabilizer or UPS fail to stop a lightning surge?',
    answer:
      'Standard voltage stabilizers and home UPS units are designed to correct slow grid voltage fluctuations (like 160V–270V), not microsecond multi-kilovolt lightning impulses. A dedicated Type 1+2 Surge Protection Device (SPD) rated for lightning impulse currents (such as TOPBAS TB7K320T12L) is required to clamp lightning surges safely to earth.',
  },
  {
    question: 'Can lightning protection be installed safely on temples, church steeples, or heritage buildings?',
    answer:
      'Yes. Henel Engineers has extensive field experience installing neat, unobtrusive lightning arresters and earthing systems on temple gopurams, church steeples, schools, hospitals, and tall structures across Tamil Nadu, Kerala, and India without spoiling architectural aesthetics.',
  },
  {
    question: 'What is the safest way to route a lightning down conductor on a finished building wall?',
    answer:
      'The down conductor should follow the shortest, straightest exterior path from the air terminal to the earth pit without sharp 90-degree bends, kept clear of windows, balconies, and telecom/power cables, with a dedicated test joint box above ground for periodic earth testing.',
  },
];

export const earthingProblemFaqs: FaqItem[] = [
  {
    question: 'I get a mild electric shock when touching my fridge, washing machine, or inverter body — why and how do I fix it?',
    answer:
      'A tingling shock on metal appliance bodies is the classic sign of missing, broken, or high-resistance earthing (sometimes combined with internal leakage in a wet appliance). Without a low-resistance path to ground, stray leakage voltage sits on the metal cabinet and passes through your body. Install a proper chemical earth pit and verify continuity from your wall sockets to the earth bar.',
  },
  {
    question: 'Why am I getting an electric shock from bathroom taps, geyser water, or metal doors during rain?',
    answer:
      'Shock from wet taps or metal frames happens when an appliance (commonly a water heater/geyser, pump motor, or damp wall wire) leaks current into metal plumbing or wet masonry while the building’s earthing or RCCB/ELCB is missing or ineffective. Switch off the geyser breaker immediately, install a working 30 mA RCCB, and upgrade the building earthing system.',
  },
  {
    question: 'My Neutral-to-Earth (N–E) voltage is above 2V to 5V — is it dangerous and how do I reduce it?',
    answer:
      'Yes. High Neutral-to-Earth voltage (above 2V for sensitive electronics or above 5V in general circuits) causes appliance shocks, inverter/UPS faults, PLC errors, and equipment damage. It is usually caused by a dried-out or poor earth pit, loose neutral connections at the DB, or unbalanced phase loads. Re-doing the earth pit with chemical earthing (copper bonded rod + CARBOMAXX compound) and tightening neutral links brings N–E voltage back to safe limits.',
  },
  {
    question: 'My earth pit resistance is above 5 Ohms in rocky or dry soil — how can I bring it down?',
    answer:
      'In rocky, sandy, or dry soil, conventional pipe/plate earthing often exceeds 5–10 Ohms. You can lower resistance by switching to chemical earthing using a copper bonded earth rod packed with conductive backfill compound (such as TOPBAS CARBOMAXX), increasing pit depth where possible, or connecting two or more earth pits in parallel spaced at least twice the electrode length apart.',
  },
  {
    question: 'My old salt-and-charcoal earth pit dried up or corroded — should I switch to chemical earthing?',
    answer:
      'Yes. Traditional salt-and-charcoal pits corrode GI pipes quickly and lose conductivity every summer when the soil dries out. Chemical earthing using a corrosion-resistant copper bonded earth rod and conductive earthing compound (like CARBOMAXX) maintains stable low earth resistance for years with minimal maintenance.',
  },
  {
    question: 'Why does my line tester glow on both phase and neutral, or on metal appliance bodies?',
    answer:
      'A tester glowing on neutral or on appliance bodies indicates either a loose/open neutral connection in the distribution board or poor/missing earthing causing floating voltage. Do not ignore it — have an electrical technician inspect the main neutral terminal and test your earth pit resistance immediately.',
  },
  {
    question: 'How often should I pour water into a chemical earth pit vs. conventional GI pipe earthing?',
    answer:
      'Conventional GI pipe pits with salt and charcoal typically need watering every 1–2 weeks in dry summer months. Properly installed chemical earth pits using CARBOMAXX backfill compound retain moisture far better and usually need only occasional seasonal checks and watering during extreme dry spells.',
  },
  {
    question: 'Why do computers, servers, CNC machines, or hospital equipment reboot randomly due to earthing?',
    answer:
      'Sensitive digital power supplies and microcontrollers require a clean, stable reference ground (typically below 1–2 Ohms with N–E voltage under 2V). High earth resistance or noisy shared earthing causes data corruption, sensor errors, and unexpected resets. Dedicated copper chemical earthing solves this reliably.',
  },
  {
    question: 'Should solar panels, solar inverter, and lightning arrester have separate earth pits?',
    answer:
      'Yes. Standard best practice for rooftop and commercial solar plants is separate dedicated earth pits for DC structure/frame earthing, AC inverter/DB earthing, and the lightning arrester (LA) — properly engineered and bonded as required so lightning currents do not damage the inverter.',
  },
  {
    question: 'My house is near the coast (Kanyakumari, Thoothukudi, or Trivandrum) — why did my GI earth rod rust so fast?',
    answer:
      'Saline coastal soil and high humidity rapidly corrode ordinary galvanized iron (GI) pipes and thin clamps. For coastal homes, ports, and factories, Henel Engineers recommends corrosion-resistant copper bonded earth rods (17.2 mm), CARBOMAXX compound, and 10-inch FRP earth pit covers that will not rust.',
  },
  {
    question: 'What is the ideal earth pit resistance value for a home, factory, transformer, and lightning arrester?',
    answer:
      'As a practical Indian engineering rule of thumb (IS 3043), homes and general buildings target below 5 Ohms (ideally under 2–3 Ohms), factories and transformers target below 1–2 Ohms, sensitive IT/CNC/medical equipment targets below 1 Ohm, and lightning protection earth pits are kept as low as practical (typically under 10 Ohms per pit and lower when interconnected).',
  },
  {
    question: 'How can I test my home or factory earth pit without digging it up?',
    answer:
      'If your pit has an accessible polyplastic or FRP earth pit chamber cover and a bolted test link, a technician can disconnect the test link and measure exact earth resistance in minutes using a 3-pole digital earth tester (fall-of-potential method) or clamp earth tester without any digging.',
  },
  {
    question: 'Why does my home inverter hum loudly or trip during monsoon humidity?',
    answer:
      'Monsoon moisture increases wall and wiring leakage currents and exposes weak earthing or voltage spikes on the incoming line. Checking earth resistance, tightening neutral connections, and adding surge protection helps inverters run quietly and safely through the rainy season.',
  },
  {
    question: 'What happens if a house or commercial building has no earthing at all?',
    answer:
      'Without earthing, fault current from a damaged wire or appliance has nowhere safe to discharge, creating severe electric shock hazards, preventing MCBs/RCCBs from tripping reliably, allowing surge protectors (SPDs) to fail, and causing frequent damage to inverters, ACs, and motors.',
  },
  {
    question: 'Copper bonded earth rod vs. GI earth rod — which lasts longer in wet or coastal soil?',
    answer:
      'A 17.2 mm copper bonded earth rod lasts significantly longer than a GI pipe in moist, acidic, or coastal soil because copper resists corrosion and maintains conductivity over many years. Class B 48 mm GI pipe rods remain an economical choice for dry inland general earthing.',
  },
  {
    question: 'Why do I need a polyplastic or FRP earth pit chamber cover instead of concreting over the earth rod?',
    answer:
      'Burying an earth rod under solid concrete makes it impossible to inspect corroded clamps, test earth resistance, or pour water during summer. A 6-inch polyplastic or 10-inch corrosion-resistant FRP earth pit cover protects the electrode from traffic and dirt while keeping it accessible for testing.',
  },
  {
    question: 'How many earth pits does an ESE lightning arrester need?',
    answer:
      'Most ESE lightning arrester installations use at least 2 to 3 dedicated earth pits interconnected in a crow-foot or grid layout to safely disperse high-impulse lightning currents and keep earth resistance low even in dry soil.',
  },
  {
    question: 'Can poor earthing damage new inverter ACs, LED TVs, or cause frequent PCB failures?',
    answer:
      'Yes. Modern inverter ACs, refrigerators, washing machines, and LED TVs contain sensitive power-electronic PCBs that rely on a clean earth reference for internal EMI filters and surge suppression. Poor earthing is one of the top hidden causes of repeat appliance PCB failures in India.',
  },
];

export const windmillProblemFaqs: FaqItem[] = [
  {
    question: 'My wind turbine gearbox is overheating or making loud metallic noise — what should I do immediately?',
    answer:
      'Stop the turbine safely right away and do not force restarts. Continued operation with a spalled bearing or chipped gear tooth can destroy the entire gearbox casing and multiply repair costs. Inspect magnetic plugs, oil filters, and bearing temperatures first, then call Henel Engineers’ 24x7 breakdown team on +91 94432 82312 for rapid borescope/in-tower diagnosis.',
  },
  {
    question: 'We found metal chips in the gearbox oil filter or magnetic plug — can we keep running the turbine?',
    answer:
      'No. Visible metallic flakes or chips in the oil filter or magnetic plug indicate active bearing or gear-tooth wear. Stopping the WTG early often allows an economical in-tower bearing/shaft repair or planned workshop overhaul instead of a catastrophic failure requiring full gearbox replacement.',
  },
  {
    question: 'When can a wind turbine gearbox be repaired in-tower vs. needing a heavy crane?',
    answer:
      'Faults in the high-speed shaft, intermediate bearings, oil seals, oil cooler, or lubrication power pack can often be repaired in-tower without crane mobilization. Planetary stage damage, main shaft issues, or full multi-stage overhauls require lowering the gearbox — which Henel Engineers handles end-to-end with our dedicated in-house MCR crane team for 225 kW to 5 MW turbines.',
  },
  {
    question: 'My windmill stopped with a control card, PCB, or SCR thyristor fault — how fast can it restart?',
    answer:
      'Instead of waiting weeks or months for expensive OEM replacement boards, Henel Engineers diagnoses and repairs nacelle control cards, SCR thyristor trigger modules, and converter/inverter PCBs in our Electronics Lab (E-Lab) at component level — and supplies a standby PCB wherever available so your turbine returns to generation fast.',
  },
  {
    question: 'Do you provide a standby PCB so my turbine does not sit idle during peak Tamil Nadu wind season?',
    answer:
      'Yes. Peak May–September wind downtime is costly. Wherever compatible modules are in stock, Henel Engineers provides a standby PCB while your original control card is repaired and bench-tested in our E-Lab.',
  },
  {
    question: 'Lightning struck our wind turbine blade or the blade tip cracked — should we stop the machine immediately?',
    answer:
      'Yes. Running a blade with a lightning puncture, trailing-edge split, or tip crack allows moisture ingress and aerodynamic stress that can quickly turn a repairable crack into a catastrophic blade failure. Henel Engineers provides on-site blade inspection, composite patching, lightning receptor checks, and crane-assisted single-blade removal.',
  },
  {
    question: 'Can a single damaged wind turbine blade be removed without lowering the whole 3-blade rotor?',
    answer:
      'Yes, on compatible turbine models and site pad layouts, Henel Engineers’ dedicated crane and rigging team performs single-blade removal as well as full 3-blade rotor de-installation and mounting — saving time and crane cost during Major Component Replacement (MCR).',
  },
  {
    question: 'Our wind turbine generator is overheating, smells burnt, or failed a Megger insulation test — what next?',
    answer:
      'Keep the turbine isolated and perform winding resistance, Megger insulation, and bearing checks immediately. Depending on the damage, Henel Engineers performs in-nacelle generator rewinding and bearing replacement wherever possible, or uses our crane team for full generator removal and workshop overhaul.',
  },
  {
    question: 'Can a windmill generator be rewound in-nacelle without heavy crane dismantling?',
    answer:
      'In many cases, yes. Henel Engineers carries out in-nacelle generator and transformer rewinding, slip ring repair, sleeve ring replacement, and bearing changes without dismantling the generator from the tower wherever technically safe — saving heavy crane mobilization charges and cutting downtime.',
  },
  {
    question: 'Why is our wind turbine generator slip ring sparking or burning carbon brushes repeatedly?',
    answer:
      'Repeated slip ring sparking is typically caused by worn or grooved slip rings, incorrect brush grade or spring tension, carbon dust buildup, oil contamination, or rotor imbalance. Ignoring sparking leads to rotor winding faults. Henel Engineers carries out slip ring machining/replacement, sleeve ring replacement, and brush-holder servicing.',
  },
  {
    question: 'Our turbine hydraulic pressure keeps dropping or leaking oil in the nacelle — what causes it?',
    answer:
      'Hydraulic pressure drops usually come from worn hydraulic pump internals, leaking pitch cylinders, failed accumulator pre-charge, faulty solenoid valves, or degraded oil seals. Henel Engineers services hydraulic power packs, pumps, brakes, pitch cylinders, grease pumps, and oil seals on-site.',
  },
  {
    question: 'The pitch cylinder is stuck or slow to feather during high wind — is it safe to run the turbine?',
    answer:
      'No. The pitch and aerodynamic braking system is the turbine’s primary overspeed safety mechanism. If pitch response is sluggish or stuck, keep the turbine braked/stopped and call our 24x7 hydraulic and electronics technicians to inspect pitch cylinders, proportional valves, and pitch controller PCBs.',
  },
  {
    question: 'Why is our windmill yaw brake screeching or causing heavy nacelle vibration?',
    answer:
      'Yaw brake screeching and nacelle vibration stem from worn yaw brake pads, glazed discs, yaw gear/pinion wear, loose yaw motor mounts, or uncalibrated hydraulic brake pressure. Timely servicing prevents costly yaw-ring gear tooth damage.',
  },
  {
    question: 'Our wind turbine is generating less power than neighbouring turbines in the same wind belt — what are the causes?',
    answer:
      'Underperformance is commonly caused by dirty or eroded blades, pitch angle misalignment, yaw vane/anemometer calibration drift, frequent minor PCB/converter trips, high gearbox/generator temperatures causing derating, or grid-voltage trips. A full mechanical, electrical, and blade audit identifies the exact loss.',
  },
  {
    question: 'Why do legacy Vestas 225 kW and NEG Micon (NM 48/750, NM 82/1650) turbines trip frequently on electronics faults?',
    answer:
      'Aging electrolytic capacitors, dry solder joints, heat-stressed SCR thyristor trigger cards, and power supply drift are very common in 15–25 year old Vestas and NEG Micon panels. Component-level refurbishment in our Electronics Lab (E-Lab) restores stability without needing obsolete OEM boards.',
  },
  {
    question: 'Where can I get spare parts when OEM lead times for older Suzlon, Gamesa, or NEG Micon models are too long?',
    answer:
      'Henel Engineers sources and supplies gearbox, generator, hydraulic, blade, and electrical spare parts across 225 kW to 5 MW multi-brand platforms (Vestas, Vestas RRB, NEG Micon, Suzlon, Gamesa / Siemens Gamesa, Enercon / Wind World, ReGen, Nordex, and GE) — backed by our field installation teams.',
  },
  {
    question: 'What is the difference between a COAMC (CMC) and AOMC (AMC) windmill contract — which saves more money?',
    answer:
      'A Comprehensive contract (COAMC / CMC) gives predictable budgeting with broad preventive, breakdown, and component coverage, while an Annual contract (AOMC / AMC) has a lower fixed fee with spares billed as needed. Henel Engineers manages 30+ active contracts and has serviced 500+ WTGs — we help you choose the right model based on turbine age and wind belt.',
  },
  {
    question: 'How fast can a breakdown or MCR crane team reach Muppandal, Kayathar, Surandai, Udumalpet, or Palladam?',
    answer:
      'Headquartered in Aralvaimozhi right inside the Muppandal pass, Henel Engineers deploys 24x7 breakdown technicians and our dedicated MCR crane team rapidly across Muppandal, Aralvaimozhi, Kayathar, Kovilpatti, Surandai (Tenkasi), Udumalpet, Gudimangalam, Palladam, Dharapuram, Kambam, and wind farms across Karnataka, Andhra Pradesh, Maharashtra, Gujarat, and Rajasthan.',
  },
  {
    question: 'What preventive checks should be completed before Tamil Nadu’s May–September peak wind season?',
    answer:
      'Before May, complete gearbox oil sampling and borescope inspection, generator Megger and slip ring checks, blade visual/lightning receptor checks, hydraulic pressure and brake pad servicing, tower bolt torque checks, and control panel/PCB preventive cleaning so your turbine runs uninterrupted through peak wind months.',
  },
  {
    question: 'My rooftop solar inverter tripped or stopped working after a thunderstorm — how do I check and protect it?',
    answer:
      'Check the AC and DC isolator switches, AC/DC SPD indicator windows (red means the SPD cartridge sacrificed itself to protect your inverter and needs replacement), and inverter fault codes. If there is no SPD or earthing is weak, install dedicated solar earthing, Type 1+2 AC/DC surge protection, and a rooftop lightning arrester.',
  },
  {
    question: 'Why are my rooftop solar panels generating less electricity than expected?',
    answer:
      'Lower solar generation is most commonly caused by dust/bird-dropping soiling on panels, shading from nearby trees or tanks, loose MC4 DC connectors, inverter overheating or grid-voltage tripping, or degraded earthing. Regular panel cleaning and electrical inspection restore lost kWh output.',
  },
  {
    question: 'When should a wind turbine gearbox be overhauled vs. completely replaced?',
    answer:
      'If the gearbox housing is structurally sound and damage is limited to bearings, seals, shafts, or specific gear stages, a controlled workshop overhaul restores reliability at much lower cost than buying a new gearbox. Complete replacement is recommended only when severe housing cracks or multi-stage destruction make overhaul uneconomical.',
  },
];
