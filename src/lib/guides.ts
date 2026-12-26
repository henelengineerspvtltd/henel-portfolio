/**
 * Buyer guides (rendered by src/app/guides/[slug]/page.tsx).
 *
 * Written to answer the questions customers search for before they buy, in a
 * form search engines and AI assistants can quote. Rules:
 * - Company statements only restate facts already published on this site.
 * - Engineering guidance stays general; where a standard or specification
 *   decides the answer, say so rather than giving a single universal number.
 * - No prices.
 */

import type { FaqItem } from './structured-data';

export interface GuideTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: GuideTable;
}

export interface Guide {
  slug: string;
  category: 'Lightning Protection' | 'Earthing' | 'Wind Energy' | 'Solar Energy';
  /** <title> (the layout template appends " | Henel Engineers"). */
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Short answer-first summary shown at the top of the article. */
  keyPoints: string[];
  image: string;
  imageAlt: string;
  datePublished: string;
  dateModified: string;
  sections: GuideSection[];
  faqs: FaqItem[];
  related: { title: string; href: string }[];
}

const QUOTE =
  'Call +91 94432 82312 or +91 94436 92711, chat on WhatsApp at +91 94432 82312, email henelkkla@gmail.com, or use the contact form.';

export const guides: Guide[] = [
  // ───────────────────────── How many lightning arresters ─────────────────────────
  {
    slug: 'how-many-lightning-arresters-does-a-building-need',
    category: 'Lightning Protection',
    metaTitle: 'How Many Lightning Arresters to Install',
    metaDescription:
      'How many lightning arresters a building needs depends on protection level, arrester type, radius and roof size. A practical guide with examples.',
    h1: 'How Many Lightning Arresters Does a Building Need?',
    intro:
      'There is no single number that fits every building. The right quantity depends on the protection level your building needs, the type of lightning arrester, its protection radius and the size and shape of the roof. This guide explains how each one changes the answer.',
    keyPoints: [
      'The protection level (I to IV) comes from a lightning risk assessment. Higher protection levels mean a smaller protected radius per arrester.',
      'One ESE lightning arrester on a mast can protect a large area. The TOPBAS SIRIUS covers up to 107 m and the UMBRAECO up to 51 m (Level IV, 5 m mast).',
      'A conventional (Franklin rod) arrester protects a small area. Our copper bonded conventional arrester has a 5-metre protection radius, so larger roofs need several.',
      'Every arrester also needs down conductors and an earthing system. The quantity of arresters is only part of the design.',
    ],
    image: '/assets/images/lightning-protection/work/install-new-4.jpg',
    imageAlt: 'Technician installing a lightning arrester mast on a building rooftop',
    datePublished: '2026-11-24',
    dateModified: '2026-12-07',
    sections: [
      {
        heading: 'Start with the protection level',
        paragraphs: [
          'A lightning risk assessment looks at the building’s size, height, location, use and contents, and decides which protection level is required. Level I is the strictest and Level IV the least strict. Hospitals, buildings with many people, sites with sensitive electronics and sites storing hazardous materials usually need a higher level.',
          'The protection level matters because it changes the protected radius. The same arrester on the same mast covers a smaller area at Level I than at Level IV. That is why published radius figures always state the level and mast height they apply to.',
        ],
        table: {
          caption: 'Lightning arrester coverage range by type (Level IV)',
          headers: ['Arrester Type / Model', 'Protection Radius (Level IV)', 'Typical Application'],
          rows: [
            ['Conventional Copper Rod', '5 m', 'Small roofs & compact single structures'],
            ['UMBRAECO ESE (ΔT 10 µs)', 'Up to 51 m', 'Homes, medium buildings & solar rooftops'],
            ['TOPBAS SIRIUS ESE (ΔT 60 μs)', 'Up to 107 m (5 m mast)', 'Factories, warehouses, hospitals & campuses'],
          ],
        },
      },
      {
        heading: 'ESE lightning arresters: fewer units, larger coverage',
        paragraphs: [
          'An early streamer emission (ESE) lightning arrester launches an upward streamer earlier than a plain rod, so one unit on a mast protects a much larger radius. For a large factory roof, school campus or apartment block, one ESE arrester or a small number of them is often enough.',
          'The radius depends on the arrester’s advance time (ΔT), the protection level and the height of the mast above the area being protected. As published figures: the TOPBAS SIRIUS (ΔT 60 μs) covers up to 107 m and the UMBRAECO (ΔT 10 µs) up to 51 m, both at Level IV on a 5 m mast.',
        ],
      },
      {
        heading: 'Conventional lightning arresters: more rods for larger roofs',
        paragraphs: [
          'A conventional or Franklin rod arrester protects a small zone around its tip. For a small house or a single point, such as a water tank or a mast, one or two rods can be enough. For a larger roof, the designer places several rods so that their zones overlap and cover every part of the roof, and connects them with conductors.',
          'Our copper bonded conventional lightning arrester is rated at 100 kA with a 5-metre protection radius. It is a cost-effective choice for small structures, but the number of rods rises quickly as the roof gets bigger.',
        ],
        table: {
          caption: 'Quick comparison of lightning arresters supplied by Henel Engineers',
          headers: ['Arrester Model', 'Type', 'Max. Radius (Level IV)', 'Typical Fit'],
          rows: [
            ['TOPBAS SIRIUS', 'Non-electronic ESE (ΔT 60 μs)', 'Up to 107 m (5 m mast)', 'Factories, warehouses, campuses, tall towers'],
            ['UMBRAECO', 'Non-electronic ESE (ΔT 10 µs)', 'Up to 51 m', 'Commercial buildings, institutions, solar rooftops'],
            ['Copper Conventional', 'Copper Franklin rod (100 kA)', '5 m', 'Small houses, single tanks or masts'],
          ],
        },
      },
      {
        heading: 'An illustration',
        paragraphs: [
          'Take a flat roof of 30 m by 20 m. The farthest corners are about 18 m from the centre of the roof. An ESE arrester on a central mast would need a protected radius comfortably above that at the required protection level, so one unit can often cover it. With conventional rods of about 5 m radius, the same roof would need several rods spread across it.',
          'This is only an illustration. Roof shape, height differences, tanks, towers and nearby structures all change the design, so the final number always comes from a site-specific calculation.',
        ],
      },
      {
        heading: 'What else every lightning arrester needs',
        paragraphs: [
          'The arrester only intercepts the strike. To work safely it must be part of a complete system:',
        ],
        bullets: [
          'Down conductors that carry the current to ground along a safe route, with test joints for inspection',
          'An earthing system with low resistance, such as chemical earth electrodes in earth pits',
          'Surge protection devices at the main electrical panel, so the strike does not reach equipment through the wiring',
          'Regular inspection and earth resistance testing, especially before the monsoon',
        ],
      },
      {
        heading: 'How Henel Engineers works it out',
        paragraphs: [
          'We start with a site assessment and lightning risk assessment, then design the system to the applicable standards with zone-of-protection calculations. We recommend the arrester type, the number of units and the mast height, and supply and install the complete system, including earthing and surge protection.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many lightning arresters does a house need?',
        answer:
          'A small house often needs one conventional arrester or one ESE arrester, with proper earthing and surge protection. Larger homes, homes on high ground and homes with rooftop solar may need more coverage. A site visit confirms the right number.',
      },
      {
        question: 'Can one ESE lightning arrester protect a whole factory?',
        answer:
          'Often yes, if the factory fits within the arrester’s protected radius at the required protection level. Very large or irregular sites may need two or more ESE arresters.',
      },
      {
        question: 'Does a taller mast increase the protected area?',
        answer:
          'Yes. For ESE arresters, the protected radius increases with the height of the mast above the area being protected, within the limits set by the standard.',
      },
      { question: 'How do I get a lightning protection design for my building?', answer: QUOTE },
    ],
    related: [
      { title: 'Lightning arrester supply & installation', href: '/lightning-arrester' },
      { title: 'ESE lightning arresters', href: '/ese-lightning-arrester' },
      { title: 'TOPBAS SIRIUS ESE lightning arrester', href: '/products/topbas-sirius-ese-lightning-arrester' },
      { title: 'Copper bonded conventional lightning arrester', href: '/products/copper-bonded-conventional-lightning-arrester' },
    ],
  },

  // ───────────────────────────── Earth pit resistance ─────────────────────────────
  {
    slug: 'earth-pit-resistance-value',
    category: 'Earthing',
    metaTitle: 'Earth Pit Resistance: What Value Is Good?',
    metaDescription:
      'What earth pit resistance value is acceptable, why readings change with the seasons, how to test an earth pit and how to lower high resistance.',
    h1: 'Earth Pit Resistance: What Value Is Good?',
    intro:
      'Earth resistance tells you how easily fault current and lightning current can flow into the ground. The lower it is, the safer the installation. The value you should aim for depends on what the earthing protects and on your project specification.',
    keyPoints: [
      'Lower is better. The target is set by the applicable standard or your project specification, not by one universal number.',
      'For lightning protection, an earth termination below 10 ohms is a widely used target.',
      'Electrical and equipment earthing is often specified lower, and substations and sensitive installations lower still.',
      'Readings rise in dry weather, so test regularly and before the monsoon. Longer or extra electrodes and earthing compound lower the resistance.',
    ],
    image: '/assets/images/lightning-protection/work/install-new-3.jpg',
    imageAlt: 'Lightning arrester mast installed on a residential building rooftop with solar panels',
    datePublished: '2026-11-24',
    dateModified: '2026-12-07',
    sections: [
      {
        heading: 'What earth resistance means',
        paragraphs: [
          'Earth resistance is the resistance between an earth electrode and the surrounding soil, measured in ohms. When a fault or a lightning strike happens, the current has to flow through this resistance into the ground. A low value keeps touch voltages down and lets protective devices operate correctly.',
        ],
      },
      {
        heading: 'What value should you aim for?',
        paragraphs: [
          'The correct target depends on what the earthing protects, and your project specification or the applicable standard decides it. As a general guide:',
        ],
        bullets: [
          'Lightning protection earth termination: below 10 ohms is a widely used target.',
          'Electrical installations and equipment earthing in commercial and industrial buildings: often specified lower than this.',
          'Substations, power plants and sensitive equipment: usually specified lower still.',
          'Always check the value in your specification, or ask your consultant or electrical inspector.',
        ],
        table: {
          caption: 'General earth pit resistance targets (with grid vs. without grid)',
          headers: ['Application', 'Common Reference Target', 'Recommended Electrode Setup'],
          rows: [
            ['Standalone lightning protection pit (without grid)', 'Below 10 Ω (widely used target)', 'Copper bonded or GI rod + CARBOMAXX compound'],
            ['Residential & commercial earth pit (without grid)', 'Typically below 5 Ω per project spec', 'Copper bonded or GI electrode + chemical backfill'],
            ['Industrial electrical panel / interconnected earth grid', 'Typically below 1–2 Ω (with grid)', 'Multiple bonded electrodes + CARBOMAXX compound'],
            ['Substations, power plants & sensitive electronics', 'Lowest resistance per project spec', 'Interconnected earth grid + copper bonded rods'],
          ],
        },
      },
      {
        heading: 'Why the reading changes',
        paragraphs: [
          'Earth resistance depends mostly on soil resistivity, and soil resistivity depends on soil type, moisture and temperature. Rocky, sandy and dry soils have high resistivity, while moist clay is much lower. The same pit can read far higher at the end of a dry summer than after the monsoon, which is why readings should be compared season to season.',
        ],
      },
      {
        heading: 'How to lower high earth resistance',
        paragraphs: ['If a pit reads too high, these are the usual remedies:'],
        bullets: [
          'Use a longer electrode to reach deeper, moister soil. Our copper bonded and GI earth rods come in 1 m, 2 m and 3 m lengths.',
          'Add electrodes in parallel, spaced well apart so their zones do not overlap. A common rule of thumb is a spacing of at least twice the electrode length.',
          'Backfill the electrode with an earthing compound such as CARBOMAXX to improve contact with the soil.',
          'Choose copper bonded rods for corrosive or coastal soil, where they usually last longer than GI.',
          'Keep the pit, connections and cover in good condition so the reading stays stable.',
        ],
      },
      {
        heading: 'How an earth pit is tested',
        paragraphs: [
          'Earth resistance is measured with an earth resistance tester, commonly using the three-point fall-of-potential method. The electrode under test is disconnected at its test link, and the tester drives a current between it and a remote auxiliary spike while measuring the voltage at a second spike in between.',
          'Test new pits after installation, then at regular intervals and before the monsoon, and record each reading. A steady rise over time usually points to corrosion, a loose connection or drying soil.',
        ],
      },
      {
        heading: 'Earthing from Henel Engineers',
        paragraphs: [
          'We design and install chemical earthing with copper bonded or GI earth rods, CARBOMAXX earthing compound and polyplastic or FRP earth pit covers, for homes, factories, institutions, solar plants and lightning protection systems.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is 5 ohms earth resistance good?',
        answer:
          'For a lightning protection earth termination, 5 ohms is well within the widely used target of below 10 ohms. For electrical or equipment earthing, check your project specification, because some installations require a lower value.',
      },
      {
        question: 'Why is my earth pit reading high in summer?',
        answer:
          'Dry soil has much higher resistivity than moist soil, so readings usually rise in the dry season. If the reading stays high after rain, the electrode, compound or connections may need attention.',
      },
      {
        question: 'How often should an earth pit be tested?',
        answer:
          'Test after installation, then at regular intervals and before the monsoon. Keep a record of each reading so you can spot a rising trend early.',
      },
      {
        question: 'What is the difference between earth pit resistance value with grid and without grid?',
        answer:
          'When testing an earth pit without grid (disconnecting the test link to measure a single pit on its own), you see that individual electrode’s resistance. When connected with an interconnected earth grid of multiple pits in parallel, the combined resistance drops significantly — often to below 1–2 ohms on industrial sites.',
      },
      { question: 'How do I get earthing installed or tested?', answer: QUOTE },
    ],
    related: [
      { title: 'Earthing system design & installation', href: '/earthing-system' },
      { title: 'Copper bonded earth rod', href: '/products/copper-bonded-earth-rod' },
      { title: 'GI earth rod', href: '/products/gi-earth-rod' },
      { title: 'CARBOMAXX earthing compound', href: '/products/carbomaxx-earthing-compound' },
    ],
  },

  // ──────────────────────────── Gearbox repair or replace ────────────────────────────
  {
    slug: 'wind-turbine-gearbox-repair-or-replace',
    category: 'Wind Energy',
    metaTitle: 'Wind Turbine Gearbox: Repair or Replace?',
    metaDescription:
      'Warning signs of wind turbine gearbox trouble, how faults are diagnosed, and how to choose between repair, overhaul, in-tower service or replacement.',
    h1: 'Wind Turbine Gearbox: Repair, Overhaul or Replace?',
    intro:
      'A gearbox failure is one of the most expensive events in a wind turbine’s life, both in parts and in lost generation. Catching the warning signs early, and diagnosing the fault properly, usually decides whether you need a small repair or a complete replacement.',
    keyPoints: [
      'Warning signs include unusual noise, rising vibration, rising oil temperature and metal particles in the oil.',
      'Diagnosis comes before any decision. Oil analysis, vibration checks and internal inspection show what has actually failed.',
      'Limited damage can often be repaired by replacing bearings, shafts or gears. Wider wear may need a complete overhaul, and replacement is the last option.',
      'Where the fault allows, in-tower service avoids bringing the gearbox down, which saves crane costs and downtime.',
    ],
    image: '/assets/images/windmill/gearbox-repair.jpg',
    imageAlt: 'Wind turbine gearbox and generator assembly lifted by crane during repair and overhaul',
    datePublished: '2026-11-24',
    dateModified: '2026-12-07',
    sections: [
      {
        heading: 'Warning signs of gearbox trouble',
        paragraphs: [
          'The gearbox turns the slow rotation of the rotor into the high speed the generator needs, under heavy and constantly changing loads. Most failures start small and give warning before they become breakdowns. Watch for:',
        ],
        bullets: [
          'New or louder noise from the gearbox',
          'Rising vibration levels',
          'Rising oil temperature or repeated temperature alarms',
          'Metal particles on the magnetic plug or in the oil filter',
          'Oil leaks or a change in oil colour or smell',
        ],
      },
      {
        heading: 'Diagnose before you decide',
        paragraphs: [
          'A good decision depends on knowing what has actually failed. Oil analysis shows wear metals and contamination, vibration checks help locate a damaged bearing or gear stage, and an internal inspection through the inspection covers lets the engineer see the gear teeth and bearings directly.',
          'Fault diagnosis often shows that the problem is limited to one bearing or one gear stage, which is far cheaper to put right than a whole gearbox.',
        ],
      },
      {
        heading: 'Repair, overhaul or replacement',
        paragraphs: ['The right option depends on how far the damage has spread, the age of the gearbox, the availability of parts and how much downtime you can accept.'],
        bullets: [
          'Repair: replace the damaged bearings, shafts or gears when the damage is limited.',
          'Overhaul: strip, inspect and rebuild the gearbox when wear is more widespread.',
          'Replacement: fit a complete gearbox when repair is not worthwhile or the casing itself is damaged.',
        ],
        table: {
          caption: 'Repair vs. overhaul vs. replacement at a glance',
          headers: ['Option', 'Best When', 'Crane Needed?'],
          rows: [
            ['Targeted Repair', 'Fault is limited to specific bearings, seals or a single gear stage', 'Often in-tower (no crane where fault allows)'],
            ['Complete Overhaul', 'Multiple bearings, shafts or gear stages show widespread wear', 'Usually crane removal & workshop rebuild'],
            ['Full Replacement', 'Casing is cracked or repair is no longer economical', 'Heavy-duty crane removal & refitting'],
          ],
        },
      },
      {
        heading: 'In-tower service or bringing the gearbox down',
        paragraphs: [
          'Taking a gearbox down from the nacelle needs a large crane and adds time and cost. Where the fault allows it, the work can be carried out in the tower with the gearbox still in place. When it cannot, the gearbox is removed and refitted with a crane.',
        ],
      },
      {
        heading: 'Preventing the next failure',
        paragraphs: [
          'Regular maintenance is the cheapest way to avoid a gearbox replacement. Keep to the oil and filter change intervals, sample the oil regularly, check for leaks and keep an eye on temperature and vibration trends. A maintenance contract that includes major component repair lets gearbox work be planned before it becomes an emergency.',
        ],
      },
      {
        heading: 'Gearbox services from Henel Engineers',
        paragraphs: [
          'Henel Engineers carries out wind turbine gearbox inspection and fault diagnosis, repair, complete overhaul and complete replacement, with in-tower service where the fault allows and removal and refitting with a crane arrangement when needed. We also supply gearbox spare parts and provide 24x7 breakdown support.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do I know if my wind turbine gearbox is failing?',
        answer:
          'Common signs are unusual noise, rising vibration, rising oil temperature and metal particles in the oil. Oil analysis and an internal inspection confirm the cause.',
      },
      {
        question: 'Is it cheaper to repair or replace a wind turbine gearbox?',
        answer:
          'Repairing limited damage, such as a worn bearing, is usually much cheaper than replacement. Replacement makes sense when the damage is widespread or repair is not worthwhile.',
      },
      {
        question: 'Can a wind turbine gearbox be repaired without removing it?',
        answer:
          'Yes, where the fault allows. In-tower service is carried out with the gearbox still in the nacelle, which avoids crane costs and reduces downtime.',
      },
      { question: 'How do I request gearbox inspection or repair?', answer: QUOTE },
    ],
    related: [
      { title: 'Wind turbine gearbox repair', href: '/wind-turbine-gearbox-repair' },
      { title: 'Windmill maintenance contracts (AMC / CMC)', href: '/windmill-maintenance-contract' },
      { title: 'Windmill spare parts', href: '/windmill-spare-parts' },
      { title: 'Windmill erection & crane work', href: '/windmill-erection' },
    ],
  },

  // ─────────────────────────── Lightning protection cost ───────────────────────────
  {
    slug: 'lightning-protection-system-cost-factors',
    category: 'Lightning Protection',
    metaTitle: 'Lightning Protection System Cost Factors',
    metaDescription:
      'What decides the cost of a lightning protection system: building size, protection level, arrester type, down conductors, earthing, SPDs and access.',
    h1: 'What Affects the Cost of a Lightning Protection System?',
    intro:
      'Two buildings of the same size can need very different lightning protection systems. Knowing what drives the cost helps you compare quotations fairly and avoid a cheap system that does not actually protect the building.',
    keyPoints: [
      'The biggest factors are the size and height of the building, the protection level required and the type and number of arresters.',
      'Down conductors, the earthing system and surge protection devices are a large part of the cost, not extras.',
      'Soil conditions, roof access, working height and site location also change the price.',
      'Compare quotations on the same design: same protection level, same components, and the same testing and documentation.',
    ],
    image: '/assets/images/lightning-protection/work/install-1.jpg',
    imageAlt: 'Lightning arrester installed on a rooftop mast above a temple building',
    datePublished: '2026-11-24',
    dateModified: '2026-12-07',
    sections: [
      {
        heading: 'Building size, height and shape',
        paragraphs: [
          'A larger roof needs more coverage, and a taller building needs longer down conductors. Irregular roofs, multiple levels, rooftop tanks and towers all add design work and material.',
        ],
      },
      {
        heading: 'Protection level',
        paragraphs: [
          'The lightning risk assessment sets the protection level. A stricter level reduces the protected radius of each arrester, so it can mean more arresters, taller masts or more down conductors.',
        ],
      },
      {
        heading: 'Type and number of arresters',
        paragraphs: [
          'An ESE lightning arrester costs more per unit than a conventional rod but covers a much larger radius from one mast, so for a large roof it can reduce the total number of air terminals and conductors. For a small house or a single point, a conventional arrester is usually the economical choice. Mast height and mounting also affect the price.',
        ],
      },
      {
        heading: 'Down conductors and earthing',
        paragraphs: [
          'Down conductors, clamps and test joints carry the strike to ground, and the earthing system dissipates it. Their cost depends on the length of the route, the conductor material and the number of earth pits. Rocky or dry soil may need longer rods, more electrodes or more earthing compound to reach a low resistance.',
        ],
      },
      {
        heading: 'Surge protection',
        paragraphs: [
          'A Type 1 + 2 surge protection device at the main incomer stops lightning and switching surges from reaching equipment through the wiring. Buildings with sensitive electronics may need SPDs at further distribution boards as well.',
        ],
      },
      {
        heading: 'Site access and location',
        paragraphs: [
          'Work at height, scaffolding or lifting equipment, restricted roof access and the distance to the site all affect labour and logistics.',
        ],
        table: {
          caption: 'Main parts of a complete lightning protection quotation',
          headers: ['System Component', 'What Drives the Cost'],
          rows: [
            ['Air terminal & mast', 'ESE (SIRIUS / UMBRAECO) vs conventional rod, mast height and brackets'],
            ['Down conductors & accessories', 'Building height, conductor route length, clamps and test joints'],
            ['Earthing system & earth pits', 'Number of pits, copper vs GI rods, CARBOMAXX compound and pit covers'],
            ['Surge protection (SPD)', 'Type 1 + 2 SPD at main panel plus secondary SPDs for sensitive loads'],
          ],
        },
      },
      {
        heading: 'How to get an accurate quotation',
        paragraphs: ['Share as much of this as you can when you ask for a quote:'],
        bullets: [
          'Location of the site and the type of building',
          'Roof plan or drawings, with building height',
          'Photographs of the roof and any tanks, towers or solar panels',
          'Details of any existing lightning protection or earthing',
          'Any protection level or standard named in your project specification',
        ],
      },
      {
        heading: 'Quotations from Henel Engineers',
        paragraphs: [
          'We start with a site assessment and risk assessment, design the system with zone-of-protection calculations, and quote for the complete system: arrester, mast, down conductors, test joints, earthing and surge protection.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why do lightning protection quotations differ so much?',
        answer:
          'Quotations often differ in protection level, arrester type, the number of down conductors and earth pits, and whether surge protection and testing are included. Compare them on the same design.',
      },
      {
        question: 'Is an ESE lightning arrester more expensive than a conventional one?',
        answer:
          'Per unit, yes. For large roofs, one ESE arrester can replace many conventional rods and conductors, so the complete system can work out more economical.',
      },
      {
        question: 'Is earthing included in the cost of a lightning arrester?',
        answer:
          'It should be. A lightning arrester only works with down conductors and a low-resistance earthing system, so a complete quotation includes them.',
      },
      { question: 'How do I get a lightning protection quotation?', answer: QUOTE },
    ],
    related: [
      { title: 'Lightning arrester supply & installation', href: '/lightning-arrester' },
      { title: 'ESE lightning arresters', href: '/ese-lightning-arrester' },
      { title: 'Earthing systems', href: '/earthing-system' },
      { title: 'Surge protection devices', href: '/surge-protection-device' },
    ],
  },

  // ────────────────────── ESE vs Conventional lightning arrester ──────────────────────
  {
    slug: 'ese-vs-conventional-lightning-arrester',
    category: 'Lightning Protection',
    metaTitle: 'ESE vs Conventional Lightning Arrester',
    metaDescription:
      'Compare ESE (TOPBAS SIRIUS 107 m, UMBRAECO 51 m) vs conventional copper Franklin rod (5 m) lightning arresters: coverage, standards, installation and best building fit.',
    h1: 'ESE vs. Conventional Lightning Arrester: Which Should You Choose?',
    intro:
      'Both ESE (Early Streamer Emission) and conventional copper lightning arresters protect structures from direct lightning strikes, but they cover very different roof sizes. Here is how they compare so you can pick the right system for your building.',
    keyPoints: [
      'A conventional copper Franklin rod protects a 5 m radius, making it economical for small houses or single points.',
      'An ESE lightning arrester launches an upward streamer earlier (ΔT) and covers a much larger area from one mast — up to 107 m for TOPBAS SIRIUS and 51 m for UMBRAECO (Level IV).',
      'Non-electronic ESE arresters require no battery or external power supply, keeping maintenance simple.',
      'Both systems still require proper down conductors, low-resistance earthing pits and surge protection devices (SPDs).',
    ],
    image: '/assets/images/lightning-protection/work/install-new-2.jpg',
    imageAlt: 'Lightning arrester mast installed on a building rooftop under construction',
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    sections: [
      {
        heading: 'Side-by-side comparison: ESE vs. conventional arrester',
        paragraphs: [
          'The core difference is protection radius per air terminal. On a small roof, one conventional rod can be enough; on a large industrial shed, school campus or apartment block, an ESE arrester replaces a grid of multiple rods and conductors.',
        ],
        table: {
          caption: 'ESE vs. Conventional Lightning Arrester Comparison',
          headers: ['Feature', 'TOPBAS SIRIUS (ESE)', 'UMBRAECO (ESE)', 'Copper Conventional'],
          rows: [
            ['Technology', 'Non-electronic ESE (ΔT 60 μs)', 'Non-electronic ESE (ΔT 10 µs)', 'Copper Franklin rod'],
            ['Max. Protection Radius', 'Up to 107 m (5 m mast, Level IV)', 'Up to 51 m (Level IV)', '5 m'],
            ['Impulse / Current Rating', '200 kA tested (10/350 μs)', 'NF C 17-102 (2011), CE', '100 kA'],
            ['Power / Battery', 'None required', 'None required', 'None required'],
            ['Best Suited For', 'Factories, warehouses, campuses, towers', 'Commercial buildings, solar rooftops', 'Houses, small roofs, single tanks'],
          ],
        },
      },
      {
        heading: 'When a conventional copper arrester makes sense',
        paragraphs: [
          'Choose a copper bonded conventional lightning arrester when you are protecting a compact home, a small standalone building, or a single rooftop feature like a water tank or short mast. It is simple, Made in India, rated at 100 kA and economical for small zones.',
        ],
      },
      {
        heading: 'When an ESE lightning arrester is the better choice',
        paragraphs: [
          'For large factories, warehouses, apartments, hospitals, temples, churches and rooftops with solar panels, one ESE mast avoids drilling dozens of conductor anchor points across the roof. Keeping the roof clear is especially helpful on metal sheet roofs and solar rooftops where shading and penetrations should be kept to a minimum.',
        ],
      },
      {
        heading: 'What stays the same for both systems',
        paragraphs: [
          'Whether you pick ESE or conventional, an air terminal never works alone. Both must be installed with dedicated down conductors, test joints, a tested low-resistance earthing system and a Type 1 + 2 surge protection device at the main electrical panel.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is an ESE lightning arrester better than a conventional copper rod?',
        answer:
          'Neither is universally better — it depends on the area to be protected. ESE arresters like TOPBAS SIRIUS (up to 107 m) and UMBRAECO (up to 51 m) are ideal for medium and large buildings, while a 5 m copper conventional rod is economical for small houses and single points.',
      },
      {
        question: 'Do ESE lightning arresters require batteries or electricity?',
        answer:
          'No. Both TOPBAS SIRIUS and UMBRAECO supplied by Henel Engineers are non-electronic ESE lightning arresters that need no battery or external power supply.',
      },
      { question: 'How do I choose the right lightning arrester for my site?', answer: QUOTE },
    ],
    related: [
      { title: 'ESE lightning arresters', href: '/ese-lightning-arrester' },
      { title: 'TOPBAS SIRIUS ESE lightning arrester', href: '/products/topbas-sirius-ese-lightning-arrester' },
      { title: 'UMBRAECO ESE lightning arrester', href: '/products/umbraeco-ese-lightning-arrester' },
      { title: 'Copper bonded conventional lightning arrester', href: '/products/copper-bonded-conventional-lightning-arrester' },
    ],
  },

  // ────────────────────── Earth pit cover & earth rod buying guide ──────────────────────
  {
    slug: 'earth-pit-cover-and-earth-rod-buying-guide',
    category: 'Earthing',
    metaTitle: 'Earth Rod & Earth Pit Cover Buying Guide',
    metaDescription:
      'How to choose between copper bonded (17.2 mm) and Class B GI (48 mm) earth rods, CARBOMAXX backfill compound, and 6-inch polyplastic vs 10-inch FRP earth pit covers.',
    h1: 'Earth Rod & Earth Pit Cover Buying Guide: Copper vs. GI & Polyplastic vs. FRP',
    intro:
      'A reliable chemical earthing pit depends on three parts working together: the earth rod, the backfill compound around it, and the earth pit chamber cover on top. This guide helps you pick the right combination for your soil and budget.',
    keyPoints: [
      'Copper bonded earth rods (17.2 mm, 1–3 m) resist corrosion best, making them ideal for coastal soil, lightning protection and long service life.',
      'Class B GI pipe earth rods (48 mm, 3 mm wall, 1–3 m) are a strong, economical choice for general residential and commercial earthing.',
      'CARBOMAXX conductive earthing compound (10 kg & 25 kg bags) improves electrode-to-soil contact in rocky, sandy or dry ground.',
      'Choose a 6-inch polyplastic cover for standard light-duty pits and a 10-inch corrosion-resistant FRP cover for industrial or coastal sites.',
    ],
    image: '/assets/images/lightning-protection/work/install-5.jpg',
    imageAlt: 'Building under construction equipped with lightning protection and earthing system',
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    sections: [
      {
        heading: 'Copper bonded vs. GI earth rod',
        paragraphs: [
          'The electrode carries fault and lightning current into the earth. Both copper bonded and GI pipe electrodes are supplied by Henel Engineers in 1 m, 2 m and 3 m lengths.',
        ],
        table: {
          caption: 'Copper Bonded vs. GI Earth Rod Specifications',
          headers: ['Specification', 'Copper Bonded Earth Rod', 'GI Earth Rod'],
          rows: [
            ['Material', 'Copper layer bonded to steel core', 'Class B GI (galvanised iron) pipe'],
            ['Diameter', '17.2 mm', '48 mm (3 mm wall thickness)'],
            ['Available Lengths', '1 m, 2 m, 3 m', '1 m, 2 m, 3 m'],
            ['Minimum Order', '1 piece', 'Single & project quantities'],
            ['Best For', 'Coastal/corrosive soil, lightning protection, long life', 'Economical electrical & pipe earthing'],
          ],
        },
      },
      {
        heading: 'Polyplastic vs. FRP earth pit chamber cover',
        paragraphs: [
          'An earth pit cover shields the electrode clamp from damage and moisture while letting engineers open the lid for periodic earth resistance testing.',
        ],
        table: {
          caption: 'Earth Pit Chamber Cover Comparison',
          headers: ['Feature', '6-Inch Polyplastic Cover', '10-Inch FRP Cover'],
          rows: [
            ['Material', 'Black polyplastic (polished finish)', 'Fibre Reinforced Plastic (FRP)'],
            ['Dimensions (Top × Bottom × Height)', '155 mm × 210 mm × 240 mm', '254 mm × 210 mm × 240 mm'],
            ['Key Advantage', 'Compact, economical inspection chamber', 'Wider 10-inch access & corrosion resistant'],
            ['Best For', 'Homes, small commercial pits', 'Industrial plants, coastal & heavy-use sites'],
          ],
        },
      },
      {
        heading: 'When to add CARBOMAXX earthing compound',
        paragraphs: [
          'In dry, sandy or rocky soils, a bare earth rod often struggles to maintain low earth resistance through summer. Packing CARBOMAXX earthing compound (available in 10 kg and 25 kg bags, Made in India) around the electrode helps achieve and hold a lower, steadier earth resistance.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I buy a single copper bonded earth rod or earth pit cover?',
        answer:
          'Yes. Henel Engineers supplies copper bonded earth rods with a minimum order quantity of 1 piece, as well as GI earth rods, CARBOMAXX bags and earth pit covers for both small and large orders across India.',
      },
      {
        question: 'When should I choose a 10-inch FRP earth pit cover over a 6-inch polyplastic cover?',
        answer:
          'Choose the 10-inch FRP cover when you need corrosion resistance in coastal or industrial environments or wider top access (254 mm) for testing and multiple connections.',
      },
      { question: 'How do I order earthing materials or full installation?', answer: QUOTE },
    ],
    related: [
      { title: 'Earthing system design & installation', href: '/earthing-system' },
      { title: 'Copper bonded earth rod', href: '/products/copper-bonded-earth-rod' },
      { title: 'GI earth rod', href: '/products/gi-earth-rod' },
      { title: 'FRP earth pit cover (10 inch)', href: '/products/frp-earth-pit-cover' },
    ],
  },

  // ──────────────── Wind turbine gearbox & generator maintenance checklist ────────────────
  {
    slug: 'wind-turbine-gearbox-and-generator-maintenance-checklist',
    category: 'Wind Energy',
    metaTitle: 'Wind Turbine Gearbox & Generator Checklist',
    metaDescription:
      'Preventive maintenance checklist for wind turbine gearboxes, generators, hydraulics, control PCBs and blades — from 25+ years of WTG O&M experience across India.',
    h1: 'Wind Turbine Gearbox & Generator Preventive Maintenance Checklist',
    intro:
      'Unplanned breakdowns during peak wind season cost far more in lost generation than scheduled maintenance. Drawn from more than 25 years of WTG operation and maintenance across India, this checklist covers the core checks that keep turbines generating reliably.',
    keyPoints: [
      'Regular gearbox oil sampling, filter checks and bearing/vibration monitoring catch early wear before a full failure.',
      'Generator winding insulation, bearing condition and sleeve/slip ring checks prevent costly outages — and many repairs can be done in-nacelle.',
      'Hydraulic units, pitch cylinders, brakes and control PCBs need scheduled inspection so safety systems always respond cleanly.',
      'Inspecting blades for cracks, erosion and lightning strikes protects aerodynamic output and structural safety.',
    ],
    image: '/assets/images/windmill/tower-technician.jpg',
    imageAlt: 'Technician on a wind turbine tower carrying out scheduled maintenance',
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    sections: [
      {
        heading: 'Core WTG subsystem inspection checklist',
        paragraphs: [
          'A structured Comprehensive Maintenance Contract (CMC) checks mechanical, electrical and hydraulic subsystems together during scheduled visits so small issues are fixed before wind season peaks.',
        ],
        table: {
          caption: 'Key preventive maintenance checks across major WTG subsystems',
          headers: ['Subsystem', 'Key Preventive Checks', 'What It Prevents'],
          rows: [
            ['Gearbox', 'Oil sampling & level, filter & magnetic plug, vibration, temperature, bearing & gear tooth check', 'Seized bearings, stripped gears, crane-heavy replacements'],
            ['Generator & Transformer', 'Winding condition, bearing wear, sleeve/slip ring inspection, terminal tightness', 'Unplanned electrical trips and burnt windings'],
            ['Hydraulic Unit & Brakes', 'Pump pressure, pitch cylinder leaks, brake pads, grease pump & oil seals', 'Pitch/brake failure and oil leaks'],
            ['Control PCBs', 'Diagnostic logs, board cleanliness, connector integrity (standby PCB ready)', 'Prolonged turbine stoppage from control faults'],
            ['Rotor Blades', 'Visual check for cracks, leading-edge erosion and lightning strike damage', 'Output loss and progressive structural damage'],
          ],
        },
      },
      {
        heading: 'Reducing downtime when a fault is found',
        paragraphs: [
          'Even well-maintained turbines experience component wear over decades of operation. Three field practices significantly cut machine downtime:',
        ],
        bullets: [
          'In-tower gearbox servicing and in-nacelle generator rewinding wherever the fault allows, avoiding crane mobilisation delays',
          'Keeping a standby PCB available so the turbine continues generating while the faulty board is repaired',
          'Having mechanical, electrical, spare-parts sourcing and 24x7 breakdown teams under a single O&M provider',
        ],
      },
      {
        heading: 'Windmill O&M from Henel Engineers',
        paragraphs: [
          'Henel Engineers manages 30+ active Comprehensive Maintenance Contracts (CMC) and supports 7+ WTG makes across India, backed by dedicated field technicians, service vehicles, spare parts supply and 24x7 breakdown support.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How does a Comprehensive Maintenance Contract (CMC) help prevent breakdowns?',
        answer:
          'A CMC combines scheduled preventive inspections, oil and component checks, fault diagnosis and 24x7 breakdown support so developing faults are caught before peak wind season.',
      },
      {
        question: 'Can generator rewinding and bearing replacement be done without a crane?',
        answer:
          'Wherever possible, Henel Engineers carries out generator rewinding and bearing replacement inside the nacelle without dismantling the generator, reducing crane costs and downtime.',
      },
      { question: 'How do I discuss a WTG maintenance contract or inspection?', answer: QUOTE },
    ],
    related: [
      { title: 'Windmill maintenance contracts (AMC / CMC)', href: '/windmill-maintenance-contract' },
      { title: 'Wind turbine gearbox repair', href: '/wind-turbine-gearbox-repair' },
      { title: 'Generator & transformer rewinding', href: '/windmill-generator-rewinding' },
      { title: 'Hydraulic servicing & PCB repair', href: '/wind-turbine-hydraulic-pcb-repair' },
    ],
  },

  // ────────────────────── Solar earthing & lightning protection ──────────────────────
  {
    slug: 'solar-earthing-and-lightning-protection',
    category: 'Solar Energy',
    metaTitle: 'Solar Earthing & Lightning Protection Guide',
    metaDescription:
      'Complete guide to solar earthing systems, earth pit resistance limits, AC/DC SPDs and lightning arresters for rooftop and commercial solar panels in India.',
    h1: 'Solar Earthing & Lightning Protection Guide for Rooftop & Commercial Plants',
    intro:
      'Rooftop solar panels sit at the highest, most exposed point of a building, connected by long metallic rails and DC strings straight into expensive inverters and main panels. Without proper solar earthing, surge protection and a lightning arrester, even a nearby lightning strike can burn inverters and trip breakers repeatedly.',
    keyPoints: [
      'A complete solar protection setup separates DC/body earthing, AC earthing, and the lightning arrester earth pit, then bonds equipotential earth points per standard.',
      'Target low earth pit resistance (commonly below 2–5 Ω for equipment/solar earthing and below 10 Ω for lightning termination; confirm with project spec).',
      'Position the lightning arrester mast so it covers the entire solar array without casting shadows on panels during peak sun hours.',
      'Fit surge protection devices (SPDs) on both the solar DC side and the AC distribution panel so induced surges cannot fry inverters.',
    ],
    image: '/assets/images/lightning-protection/work/install-new-3.jpg',
    imageAlt: 'Lightning arrester mast installed on a residential building rooftop with solar panels',
    datePublished: '2026-12-26',
    dateModified: '2026-12-26',
    sections: [
      {
        heading: 'Why solar panels need dedicated earthing and lightning protection',
        paragraphs: [
          'Aluminium panel frames, galvanized mounting structures, and long DC cable runs act as large conductors on a roof. Even if lightning does not hit the panels directly, a strike 100–500 metres away induces high-voltage transients across DC strings and AC grid lines that rapidly destroy solar inverter boards, MPPT trackers, and home appliances.',
        ],
      },
      {
        heading: 'How many earth pits does a solar system need?',
        paragraphs: [
          'Most residential and commercial rooftop solar installations use three functional earthing paths (or an interconnected pit system per design): one for DC / module frame & structure body earthing, one for AC inverter & distribution board earthing, and a dedicated earth pit for the lightning arrester.',
        ],
        table: {
          caption: 'Solar earthing & protection layers for rooftop and commercial plants',
          headers: ['Protection Layer', 'What It Protects', 'Recommended Components'],
          rows: [
            ['External Lightning Arrester', 'Direct strikes to panels, frames & roof', 'TOPBAS SIRIUS (107 m) or UMBRAECO (51 m) ESE, or copper spike'],
            ['DC / Structure Earthing', 'Panel frames, mounting rails & DC SPD discharge', 'Copper bonded or GI earth rod + CARBOMAXX chemical pit'],
            ['AC Equipment Earthing', 'Solar inverter body, ACDB & main panel', 'Dedicated chemical earth pit + earth pit cover for testing'],
            ['Surge Protection (SPD)', 'Induced lightning & grid switching surges', 'Type 1+2 AC SPD (e.g. TOPBAS TB7K320T12L) + DC SPD'],
          ],
        },
      },
      {
        heading: 'Avoiding shading when placing a solar lightning arrester',
        paragraphs: [
          'A poorly placed lightning mast casts a thin moving shadow across solar modules, reducing string output and causing hot spots. Our engineers position the mast on the north side or an elevated parapet corner, sizing the ESE radius (UMBRAECO up to 51 m or TOPBAS SIRIUS up to 107 m at Level IV) so one mast covers the entire rooftop cleanly.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a lightning arrester mandatory for rooftop solar panels?',
        answer:
          'For exposed rooftops, high-rise buildings, hilltop/coastal houses, and commercial or industrial solar plants, a lightning arrester is strongly recommended and often required by electrical inspectors and insurers to protect panels and inverters.',
      },
      {
        question: 'What should the solar earthing resistance value be?',
        answer:
          'Lower is safer. Many solar specifications ask for below 2–5 ohms for equipment/DC/AC earthing and below 10 ohms for lightning arrester termination, verified with a 3-point earth resistance tester.',
      },
      {
        question: 'Can we use copper bonded or GI earth rods for solar earthing?',
        answer:
          'Both are used. Copper bonded earth rods (17.2 mm) resist corrosion better in coastal or humid areas, while Class B GI pipe rods (48 mm) are an economical option when installed with CARBOMAXX earthing compound.',
      },
      { question: 'How do I get solar earthing and lightning protection installed?', answer: QUOTE },
    ],
    related: [
      { title: 'Solar lightning protection & earthing', href: '/solar-lightning-protection-earthing' },
      { title: 'Rooftop solar installation', href: '/rooftop-solar-installation' },
      { title: 'TOPBAS SIRIUS ESE lightning arrester', href: '/products/topbas-sirius-ese-lightning-arrester' },
      { title: 'CARBOMAXX earthing compound', href: '/products/carbomaxx-earthing-compound' },
    ],
  },

  // ────────────────────── Type 1 vs Type 2 vs Type 1+2 SPD ──────────────────────
  {
    slug: 'type-1-vs-type-2-surge-protection-device',
    category: 'Lightning Protection',
    metaTitle: 'Type 1 vs Type 2 vs Type 1+2 SPD Guide',
    metaDescription:
      'Understand Type 1 (Class B), Type 2 (Class C) and combined Type 1+2 surge protection devices (SPDs) for homes, factories and main panels in India.',
    h1: 'Type 1 vs. Type 2 vs. Type 1 + 2 Surge Protection Device (SPD): Buying Guide',
    intro:
      'A lightning arrester protects the outside of your building, but surges still travel inside through incoming power lines, solar cables, and ground potential rise. Choosing the right Surge Protection Device (SPD) — Type 1, Type 2, or a combined Type 1+2 unit — keeps panels, drives, inverters, TVs and servers safe.',
    keyPoints: [
      'Type 1 (Class B) SPDs handle high-energy partial lightning currents (10/350 μs waveform) at the main incoming panel.',
      'Type 2 (Class C) SPDs clamp induced lightning surges and utility switching spikes (8/20 μs waveform) at distribution boards.',
      'A combined Type 1 + 2 SPD (such as TOPBAS TB7K320T12L, 3P+N, Uc 320 VAC, Iimp 7 kA, In 30 kA) provides both layers in one compact panel device.',
      'Every SPD depends on a low-resistance earth pit — without good earthing, surge energy has nowhere safe to go.',
    ],
    image: '/assets/images/type-1-2-spd.webp',
    imageAlt: 'Type 1 + 2 three-phase surge protection device for electrical panels',
    datePublished: '2026-12-26',
    dateModified: '2026-12-26',
    sections: [
      {
        heading: 'Comparing Type 1, Type 2 and Type 1 + 2 SPDs',
        paragraphs: [
          'IEC 61643 classifies AC power SPDs by the surge waveform they are tested to divert and where they sit in your electrical system:',
        ],
        table: {
          caption: 'Comparison of Type 1, Type 2 and combined Type 1 + 2 SPDs',
          headers: ['SPD Class / Type', 'Surge Waveform', 'Where Installed', 'Best Suited For'],
          rows: [
            ['Type 1 (Class B)', '10/350 μs (partial direct lightning)', 'Main incomer / LT panel', 'Buildings with external lightning arrester or overhead lines'],
            ['Type 2 (Class C)', '8/20 μs (indirect & switching surges)', 'Sub-distribution boards (DBs)', 'Secondary protection for machinery, offices & homes'],
            ['Type 1 + 2 (Class B + C)', 'Both 10/350 μs & 8/20 μs', 'Main distribution panel', 'Complete single-unit protection (e.g. TOPBAS TB7K320T12L)'],
          ],
        },
      },
      {
        heading: 'Key ratings to check before buying an SPD',
        paragraphs: [
          'When comparing surge protection devices for Indian three-phase or single-phase installations, check four specification lines on the datasheet:',
        ],
        bullets: [
          'Rated Voltage (Uc): Must sit safely above normal line voltage (e.g. 320 VAC on TOPBAS TB7K320T12L for Indian voltage fluctuations)',
          'Voltage Protection Level (Up): Lower is better for sensitive electronics (1.6 kV on TB7K320T12L)',
          'Impulse Current (Iimp) & Nominal Discharge Current (In): Higher kA ratings handle stronger surges (7 kA Iimp / 30 kA In)',
          'Poles & Phase: Match your supply — 3 Pole + N for standard three-phase panels',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I still need an SPD if I already have an MCB, ELCB or RCCB?',
        answer:
          'Yes. MCBs protect against overcurrent/short circuits and RCCBs/ELCBs protect against earth leakage, but neither responds fast enough to clamp microsecond multi-kilovolt lightning surges. Only an SPD diverts voltage spikes before they damage electronics.',
      },
      {
        question: 'Can a Type 1 + 2 SPD be installed in a home or factory with a lightning arrester?',
        answer:
          'Yes. In fact, whenever a building has an external ESE or conventional lightning arrester, installing a Type 1 + 2 SPD at the main panel is essential to handle partial lightning currents entering the wiring.',
      },
      { question: 'How do I choose and order the right SPD?', answer: QUOTE },
    ],
    related: [
      { title: 'Surge protection device (SPD) installation', href: '/surge-protection-device' },
      { title: 'TOPBAS TB7K320T12L Type 1+2 SPD', href: '/products/type-1-2-surge-protection-device' },
      { title: 'Earthing system design & installation', href: '/earthing-system' },
      { title: 'Lightning arrester supply & installation', href: '/lightning-arrester' },
    ],
  },

  // ────────────────────── WTG Converter, PCB & Hydraulic Faults ──────────────────────
  {
    slug: 'wind-turbine-converter-pcb-and-hydraulic-faults',
    category: 'Wind Energy',
    metaTitle: 'WTG Converter, PCB & Hydraulic Faults Guide',
    metaDescription:
      'Troubleshooting wind turbine converter trips, control PCB faults, SCR thyristor failures and hydraulic pitch/brake leaks across 225 kW–5 MW multi-brand WTGs.',
    h1: 'Wind Turbine Converter, PCB & Hydraulic Faults: Troubleshooting & Repair Guide',
    intro:
      'Many wind turbine stoppages during peak wind season are not major mechanical failures — they are repeating control PCB trips, frequency converter or SCR thyristor faults, or hydraulic pitch and brake pressure drops. Fast, accurate diagnosis gets the turbine back on the grid without waiting months for obsolete OEM boards.',
    keyPoints: [
      'Component-level Electronics Lab (E-Lab) repair restores nacelle/ground control PCBs, SCR thyristor cards, and converter boards at a fraction of OEM replacement cost.',
      'Using a standby PCB keeps the WTG generating while the original board is refurbished and bench-tested.',
      'Hydraulic pressure drops and sluggish pitch feathering must be attended immediately — pitch and hydraulic brakes are primary overspeed safety systems.',
      'Henel Engineers supports 225 kW–5 MW Vestas, Vestas RRB, NEG Micon, Suzlon, Gamesa / Siemens Gamesa, Enercon, and ReGen control & hydraulic systems.',
    ],
    image: '/assets/images/windmill/hydraulic-servicing.jpg',
    imageAlt: 'Wind turbine hydraulic unit and control components laid out for servicing',
    datePublished: '2026-12-26',
    dateModified: '2026-12-26',
    sections: [
      {
        heading: 'Common WTG electronics, converter and hydraulic symptoms',
        paragraphs: [
          'Use this field checklist to recognize developing control and hydraulic issues early:',
        ],
        table: {
          caption: 'Common WTG electronics & hydraulic fault symptoms and remedies',
          headers: ['Symptom in Turbine', 'Likely Root Cause', 'Henel Engineers Fix'],
          rows: [
            ['Repeated random trips / controller resets', 'Aged capacitors, dry solder joints or power-supply drift on PCB', 'E-Lab component-level PCB repair + standby PCB swap'],
            ['Soft-starter / converter over-current fault', 'Failed SCR thyristor trigger card, IGBT/gate driver or sensor drift', 'Converter/SCR board refurbishment & load check'],
            ['Hydraulic pressure drop or nacelle oil leak', 'Worn pump internals, leaking pitch cylinder seals or solenoid valves', 'On-site hydraulic pump, pitch cylinder & oil seal overhaul'],
            ['Yaw brake screeching or slow blade feathering', 'Glazed brake pads, accumulator pre-charge loss or proportional valve fault', 'Brake pad/disc servicing & pitch valve calibration'],
          ],
        },
      },
      {
        heading: 'Why standby PCB support matters during peak wind season',
        paragraphs: [
          'In Tamil Nadu’s May–September wind season, waiting 3–6 weeks for an OEM control board costs far more in lost generation than the board itself. Henel Engineers provides standby PCBs where available and carries out in-house E-Lab testing so turbines resume generation rapidly across Muppandal, Kayathar, Surandai, Udumalpet, Palladam, and pan-India wind farms.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you repair legacy Vestas, NEG Micon, Suzlon and Gamesa control PCBs?',
        answer:
          'Yes. Our Electronics Lab (E-Lab) repairs nacelle controllers, ground control boards, SCR thyristor trigger cards, pitch/yaw cards, and converter modules across 225 kW to 5 MW multi-brand platforms.',
      },
      {
        question: 'Do you repair hydraulic pumps and pitch cylinders on-site?',
        answer:
          'Yes. Our 24x7 field technicians service hydraulic power packs, pumps, pitch cylinders, yaw/rotor brakes, grease pumps, and oil seals directly at the turbine site.',
      },
      { question: 'How do I book emergency WTG electronics or hydraulic support?', answer: QUOTE },
    ],
    related: [
      { title: 'Wind turbine electronics lab (E-Lab & PCB repair)', href: '/wind-turbine-electronics-lab-pcb-repair' },
      { title: 'Hydraulic servicing & PCB repair', href: '/wind-turbine-hydraulic-pcb-repair' },
      { title: 'Windmill spare parts supply', href: '/windmill-spare-parts' },
      { title: 'Windmill maintenance contracts (COAMC / AOMC)', href: '/windmill-maintenance-contract' },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

export const guideHref = (slug: string) => `/guides/${slug}`;
