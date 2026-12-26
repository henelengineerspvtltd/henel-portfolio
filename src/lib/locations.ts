/**
 * Local service pages for Henel Engineers' home region (rendered by
 * src/app/service-areas/[city]/page.tsx).
 *
 * Each page targets "<service> in <place>" searches for a district Henel can
 * reach easily from its Aralvaimozhi and Marthandam offices.
 *
 * IMPORTANT: Company-specific statements must only restate facts already
 * published on this site (services, products, offices, experience) or work the
 * owner has confirmed (2026-11: windmill work in Tenkasi; lightning arrester work
 * in Virudhunagar, Madurai and Chennai; Dindigul and Trichy are enquiries only).
 * Do not add project names, client names, response times or reviews unless they
 * are real and published. Local context (geography, wind belts, industry, climate)
 * must stay general and accurate.
 */

import type { FaqItem } from './structured-data';
import type { ContentSection, Highlight } from './landing-pages';

export interface LocationPage {
  slug: string;
  /** Short place name used in headings, cards and breadcrumbs. */
  name: string;
  /** District / city name used in schema areaServed. */
  district: string;
  state: 'Tamil Nadu' | 'Kerala' | 'Karnataka' | 'Gujarat' | 'Maharashtra';
  /** <title> (the layout template appends " | Henel Engineers"). */
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  intro: string;
  heroImage: string;
  heroAlt: string;
  highlights: Highlight[];
  /** Towns and localities covered by this page. */
  localities: string[];
  /** Service page slugs (from landing-pages.ts) most relevant here, in priority order. */
  services: string[];
  sections: ContentSection[];
  faqs: FaqItem[];
  /** Slugs of nearby location pages. */
  nearby: string[];
}

const QUOTE = (place: string) =>
  `Call +91 94432 82312 or +91 94436 92711, chat on WhatsApp at +91 94432 82312, email henelkkla@gmail.com, or use the contact form and mention that your site is in ${place}.`;

const OFFICES =
  'Henel Engineers Pvt. Ltd. was incorporated on 17 August 1999 in Aralvaimozhi, Kanyakumari District, and operates from a registered office in Aralvaimozhi and a branch office in Marthandam.';

export const locationPages: LocationPage[] = [
  // ─────────────────────────────── Kanyakumari / Nagercoil ───────────────────────────────
  {
    slug: 'kanyakumari',
    name: 'Kanyakumari & Nagercoil',
    district: 'Kanyakumari',
    state: 'Tamil Nadu',
    metaTitle: 'Lightning Arrester & Windmill, Nagercoil',
    metaDescription:
      'Lightning arresters, earthing, solar and windmill maintenance in Kanyakumari District: Nagercoil, Aralvaimozhi, Muppandal, Marthandam. Since 1999.',
    keywords: [
      'lightning arrester Nagercoil',
      'lightning arrester Kanyakumari',
      'earthing contractor Nagercoil',
      'chemical earthing Kanyakumari',
      'windmill maintenance Muppandal',
      'Aralvaimozhi windmill service',
      'wind turbine service Kanyakumari',
      'solar panel installation Nagercoil',
      'rooftop solar Kanyakumari',
      'lightning protection Marthandam',
    ],
    h1: 'Lightning Arrester, Earthing, Solar & Windmill Services in Kanyakumari',
    intro:
      'Kanyakumari District is home. Henel Engineers was founded in Aralvaimozhi in 1999, next to the Muppandal wind belt, and has a branch office in Marthandam — so sites across Nagercoil, Thuckalay, Kuzhithurai, Colachel and Kanyakumari town are close to our teams.',
    heroImage: '/assets/images/windmill/hero-green-hills.jpg',
    heroAlt: 'Wind turbines on green hills, typical of the Aralvaimozhi and Muppandal wind belt',
    highlights: [
      { value: '1999', label: 'Founded in Aralvaimozhi' },
      { value: '2', label: 'Offices in the district' },
      { value: '24x7', label: 'Windmill breakdown support' },
      { value: '7+', label: 'WTG makes supported' },
    ],
    localities: [
      'Nagercoil',
      'Aralvaimozhi',
      'Muppandal',
      'Marthandam',
      'Thuckalay',
      'Kuzhithurai',
      'Colachel',
      'Kanyakumari',
      'Kulasekharam',
      'Thovalai',
      'Boothapandi',
      'Karungal',
    ],
    services: [
      'windmill-maintenance-contract',
      'lightning-arrester',
      'earthing-system',
      'rooftop-solar-installation',
      'wind-turbine-gearbox-repair',
      'surge-protection-device',
    ],
    sections: [
      {
        heading: 'Windmill operation & maintenance in the Muppandal wind belt',
        paragraphs: [
          'The Aralvaimozhi pass is a gap in the Western Ghats that funnels strong, steady wind onto the plains around Muppandal, which made it one of the earliest and largest wind energy clusters in India. Our registered office is in Aralvaimozhi, inside this belt.',
          'We provide windmill operation and maintenance, Comprehensive Maintenance Contracts (CMC / AMC), gearbox repair and overhaul, blade patching, generator and transformer rewinding, hydraulic and PCB servicing, erection works, spare parts and 24x7 breakdown support for turbine owners in the district.',
        ],
      },
      {
        heading: 'Lightning protection for a coastal, two-monsoon district',
        paragraphs: [
          'Kanyakumari District receives rain from both the south-west and north-east monsoons, and thunderstorms are common before and during both seasons. Tall buildings, churches and temples, hospitals, schools, factories and telecom towers here all benefit from a properly designed lightning protection system.',
          'We supply and install ESE lightning arresters (TOPBAS SIRIUS and UMBRAECO), copper bonded conventional lightning arresters, earthing systems and Type 1 + 2 surge protection devices, and design the complete system for the building.',
        ],
      },
      {
        heading: 'Earthing in coastal and laterite soils',
        paragraphs: [
          'Near the coast at Colachel, Kanyakumari town and the fishing villages in between, salt-laden air and moist soil speed up corrosion of earth electrodes and connections; inland, laterite and rocky ground can make low earth resistance hard to achieve. We choose the electrode (copper bonded or GI), backfill compound and pit design to suit the soil at your site.',
        ],
        bullets: [
          'Chemical earth electrodes and earth pits with polyplastic or FRP covers',
          'Copper bonded earth rods — 17.2 mm, 1 m / 2 m / 3 m',
          'Class B GI pipe earth rods — 48 mm, 1 m / 2 m / 3 m',
          'CARBOMAXX earthing compound in 10 kg and 25 kg bags',
        ],
      },
      {
        heading: 'Solar installation and maintenance',
        paragraphs: [
          'We install rooftop solar for homes and businesses and commercial solar systems across Nagercoil and the district, and maintain and clean existing plants. Every solar installation we design includes proper earthing and lightning protection for the array.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where are your offices in Kanyakumari District?',
        answer:
          'Our registered office is at No.8, 1104 J/64, Kamaraj Nagar, Aralvaimozhi — 629 301, and our branch office is on Kalluthotti - Marthandam Road, Unnamalaikadai, Marthandam — 629 165.',
      },
      {
        question: 'Do you maintain windmills in Muppandal and Aralvaimozhi?',
        answer:
          'Yes. Henel Engineers is based in Aralvaimozhi and provides windmill operation & maintenance, CMC / AMC contracts, gearbox, blade and generator repairs, erection works, spare parts and 24x7 breakdown support for wind turbine owners in the Muppandal–Aralvaimozhi wind belt.',
      },
      {
        question: 'Do you install lightning arresters in Nagercoil?',
        answer:
          'Yes. We supply and install ESE and conventional lightning arresters, earthing systems and surge protection devices for homes, commercial buildings, institutions and industries in Nagercoil and across Kanyakumari District.',
      },
      {
        question: 'Which earth rod is best near the coast?',
        answer:
          'Salt air and moist coastal soil corrode earthing faster, so copper bonded earth rods with a good backfill compound and a corrosion-resistant FRP earth pit cover are usually preferred. We recommend the electrode after checking your site and soil.',
      },
      { question: 'How do I get a quote in Kanyakumari District?', answer: QUOTE('Kanyakumari District') },
    ],
    nearby: ['tirunelveli', 'thiruvananthapuram', 'thoothukudi'],
  },

  // ─────────────────────────────────────── Tirunelveli ───────────────────────────────────────
  {
    slug: 'tirunelveli',
    name: 'Tirunelveli',
    district: 'Tirunelveli',
    state: 'Tamil Nadu',
    metaTitle: 'Lightning Arrester & Windmill, Tirunelveli',
    metaDescription:
      'Lightning arresters, earthing, solar and windmill maintenance in Tirunelveli: Palayamkottai, Radhapuram, Panagudi, Valliyoor. Est. 1999.',
    keywords: [
      'lightning arrester Tirunelveli',
      'earthing contractor Tirunelveli',
      'chemical earthing Tirunelveli',
      'windmill maintenance Tirunelveli',
      'windmill service Radhapuram',
      'wind turbine repair Panagudi',
      'solar panel installation Tirunelveli',
      'surge protection device Tirunelveli',
      'lightning protection Palayamkottai',
    ],
    h1: 'Lightning Arrester, Earthing, Solar & Windmill Services in Tirunelveli',
    intro:
      'Tirunelveli is our nearest major city — the Aralvaimozhi pass and our registered office sit at the southern edge of the district’s wind country. We serve Tirunelveli city, Palayamkottai, the Radhapuram–Panagudi–Valliyoor wind belt and industries at SIPCOT Gangaikondan.',
    heroImage: '/assets/images/windmill/tower-technician.jpg',
    heroAlt: 'Technician on a wind turbine tower carrying out maintenance',
    highlights: [
      { value: '~60 km', label: 'From our Aralvaimozhi office' },
      { value: '25+', label: 'Years of experience' },
      { value: '24x7', label: 'Windmill breakdown support' },
      { value: '30+', label: 'Active windmill CMCs' },
    ],
    localities: [
      'Tirunelveli',
      'Palayamkottai',
      'Radhapuram',
      'Panagudi',
      'Valliyoor',
      'Nanguneri',
      'Ambasamudram',
      'Cheranmahadevi',
      'Gangaikondan',
      'Kalakad',
      'Tisaiyanvilai',
    ],
    services: [
      'windmill-maintenance-contract',
      'lightning-arrester',
      'earthing-system',
      'wind-turbine-blade-repair',
      'commercial-solar-power-plant',
      'surge-protection-device',
    ],
    sections: [
      {
        heading: 'Windmill maintenance across Radhapuram, Panagudi and Valliyoor',
        paragraphs: [
          'The southern taluks of Tirunelveli District — Radhapuram, Nanguneri and the area around Panagudi and Valliyoor — catch the same wind that flows through the Aralvaimozhi pass and hold a large number of wind turbines. These sites are a short drive from our Aralvaimozhi office along NH 44.',
          'For turbine owners here we provide operation & maintenance, CMC / AMC contracts, gearbox repair, blade patching and lightning damage repair, generator rewinding and bearing replacement, hydraulic and PCB servicing, spare parts and 24x7 breakdown support.',
        ],
      },
      {
        heading: 'Lightning protection for Tirunelveli buildings and industries',
        paragraphs: [
          'Hospitals, colleges, temples, commercial complexes and factories in Tirunelveli and Palayamkottai, and plants at SIPCOT Gangaikondan, need lightning protection designed for the structure — not just a rod on the roof. We design the system, supply ESE or conventional air terminals, down conductors and earthing, and add surge protection devices at the main panel.',
        ],
        bullets: [
          'TOPBAS SIRIUS ESE lightning arrester — protection radius up to 107 m',
          'UMBRAECO ESE lightning arrester — protection radius up to 51 m',
          'Copper bonded conventional lightning arrester — 100 kA',
          'TOPBAS Type 1 + 2 three-phase SPD (TB7K320T12L)',
        ],
      },
      {
        heading: 'Earthing in dry, rocky ground',
        paragraphs: [
          'Much of Tirunelveli District has hard, dry or rocky soil, where a plain electrode often cannot reach a low earth resistance. Chemical earthing — an electrode surrounded by conductive backfill such as CARBOMAXX compound, inside an inspectable earth pit — helps achieve and hold a low, stable resistance through the dry months.',
        ],
      },
      {
        heading: 'Solar for homes, businesses and wind-farm owners',
        paragraphs: [
          'We install rooftop and commercial solar systems in Tirunelveli and maintain existing plants. Solar arrays sit on rooftops and open ground where they are exposed to lightning, so every installation includes array earthing and surge protection.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How far is Henel Engineers from Tirunelveli?',
        answer:
          'Our registered office in Aralvaimozhi is roughly 60 km from Tirunelveli city along NH 44, and closer still to the Panagudi, Valliyoor and Radhapuram wind sites.',
      },
      {
        question: 'Do you provide windmill CMC in Tirunelveli District?',
        answer:
          'Yes. We offer Comprehensive Maintenance Contracts (CMC / AMC) and on-call repairs for wind turbines in Tirunelveli District, including gearbox, blade, generator, hydraulic and PCB work, with 24x7 breakdown support.',
      },
      {
        question: 'Do you install lightning arresters for factories at SIPCOT Gangaikondan?',
        answer:
          'Yes. We design and install lightning protection, earthing and surge protection for industrial plants, including sites in SIPCOT Gangaikondan and other industrial areas of Tirunelveli District.',
      },
      {
        question: 'What earthing works best in Tirunelveli’s dry soil?',
        answer:
          'In dry or rocky soil, chemical earthing with a conductive backfill compound usually gives a lower and more stable earth resistance than a plain electrode. We check the site and recommend the electrode, compound and number of pits.',
      },
      { question: 'How do I get a quote in Tirunelveli?', answer: QUOTE('Tirunelveli') },
    ],
    nearby: ['kanyakumari', 'tenkasi', 'thoothukudi', 'madurai'],
  },

  // ─────────────────────────────────────── Thoothukudi ───────────────────────────────────────
  {
    slug: 'thoothukudi',
    name: 'Thoothukudi',
    district: 'Thoothukudi',
    state: 'Tamil Nadu',
    metaTitle: 'Lightning Arrester & Windmill, Thoothukudi',
    metaDescription:
      'Lightning protection, corrosion-resistant earthing, solar and windmill maintenance in Thoothukudi (Tuticorin): Kayathar, Ottapidaram, Kovilpatti.',
    keywords: [
      'lightning arrester Thoothukudi',
      'lightning arrester Tuticorin',
      'earthing contractor Thoothukudi',
      'chemical earthing Tuticorin',
      'windmill maintenance Kayathar',
      'wind turbine service Thoothukudi',
      'windmill repair Ottapidaram',
      'solar panel installation Thoothukudi',
      'surge protection Tuticorin',
    ],
    h1: 'Lightning Arrester, Earthing, Solar & Windmill Services in Thoothukudi',
    intro:
      'Thoothukudi (Tuticorin) combines a major wind belt around Kayathar, Ottapidaram and Ettayapuram with port-side industry, thermal power and salt pans along the coast. Henel Engineers serves wind farms and industries across the district from our Aralvaimozhi office.',
    heroImage: '/assets/images/windmill/nacelle-erection-1.jpg',
    heroAlt: 'Crane erecting a wind turbine tower and rotor during installation',
    highlights: [
      { value: '~110 km', label: 'From our Aralvaimozhi office' },
      { value: '25+', label: 'Years of experience' },
      { value: '24x7', label: 'Windmill breakdown support' },
      { value: '7+', label: 'WTG makes supported' },
    ],
    localities: [
      'Thoothukudi',
      'Kayathar',
      'Ottapidaram',
      'Ettayapuram',
      'Kovilpatti',
      'Vilathikulam',
      'Tiruchendur',
      'Srivaikuntam',
      'Sathankulam',
      'Pudukottai (Thoothukudi)',
    ],
    services: [
      'windmill-maintenance-contract',
      'windmill-erection',
      'earthing-system',
      'lightning-arrester',
      'surge-protection-device',
      'solar-lightning-protection-earthing',
    ],
    sections: [
      {
        heading: 'Windmill O&M around Kayathar, Ottapidaram and Ettayapuram',
        paragraphs: [
          'The interior of Thoothukudi District, around Kayathar, Ottapidaram, Ettayapuram and Kovilpatti, is one of Tamil Nadu’s busiest wind energy areas. We provide operation & maintenance and CMC / AMC contracts for turbine owners here, along with gearbox repair, blade patching, generator and transformer rewinding, sleeve ring replacement, hydraulic and PCB servicing, erection works and spare parts.',
          'Our 24x7 breakdown support helps keep downtime short during the high-wind season, when every lost day of generation costs the most.',
        ],
      },
      {
        heading: 'Earthing that survives salt air',
        paragraphs: [
          'Near the port, the salt pans and the coast from Thoothukudi to Tiruchendur, salt-laden air and saline soil corrode GI electrodes, clamps and pit covers much faster than inland. For these sites we usually recommend copper bonded earth rods, a conductive backfill compound such as CARBOMAXX, and corrosion-resistant FRP earth pit covers, with periodic earth resistance testing.',
        ],
      },
      {
        heading: 'Lightning and surge protection for industry',
        paragraphs: [
          'Port facilities, warehouses, chemical and process plants, and tall structures across Thoothukudi need lightning protection and surge protection designed to the risk. We design the system and supply and install ESE lightning arresters, down conductors, earthing and Type 1 + 2 surge protection devices.',
        ],
      },
      {
        heading: 'Solar plant protection and maintenance',
        paragraphs: [
          'Open-ground and rooftop solar plants in the district are exposed to lightning and coastal corrosion. We install solar systems and provide solar earthing, lightning protection, cleaning and maintenance for existing plants.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you service windmills in Kayathar and Ottapidaram?',
        answer:
          'Yes. Henel Engineers provides windmill operation & maintenance, CMC / AMC contracts, repairs, erection works, spare parts and 24x7 breakdown support for wind turbines across Thoothukudi District, including Kayathar, Ottapidaram, Ettayapuram and Kovilpatti.',
      },
      {
        question: 'Which earthing is suitable near the Thoothukudi coast?',
        answer:
          'Coastal salt air and saline soil corrode earthing quickly. Copper bonded earth rods with conductive backfill compound and corrosion-resistant FRP earth pit covers usually last much longer than plain GI electrodes in these conditions.',
      },
      {
        question: 'Do you install lightning protection for industries in Thoothukudi?',
        answer:
          'Yes. We design and install lightning protection systems, earthing and surge protection devices for industrial plants, warehouses and commercial buildings in Thoothukudi.',
      },
      {
        question: 'How far is Henel Engineers from Thoothukudi?',
        answer:
          'Our registered office in Aralvaimozhi, Kanyakumari District, is roughly 110 km from Thoothukudi city by road via Tirunelveli.',
      },
      { question: 'How do I get a quote in Thoothukudi?', answer: QUOTE('Thoothukudi District') },
    ],
    nearby: ['tirunelveli', 'kanyakumari', 'madurai'],
  },

  // ───────────────────────────────────────── Madurai ─────────────────────────────────────────
  {
    slug: 'madurai',
    name: 'Madurai',
    district: 'Madurai',
    state: 'Tamil Nadu',
    metaTitle: 'Lightning Arrester & Earthing, Madurai',
    metaDescription:
      'Lightning arresters, chemical earthing, surge protection, solar and windmill services in Madurai, Theni, Dindigul and Virudhunagar. Est. 1999.',
    keywords: [
      'lightning arrester Madurai',
      'ESE lightning arrester Madurai',
      'earthing contractor Madurai',
      'chemical earthing Madurai',
      'surge protection device Madurai',
      'solar panel installation Madurai',
      'rooftop solar Madurai',
      'windmill maintenance Theni',
      'lightning protection Virudhunagar',
    ],
    h1: 'Lightning Arrester, Earthing, Solar & Windmill Services in Madurai',
    intro:
      'Madurai is southern Tamil Nadu’s largest city, with hospitals, colleges, temples, high-rise buildings and industrial estates such as Kappalur that all need sound lightning protection and earthing. Henel Engineers has carried out lightning arrester work in Madurai and serves the city and the surrounding Theni, Dindigul and Virudhunagar districts.',
    heroImage: '/assets/images/lightning-protection/work/install-1.jpg',
    heroAlt: 'Lightning arrester installed on a rooftop mast above a temple building',
    highlights: [
      { value: 'Since 1999', label: 'Engineering experience' },
      { value: '107 m', label: 'Max. ESE protection radius' },
      { value: '1–3 m', label: 'Earth rod lengths' },
      { value: '24x7', label: 'Windmill breakdown support' },
    ],
    localities: [
      'Madurai',
      'Thirumangalam',
      'Melur',
      'Usilampatti',
      'Kappalur',
      'Theni',
      'Cumbum',
      'Dindigul',
      'Virudhunagar',
      'Sivakasi',
    ],
    services: [
      'lightning-arrester',
      'ese-lightning-arrester',
      'earthing-system',
      'surge-protection-device',
      'rooftop-solar-installation',
      'windmill-maintenance-contract',
    ],
    sections: [
      {
        heading: 'Lightning protection for Madurai’s tall buildings and institutions',
        paragraphs: [
          'Temples and gopurams, hospitals, colleges, apartment blocks and commercial complexes in Madurai are among the tallest structures in their neighbourhoods, which makes them the most likely to be struck. We design lightning protection for the whole structure — air terminal, down conductors and earthing — rather than a single rod.',
          'For large roofs and campuses, an ESE lightning arrester can cover a wide radius from a single mast: the TOPBAS SIRIUS covers up to 107 m and the UMBRAECO up to 51 m (Level IV, 5 m mast). For smaller buildings, copper bonded conventional arresters remain a cost-effective option.',
        ],
      },
      {
        heading: 'Earthing and surge protection for industry',
        paragraphs: [
          'Factories at Kappalur and the industrial belts towards Virudhunagar and Sivakasi run motors, drives and control electronics that are easily damaged by surges. We install chemical earthing with copper bonded or GI electrodes and Type 1 + 2 surge protection devices at the main incomer, so both lightning and switching surges are safely diverted.',
        ],
        bullets: [
          'Chemical earth electrodes and earth pits',
          'Copper bonded and Class B GI earth rods',
          'CARBOMAXX earthing compound',
          'Type 1 + 2 three-phase SPD — Uc 320 VAC, Iimp 7 kA, In 30 kA',
        ],
      },
      {
        heading: 'Rooftop and commercial solar',
        paragraphs: [
          'Madurai’s strong sunshine suits rooftop solar for homes, hospitals, schools and businesses. We install, maintain and clean solar systems and include array earthing and lightning protection in every design.',
        ],
      },
      {
        heading: 'Wind sites in Theni and Dindigul',
        paragraphs: [
          'West of Madurai, the Cumbum valley in Theni District and parts of Dindigul District have wind turbine sites. We provide operation & maintenance, repairs, spare parts and 24x7 breakdown support for turbine owners there.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you install lightning arresters in Madurai?',
        answer:
          'Yes. Henel Engineers has carried out lightning arrester work in Madurai and supplies and installs ESE and conventional lightning arresters, with complete earthing and surge protection, for homes, temples, hospitals, institutions, commercial buildings and factories.',
      },
      {
        question: 'Which lightning arrester is best for a temple or tall building?',
        answer:
          'Tall, valuable structures are usually best protected by an ESE lightning arrester on a mast above the highest point, connected through dedicated down conductors to a low-resistance earthing system. We check the structure and recommend the arrester model and mast height.',
      },
      {
        question: 'Do you provide earthing for factories in Kappalur?',
        answer:
          'Yes. We design and install chemical earthing, earth pits and surge protection for industrial units in Kappalur and other industrial areas around Madurai.',
      },
      {
        question: 'Do you maintain windmills in Theni District?',
        answer:
          'Yes. We provide windmill operation & maintenance, repairs, spare parts and 24x7 breakdown support for wind turbines in Theni, Dindigul and other districts around Madurai.',
      },
      { question: 'How do I get a quote in Madurai?', answer: QUOTE('Madurai') },
    ],
    nearby: ['virudhunagar', 'dindigul', 'tiruchirappalli', 'tirunelveli'],
  },

  // ─────────────────────────────────────── Coimbatore ───────────────────────────────────────
  {
    slug: 'coimbatore',
    name: 'Coimbatore',
    district: 'Coimbatore',
    state: 'Tamil Nadu',
    metaTitle: 'Lightning Arrester & Windmill, Coimbatore',
    metaDescription:
      'Windmill maintenance in the Palakkad Gap wind belt, plus lightning arresters, earthing and solar for Coimbatore industries. Pollachi, Kinathukadavu.',
    keywords: [
      'lightning arrester Coimbatore',
      'earthing contractor Coimbatore',
      'chemical earthing Coimbatore',
      'surge protection device Coimbatore',
      'windmill maintenance Coimbatore',
      'windmill service Pollachi',
      'wind turbine gearbox repair Coimbatore',
      'solar panel installation Coimbatore',
      'industrial earthing Coimbatore',
    ],
    h1: 'Lightning Arrester, Earthing, Solar & Windmill Services in Coimbatore',
    intro:
      'Coimbatore sits at the mouth of the Palakkad Gap, the break in the Western Ghats that drives one of India’s strongest wind belts, and is one of South India’s biggest engineering and manufacturing hubs. Henel Engineers serves wind farms around Pollachi and Kinathukadavu and industries across the city.',
    heroImage: '/assets/images/windmill/gearbox-repair.jpg',
    heroAlt: 'Wind turbine gearbox and generator assembly lifted by crane during repair',
    highlights: [
      { value: '25+', label: 'Years in wind energy' },
      { value: '7+', label: 'WTG makes supported' },
      { value: '30+', label: 'Active windmill CMCs' },
      { value: '24x7', label: 'Breakdown support' },
    ],
    localities: [
      'Coimbatore',
      'Pollachi',
      'Kinathukadavu',
      'Sulur',
      'Mettupalayam',
      'Annur',
      'Karamadai',
      'Valparai',
      'Sultanpet',
      'Negamam',
    ],
    services: [
      'windmill-maintenance-contract',
      'wind-turbine-gearbox-repair',
      'windmill-generator-rewinding',
      'earthing-system',
      'surge-protection-device',
      'commercial-solar-power-plant',
    ],
    sections: [
      {
        heading: 'Windmill maintenance in the Palakkad Gap wind belt',
        paragraphs: [
          'Wind accelerates through the Palakkad Gap during the south-west monsoon and spreads across the plains south and east of Coimbatore, around Pollachi, Kinathukadavu, Negamam and Sultanpet and on towards Palladam and Udumalpet. Many textile and engineering companies own captive wind turbines here.',
          'We provide operation & maintenance and CMC / AMC contracts, gearbox repair and overhaul, blade patching, generator and transformer rewinding with bearing replacement, hydraulic and PCB servicing, spare parts and 24x7 breakdown support — supporting 7+ WTG makes.',
        ],
      },
      {
        heading: 'Earthing and surge protection for Coimbatore industry',
        paragraphs: [
          'Coimbatore’s pump, motor, foundry, textile and precision-engineering units depend on CNC machines, drives and PLCs that are sensitive to surges and poor earthing. We design and install chemical earthing systems and Type 1 + 2 surge protection devices so fault and lightning currents are safely diverted away from equipment.',
        ],
        bullets: [
          'Earthing system design, installation and earth pits',
          'Copper bonded and GI earth rods, CARBOMAXX compound',
          'TOPBAS Type 1 + 2 three-phase SPD',
          'ESE and conventional lightning arresters',
        ],
      },
      {
        heading: 'Lightning protection for factories, campuses and high-rises',
        paragraphs: [
          'Thunderstorms are common around Coimbatore before and during the monsoons, and factory sheds, educational campuses, hospitals and new high-rise buildings all need structure-wide lightning protection. We design the system and install ESE or conventional air terminals, down conductors and earthing.',
        ],
      },
      {
        heading: 'Commercial and rooftop solar',
        paragraphs: [
          'Industrial roofs across Coimbatore are well suited to commercial solar. We install and maintain rooftop and commercial solar plants with proper array earthing and lightning protection.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you provide windmill maintenance around Pollachi and Coimbatore?',
        answer:
          'Yes. Henel Engineers provides windmill operation & maintenance, CMC / AMC contracts, gearbox and generator repairs, blade patching, spare parts and 24x7 breakdown support for wind turbines in the Coimbatore and Pollachi area.',
      },
      {
        question: 'Can you repair a wind turbine gearbox in Coimbatore?',
        answer:
          'Yes. We repair and overhaul wind turbine gearboxes, including replacement of bearings, shafts and gears, for a range of WTG makes.',
      },
      {
        question: 'Do you install earthing and surge protection for factories in Coimbatore?',
        answer:
          'Yes. We design and install chemical earthing, earth pits and Type 1 + 2 surge protection devices for industrial units in Coimbatore to protect machines, drives and control systems.',
      },
      {
        question: 'Do you supply earthing materials in Coimbatore?',
        answer:
          'Yes. We supply copper bonded earth rods, GI earth rods, CARBOMAXX earthing compound and polyplastic or FRP earth pit covers, with or without installation.',
      },
      { question: 'How do I get a quote in Coimbatore?', answer: QUOTE('Coimbatore') },
    ],
    nearby: ['tiruppur', 'dindigul', 'madurai'],
  },

  // ──────────────────────────────────────── Tiruppur ────────────────────────────────────────
  {
    slug: 'tiruppur',
    name: 'Tiruppur',
    district: 'Tiruppur',
    state: 'Tamil Nadu',
    metaTitle: 'Windmill & Lightning Arrester, Tiruppur',
    metaDescription:
      'Windmill O&M, CMC, gearbox and blade repair in Palladam, Udumalpet, Dharapuram and Kangeyam, plus lightning protection and solar for Tiruppur mills.',
    keywords: [
      'windmill maintenance Tiruppur',
      'windmill service Palladam',
      'windmill maintenance Udumalpet',
      'wind turbine repair Dharapuram',
      'windmill CMC Tiruppur',
      'lightning arrester Tiruppur',
      'earthing contractor Tiruppur',
      'solar panel installation Tiruppur',
      'textile mill lightning protection',
    ],
    h1: 'Windmill Maintenance, Lightning Arrester & Solar Services in Tiruppur',
    intro:
      'Tiruppur District holds one of the densest concentrations of wind turbines in India — around Palladam, Udumalpet, Dharapuram and Kangeyam — many of them owned by textile and knitwear mills for captive power. Henel Engineers keeps those turbines running and protects the mills they power.',
    heroImage: '/assets/images/windmill/blade-patching.jpg',
    heroAlt: 'Technician working inside a wind turbine hub during blade patching and repair',
    highlights: [
      { value: '30+', label: 'Active windmill CMCs' },
      { value: '7+', label: 'WTG makes supported' },
      { value: '25+', label: 'Years in wind energy' },
      { value: '24x7', label: 'Breakdown support' },
    ],
    localities: [
      'Tiruppur',
      'Palladam',
      'Udumalpet',
      'Dharapuram',
      'Kangeyam',
      'Avinashi',
      'Madathukulam',
      'Kundadam',
      'Gudimangalam',
      'Vellakoil',
    ],
    services: [
      'windmill-maintenance-contract',
      'wind-turbine-gearbox-repair',
      'wind-turbine-blade-repair',
      'wind-turbine-hydraulic-pcb-repair',
      'windmill-spare-parts',
      'lightning-arrester',
    ],
    sections: [
      {
        heading: 'Windmill O&M for captive power owners',
        paragraphs: [
          'Wind from the Palakkad Gap sweeps across Palladam, Udumalpet, Madathukulam, Dharapuram and Kangeyam, and textile mills, spinning units and other businesses in the region have invested heavily in wind turbines to cut their power costs. When a turbine stops, the owner loses generation they were counting on.',
          'We provide operation & maintenance and Comprehensive Maintenance Contracts (CMC / AMC), gearbox repair and overhaul, blade patching and lightning damage repair, generator and transformer rewinding, sleeve ring replacement, hydraulic and PCB servicing, windmill security services, spare parts and 24x7 breakdown support.',
        ],
      },
      {
        heading: 'Lightning damage on wind turbines',
        paragraphs: [
          'As the tallest objects for kilometres, wind turbines are frequently struck by lightning. Strikes can damage blade tips, bearings and the turbine’s control electronics. We repair lightning-damaged blades and PCBs and check the turbine’s earthing so that future strikes are carried safely to ground.',
        ],
      },
      {
        heading: 'Lightning protection and earthing for mills',
        paragraphs: [
          'Spinning mills, knitting and dyeing units and warehouses hold valuable machinery and highly combustible stock. We design and install lightning protection, earthing and surge protection for mill buildings so a strike or surge does not become a fire or a long shutdown.',
        ],
        bullets: [
          'ESE lightning arresters — TOPBAS SIRIUS and UMBRAECO',
          'Chemical earthing and earth pits',
          'Type 1 + 2 surge protection devices at the main incomer',
        ],
      },
      {
        heading: 'Rooftop solar for mills and factories',
        paragraphs: [
          'Large mill roofs in Tiruppur suit commercial solar. We install and maintain rooftop and commercial solar plants with array earthing and lightning protection included.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you maintain windmills in Palladam and Udumalpet?',
        answer:
          'Yes. Henel Engineers provides windmill operation & maintenance, CMC / AMC contracts, repairs, spare parts and 24x7 breakdown support for wind turbines across Tiruppur District, including Palladam, Udumalpet, Dharapuram and Kangeyam.',
      },
      {
        question: 'Can you repair a wind turbine blade damaged by lightning?',
        answer:
          'Yes. We carry out blade patching and lightning damage repair, and can check the turbine’s earthing and electronics after a strike.',
      },
      {
        question: 'Do you take over windmill maintenance contracts from other service providers?',
        answer:
          'Yes. Turbine owners can move their maintenance to Henel Engineers under a CMC / AMC contract. Share your turbine make, model and location and we will plan an inspection.',
      },
      {
        question: 'Do you install lightning protection for textile mills?',
        answer:
          'Yes. We design and install lightning arresters, earthing systems and surge protection devices for spinning mills, knitting and dyeing units and warehouses in Tiruppur.',
      },
      { question: 'How do I get a quote in Tiruppur?', answer: QUOTE('Tiruppur District') },
    ],
    nearby: ['coimbatore', 'madurai', 'tirunelveli'],
  },

  // ──────────────────────────────────── Thiruvananthapuram ────────────────────────────────────
  {
    slug: 'thiruvananthapuram',
    name: 'Thiruvananthapuram',
    district: 'Thiruvananthapuram',
    state: 'Kerala',
    metaTitle: 'Lightning Arrester, Thiruvananthapuram',
    metaDescription:
      'Lightning arresters, chemical earthing, surge protection and rooftop solar in Thiruvananthapuram (Trivandrum), about 45 km from our Marthandam branch.',
    keywords: [
      'lightning arrester Thiruvananthapuram',
      'lightning arrester Trivandrum',
      'lightning protection Kerala',
      'earthing contractor Trivandrum',
      'chemical earthing Thiruvananthapuram',
      'surge protection device Trivandrum',
      'rooftop solar Thiruvananthapuram',
      'solar panel installation Trivandrum',
      'ESE lightning arrester Kerala',
    ],
    h1: 'Lightning Arrester, Earthing & Solar in Thiruvananthapuram',
    intro:
      'Kerala sees some of the most intense lightning in India, especially in the pre-monsoon months and the October–November thunderstorm season. Our Marthandam branch is about 45 km from Thiruvananthapuram, so Henel Engineers can reach sites across Trivandrum, Neyyattinkara, Kazhakkoottam and Vizhinjam easily.',
    heroImage: '/assets/images/lightning-protection/hero-storm.jpg',
    heroAlt: 'Lightning storm over a city with a lightning arrester installed on a rooftop',
    highlights: [
      { value: '~45 km', label: 'From our Marthandam branch' },
      { value: '107 m', label: 'Max. ESE protection radius' },
      { value: 'Type 1+2', label: 'Surge protection devices' },
      { value: 'Since 1999', label: 'Engineering experience' },
    ],
    localities: [
      'Thiruvananthapuram',
      'Neyyattinkara',
      'Parassala',
      'Kazhakkoottam',
      'Technopark',
      'Vizhinjam',
      'Kovalam',
      'Nedumangad',
      'Attingal',
      'Balaramapuram',
    ],
    services: [
      'lightning-arrester',
      'ese-lightning-arrester',
      'surge-protection-device',
      'earthing-system',
      'rooftop-solar-installation',
      'solar-lightning-protection-earthing',
    ],
    sections: [
      {
        heading: 'Why lightning protection matters in Kerala',
        paragraphs: [
          'Kerala experiences frequent and severe thunderstorms, particularly from March to May and during the north-east monsoon (thulavarsham) in October and November. Homes on high ground, apartment towers, churches, temples, hospitals, schools and IT campuses are all exposed.',
          'We design complete lightning protection systems — ESE or conventional air terminal, dedicated down conductors and low-resistance earthing — and add surge protection so electronics and appliances are protected from induced surges as well as direct strikes.',
        ],
      },
      {
        heading: 'Surge protection for homes, offices and IT campuses',
        paragraphs: [
          'Most lightning damage in a city is caused not by direct strikes but by surges entering through power and data lines. Offices and IT campuses around Kazhakkoottam and Technopark, hospitals and homes with inverters and solar systems all benefit from a Type 1 + 2 SPD at the main distribution board, backed by good earthing.',
        ],
      },
      {
        heading: 'Earthing in laterite and high-rainfall soil',
        paragraphs: [
          'Thiruvananthapuram’s laterite hills and heavy rainfall change soil moisture sharply between seasons, so earth resistance can drift. Chemical earth electrodes with conductive backfill, inside an inspectable earth pit, help keep resistance low and stable all year. Near the coast at Vizhinjam and Kovalam, we prefer copper bonded rods and FRP pit covers to resist corrosion.',
        ],
      },
      {
        heading: 'Rooftop solar with proper protection',
        paragraphs: [
          'Rooftop solar is growing fast across Kerala. We install rooftop solar for homes and businesses and make sure the array, inverter and wiring are properly earthed and protected against lightning and surges.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you install lightning arresters in Thiruvananthapuram?',
        answer:
          'Yes. Henel Engineers supplies and installs ESE and conventional lightning arresters, earthing systems and surge protection devices for homes, apartments, institutions, offices and industries in Thiruvananthapuram District.',
      },
      {
        question: 'How far is your office from Trivandrum?',
        answer:
          'Our branch office on Kalluthotti - Marthandam Road, Marthandam, Tamil Nadu, is about 45 km from Thiruvananthapuram city along the NH 66 corridor, close to Parassala and Neyyattinkara.',
      },
      {
        question: 'Does my house in Kerala need a lightning arrester?',
        answer:
          'Houses on high ground, tall or isolated homes and homes with rooftop solar are at higher risk. A lightning arrester with proper earthing, plus a surge protection device at the main board, protects both the structure and the appliances. We can assess your house and recommend the right system.',
      },
      {
        question: 'Do you install surge protection for offices and IT companies?',
        answer:
          'Yes. We install Type 1 + 2 surge protection devices and earthing for offices, IT campuses, hospitals and commercial buildings in Thiruvananthapuram.',
      },
      { question: 'How do I get a quote in Thiruvananthapuram?', answer: QUOTE('Thiruvananthapuram') },
    ],
    nearby: ['kanyakumari', 'tirunelveli', 'coimbatore'],
  },
  // ─────────────────────────────────────── Tenkasi ───────────────────────────────────────
  {
    slug: 'tenkasi',
    name: 'Tenkasi',
    district: 'Tenkasi',
    state: 'Tamil Nadu',
    metaTitle: 'Windmill & Lightning Arrester, Tenkasi',
    metaDescription:
      'Windmill maintenance, repairs and spare parts, plus lightning arresters and earthing, in Tenkasi, Sengottai and Sankarankovil. Est. 1999.',
    keywords: [
      'windmill maintenance Tenkasi',
      'wind turbine service Tenkasi',
      'windmill repair Sankarankovil',
      'WTG maintenance Tenkasi',
      'lightning arrester Tenkasi',
      'earthing contractor Tenkasi',
      'windmill spare parts Tenkasi',
    ],
    h1: 'Windmill Maintenance, Lightning Arrester & Earthing in Tenkasi',
    intro:
      'Tenkasi District sits below the Western Ghats, where the Shencottah gap funnels wind onto the plains and wind turbines are part of the landscape. Henel Engineers has carried out windmill work in Tenkasi District and serves turbine owners, factories, institutions and homes across the district.',
    heroImage: '/assets/images/windmill/hub-maintenance.jpg',
    heroAlt: 'Crane erecting a wind turbine nacelle onto a tower',
    highlights: [
      { value: '25+ yrs', label: 'Wind energy experience' },
      { value: '7+', label: 'WTG makes supported' },
      { value: '24x7', label: 'Breakdown support' },
      { value: 'Since 1999', label: 'Engineering experience' },
    ],
    localities: [
      'Tenkasi',
      'Sengottai (Shencottah)',
      'Kadayanallur',
      'Sankarankovil',
      'Alangulam',
      'Puliyangudi',
      'Surandai',
      'Sivagiri',
      'Courtallam',
    ],
    services: [
      'windmill-maintenance-contract',
      'wind-turbine-gearbox-repair',
      'windmill-generator-rewinding',
      'wind-turbine-blade-repair',
      'windmill-spare-parts',
      'lightning-arrester',
    ],
    sections: [
      {
        heading: 'Windmill work in Tenkasi District',
        paragraphs: [
          'Henel Engineers has carried out windmill work in Tenkasi District. We provide operation and maintenance, repairs, spare parts and 24x7 breakdown support for wind turbines across the district, from the Shencottah gap side to the Sankarankovil area.',
          'Our wind team covers the whole turbine: gearbox repair, overhaul and replacement, including in-tower service where the fault allows; generator rewinding, slip ring repair and bearing replacement; blade patching and lightning damage repair; and hydraulic and PCB servicing.',
        ],
        bullets: [
          'Windmill maintenance contracts (CMC / AMC)',
          'Gearbox repair, overhaul and replacement',
          'Generator rewinding and slip ring repair',
          'Blade patching and lightning damage repair',
          'Windmill spare parts supply',
        ],
      },
      {
        heading: 'Lightning protection for turbines and buildings',
        paragraphs: [
          'Turbines on open ground and ridges are frequent lightning targets, and a strike can damage blades, electronics and control systems. Because we also run a lightning protection division, we can check a turbine’s earthing and surge protection as well as repair the damage.',
          'For factories, schools, hospitals, temples and homes in Tenkasi, we supply and install ESE and conventional lightning arresters with complete earthing and surge protection.',
        ],
      },
      {
        heading: 'Within reach of our Aralvaimozhi base',
        paragraphs: [
          OFFICES +
            ' Our teams already travel through Tirunelveli and the Kayathar wind belt to reach Tenkasi District.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you maintain windmills in Tenkasi District?',
        answer:
          'Yes. Henel Engineers has carried out windmill work in Tenkasi District and provides operation and maintenance, repairs, spare parts and 24x7 breakdown support for wind turbines across the district.',
      },
      {
        question: 'Can you repair wind turbine gearboxes and generators in Tenkasi?',
        answer:
          'Yes. We carry out gearbox repair, overhaul and replacement, including in-tower service where the fault allows, as well as generator rewinding, slip ring repair and bearing replacement.',
      },
      {
        question: 'Do you install lightning arresters in Tenkasi?',
        answer:
          'Yes. We supply and install ESE and conventional lightning arresters, earthing systems and surge protection devices for buildings, factories and institutions in Tenkasi District.',
      },
      { question: 'How do I get a quote in Tenkasi?', answer: QUOTE('Tenkasi District') },
    ],
    nearby: ['tirunelveli', 'kanyakumari', 'virudhunagar'],
  },

  // ───────────────────────────────── Virudhunagar & Sivakasi ─────────────────────────────────
  {
    slug: 'virudhunagar',
    name: 'Virudhunagar & Sivakasi',
    district: 'Virudhunagar',
    state: 'Tamil Nadu',
    metaTitle: 'Lightning Arrester in Virudhunagar',
    metaDescription:
      'Lightning arresters, earthing and surge protection in Virudhunagar, Sivakasi, Rajapalayam and Sattur, for factories, mills and buildings. Est. 1999.',
    keywords: [
      'lightning arrester Virudhunagar',
      'lightning arrester Sivakasi',
      'lightning protection Sivakasi',
      'lightning arrester Rajapalayam',
      'earthing contractor Virudhunagar',
      'chemical earthing Sivakasi',
      'surge protection Virudhunagar',
    ],
    h1: 'Lightning Arrester, Earthing & Surge Protection in Virudhunagar',
    intro:
      'Virudhunagar District is one of Tamil Nadu’s busiest industrial areas, with fireworks, match and printing units in Sivakasi, spinning mills in Rajapalayam and trading towns such as Virudhunagar, Aruppukottai and Sattur. Henel Engineers has carried out lightning arrester work in Virudhunagar District and serves sites across the district.',
    heroImage: '/assets/images/lightning-protection/work/install-new-4.jpg',
    heroAlt: 'Technician installing a lightning arrester mast on a building rooftop',
    highlights: [
      { value: 'Since 1999', label: 'Engineering experience' },
      { value: '107 m', label: 'Max. ESE protection radius' },
      { value: '200 kA', label: 'SIRIUS impulse test' },
      { value: 'Type 1 + 2', label: 'Surge protection' },
    ],
    localities: [
      'Virudhunagar',
      'Sivakasi',
      'Rajapalayam',
      'Sattur',
      'Aruppukottai',
      'Srivilliputhur',
      'Tiruchuli',
      'Watrap',
    ],
    services: [
      'lightning-arrester',
      'ese-lightning-arrester',
      'earthing-system',
      'surge-protection-device',
      'solar-lightning-protection-earthing',
    ],
    sections: [
      {
        heading: 'Lightning arrester work in Virudhunagar District',
        paragraphs: [
          'Henel Engineers has carried out lightning arrester work in Virudhunagar District. We design the whole system rather than fixing a single rod: the air terminal, down conductors, test joints, earthing and surge protection at the electrical panel.',
          'Large factory roofs and sheds are often best covered by an ESE lightning arrester on a mast. The TOPBAS SIRIUS protects up to 107 m and the UMBRAECO up to 51 m (Level IV, 5 m mast). For smaller buildings, copper bonded conventional arresters remain a cost-effective option.',
        ],
      },
      {
        heading: 'Lightning protection for Sivakasi’s industries',
        paragraphs: [
          'Fireworks and match units handle materials where a lightning strike can be especially dangerous, and printing presses and spinning mills run machines and electronics that surges can damage. Each site should be designed to the applicable standards and to any licensing conditions that apply to it.',
          'We assess the site, recommend the arrester type, number and mast height, and install earthing and surge protection to suit the buildings and equipment.',
        ],
        bullets: [
          'Lightning risk assessment and system design',
          'ESE and conventional lightning arresters',
          'Chemical earthing with copper bonded or GI rods',
          'Type 1 + 2 surge protection devices',
        ],
      },
      {
        heading: 'Earthing and rooftop solar',
        paragraphs: [
          'Many mills and factories in the district now run rooftop solar. We earth the array, structures and inverters and add lightning protection that does not shade the panels, using earth rods, CARBOMAXX earthing compound and earth pit covers.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you install lightning arresters in Sivakasi and Virudhunagar?',
        answer:
          'Yes. Henel Engineers has carried out lightning arrester work in Virudhunagar District and supplies and installs ESE and conventional lightning arresters, earthing and surge protection in Sivakasi, Virudhunagar, Rajapalayam, Sattur and nearby towns.',
      },
      {
        question: 'Can you provide lightning protection for fireworks and match units?',
        answer:
          'Yes. We assess each site and design lightning protection, earthing and surge protection to the applicable standards. Owners should also check any lightning protection conditions in their own licence.',
      },
      {
        question: 'Do you provide earthing for spinning mills in Rajapalayam?',
        answer:
          'Yes. We install chemical earthing, earth pits and Type 1 + 2 surge protection devices for spinning mills and other factories in Rajapalayam and across Virudhunagar District.',
      },
      { question: 'How do I get a quote in Virudhunagar District?', answer: QUOTE('Virudhunagar District') },
    ],
    nearby: ['madurai', 'tenkasi', 'tirunelveli'],
  },

  // ─────────────────────────────────────── Chennai ───────────────────────────────────────
  {
    slug: 'chennai',
    name: 'Chennai',
    district: 'Chennai',
    state: 'Tamil Nadu',
    metaTitle: 'Lightning Arrester & Earthing, Chennai',
    metaDescription:
      'ESE and conventional lightning arresters, chemical earthing and surge protection in Chennai for high-rise buildings, offices and factories. Est. 1999.',
    keywords: [
      'lightning arrester Chennai',
      'ESE lightning arrester Chennai',
      'lightning arrester installation Chennai',
      'earthing contractor Chennai',
      'chemical earthing Chennai',
      'surge protection device Chennai',
      'lightning arrester for high rise building Chennai',
    ],
    h1: 'Lightning Arrester, Earthing & Surge Protection in Chennai',
    intro:
      'Chennai’s apartment towers, IT parks, hospitals and industrial estates are among the tallest and most equipment-heavy buildings in Tamil Nadu. Henel Engineers has carried out lightning arrester work in Chennai and supplies and installs complete lightning protection, earthing and surge protection across the city.',
    heroImage: '/assets/images/lightning-protection/work/install-new-2.jpg',
    heroAlt: 'Lightning arrester mast installed on a building under construction',
    highlights: [
      { value: 'Since 1999', label: 'Engineering experience' },
      { value: '107 m', label: 'Max. ESE protection radius' },
      { value: 'NF C 17-102', label: 'SIRIUS standard' },
      { value: 'Type 1 + 2', label: 'Surge protection' },
    ],
    localities: [
      'Chennai',
      'OMR & Sholinganallur',
      'Guindy',
      'Ambattur',
      'Porur',
      'Tambaram',
      'Velachery',
      'Anna Nagar',
      'Sriperumbudur',
      'Oragadam',
    ],
    services: [
      'lightning-arrester',
      'ese-lightning-arrester',
      'surge-protection-device',
      'earthing-system',
      'solar-lightning-protection-earthing',
    ],
    sections: [
      {
        heading: 'Lightning arresters for Chennai’s high-rise buildings',
        paragraphs: [
          'Henel Engineers has carried out lightning arrester work in Chennai. Apartment towers, office blocks and hospitals are usually the tallest points in their area, so they need a complete system: an air terminal above the highest point, dedicated down conductors, a low-resistance earthing system and surge protection at the main panel.',
          'An ESE lightning arrester can protect a large roof or a whole campus from one mast. The TOPBAS SIRIUS covers up to 107 m and follows NF C 17-102, and the UMBRAECO covers up to 51 m (Level IV, 5 m mast).',
        ],
      },
      {
        heading: 'Surge protection for offices, IT parks and factories',
        paragraphs: [
          'Servers, lifts, drives and building management systems are easily damaged by lightning and switching surges. We install Type 1 + 2 surge protection devices at the main incomer and earthing that keeps those surges away from sensitive equipment, for offices along OMR and factories in Ambattur, Guindy, Sriperumbudur and Oragadam.',
        ],
        bullets: [
          'Type 1 + 2 three-phase SPD (Uc 320 VAC, Iimp 7 kA, In 30 kA)',
          'Chemical earthing with copper bonded or GI rods',
          'Earth pits with polyplastic or FRP covers',
        ],
      },
      {
        heading: 'Earthing near the coast',
        paragraphs: [
          'Salt in the air and soil near the coast speeds up corrosion. For coastal sites we often recommend copper bonded earth rods and FRP earth pit covers, with regular earth resistance testing during the north-east monsoon season.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you install lightning arresters in Chennai?',
        answer:
          'Yes. Henel Engineers has carried out lightning arrester work in Chennai and supplies and installs ESE and conventional lightning arresters, earthing and surge protection for apartments, offices, hospitals, institutions and factories.',
      },
      {
        question: 'Which lightning arrester is used for high-rise buildings in Chennai?',
        answer:
          'High-rise buildings often use an ESE lightning arrester on a mast above the roof, because one unit protects a large radius. The final choice depends on a site-specific risk assessment and zone-of-protection calculation.',
      },
      {
        question: 'Your office is in Kanyakumari District. How do you work in Chennai?',
        answer:
          'We plan the site visit, design, material supply and installation for your location and confirm the schedule with you, as we do for projects anywhere in India.',
      },
      { question: 'How do I get a quote in Chennai?', answer: QUOTE('Chennai') },
    ],
    nearby: ['tiruchirappalli', 'madurai', 'coimbatore'],
  },

  // ─────────────────────────────────────── Dindigul ───────────────────────────────────────
  {
    slug: 'dindigul',
    name: 'Dindigul',
    district: 'Dindigul',
    state: 'Tamil Nadu',
    metaTitle: 'Lightning Arrester & Windmill, Dindigul',
    metaDescription:
      'Lightning arresters, earthing, surge protection and windmill maintenance in Dindigul, Palani, Oddanchatram and Kodaikanal. Est. 1999.',
    keywords: [
      'lightning arrester Dindigul',
      'earthing contractor Dindigul',
      'lightning arrester Kodaikanal',
      'lightning arrester Palani',
      'windmill maintenance Dindigul',
      'wind turbine service Oddanchatram',
      'surge protection Dindigul',
    ],
    h1: 'Lightning Arrester, Earthing & Windmill Services in Dindigul',
    intro:
      'Dindigul District runs from the plains around Dindigul town up to the Palani Hills and Kodaikanal, with spinning mills, hospitals, temples, colleges and wind turbine sites in between. Henel Engineers serves the whole district with lightning protection, earthing, surge protection and windmill services.',
    heroImage: '/assets/images/lightning-protection/work/install-new-3.jpg',
    heroAlt: 'Lightning arrester mast installed on a residential building rooftop with solar panels',
    highlights: [
      { value: 'Since 1999', label: 'Engineering experience' },
      { value: '107 m', label: 'Max. ESE protection radius' },
      { value: '25+ yrs', label: 'Wind energy experience' },
      { value: '24x7', label: 'Windmill breakdown support' },
    ],
    localities: [
      'Dindigul',
      'Palani',
      'Oddanchatram',
      'Kodaikanal',
      'Vedasandur',
      'Natham',
      'Nilakottai',
      'Batlagundu',
    ],
    services: [
      'lightning-arrester',
      'earthing-system',
      'surge-protection-device',
      'windmill-maintenance-contract',
      'wind-turbine-gearbox-repair',
      'rooftop-solar-installation',
    ],
    sections: [
      {
        heading: 'Lightning protection in the hills and on the plains',
        paragraphs: [
          'Buildings on high or exposed ground are struck more often. Hilltop temples around Palani, resorts and towers in Kodaikanal, and tall mills and hospitals on the plains all benefit from a complete lightning protection system: an air terminal, down conductors, earthing and surge protection.',
          'We recommend ESE or conventional lightning arresters after a site-specific risk assessment. Rocky hill sites can make low earth resistance harder to achieve, so we design the earthing with chemical electrodes and earthing compound to suit the ground.',
        ],
      },
      {
        heading: 'Earthing and surge protection for mills and institutions',
        paragraphs: [
          'Spinning mills and factories around Dindigul and Vedasandur, and hospitals and colleges across the district, run equipment that surges can damage. We install chemical earthing, earth pits and Type 1 + 2 surge protection devices at the main incomer.',
        ],
        bullets: [
          'Chemical earth electrodes and earth pits',
          'Copper bonded and Class B GI earth rods',
          'CARBOMAXX earthing compound',
          'Type 1 + 2 surge protection devices',
        ],
      },
      {
        heading: 'Wind turbine services near Palani and Oddanchatram',
        paragraphs: [
          'Parts of Dindigul District have wind turbine sites. We provide windmill maintenance contracts, gearbox and generator repair, blade repair, spare parts and 24x7 breakdown support for turbine owners there.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you install lightning arresters in Dindigul and Kodaikanal?',
        answer:
          'Yes. Henel Engineers supplies and installs ESE and conventional lightning arresters, earthing and surge protection for homes, temples, resorts, hospitals, institutions and factories across Dindigul District, including Palani and Kodaikanal.',
      },
      {
        question: 'Can you get good earthing on rocky hill sites?',
        answer:
          'Rocky ground makes low earth resistance harder to reach, so we design the earthing for the site, using chemical earth electrodes and earthing compound, and test the result.',
      },
      {
        question: 'Do you maintain windmills in Dindigul District?',
        answer:
          'Yes. We provide windmill operation and maintenance, gearbox and generator repair, blade repair, spare parts and 24x7 breakdown support for wind turbines in Dindigul District.',
      },
      { question: 'How do I get a quote in Dindigul?', answer: QUOTE('Dindigul District') },
    ],
    nearby: ['madurai', 'coimbatore', 'tiruchirappalli'],
  },

  // ───────────────────────────────────── Tiruchirappalli ─────────────────────────────────────
  {
    slug: 'tiruchirappalli',
    name: 'Tiruchirappalli (Trichy)',
    district: 'Tiruchirappalli',
    state: 'Tamil Nadu',
    metaTitle: 'Lightning Arrester & Earthing, Trichy',
    metaDescription:
      'Lightning arresters, chemical earthing and surge protection in Trichy, Srirangam and Thiruverumbur for factories, temples and institutions. Est. 1999.',
    keywords: [
      'lightning arrester Trichy',
      'lightning arrester Tiruchirappalli',
      'earthing contractor Trichy',
      'chemical earthing Trichy',
      'surge protection device Trichy',
      'lightning arrester Srirangam',
      'lightning protection Thiruverumbur',
    ],
    h1: 'Lightning Arrester, Earthing & Surge Protection in Tiruchirappalli',
    intro:
      'Tiruchirappalli is a major industrial and educational centre, with the engineering and fabrication belt around Thiruverumbur and Thuvakudi, large colleges and hospitals, and landmark temples such as Srirangam. Henel Engineers serves Trichy and the surrounding district with lightning protection, earthing and surge protection.',
    heroImage: '/assets/images/lightning-protection/work/install-5.jpg',
    heroAlt: 'Lightning arrester mast installed on a building under construction',
    highlights: [
      { value: 'Since 1999', label: 'Engineering experience' },
      { value: '107 m', label: 'Max. ESE protection radius' },
      { value: '100 kA', label: 'Conventional arrester rating' },
      { value: 'Type 1 + 2', label: 'Surge protection' },
    ],
    localities: [
      'Tiruchirappalli',
      'Srirangam',
      'Thiruverumbur',
      'Thuvakudi',
      'Samayapuram',
      'Manapparai',
      'Lalgudi',
      'Musiri',
    ],
    services: [
      'lightning-arrester',
      'ese-lightning-arrester',
      'earthing-system',
      'surge-protection-device',
      'commercial-solar-power-plant',
    ],
    sections: [
      {
        heading: 'Earthing and surge protection for Trichy’s industries',
        paragraphs: [
          'Fabrication and engineering units around Thiruverumbur and Thuvakudi run welding sets, drives, cranes and control panels that need a reliable earthing system. We design and install chemical earthing with copper bonded or GI electrodes, earth pits, and Type 1 + 2 surge protection devices at the main incomer.',
        ],
        bullets: [
          'Chemical earth electrodes and earth pits',
          'Copper bonded and Class B GI earth rods',
          'CARBOMAXX earthing compound',
          'Type 1 + 2 three-phase SPD',
        ],
      },
      {
        heading: 'Lightning protection for temples, colleges and hospitals',
        paragraphs: [
          'Temple towers, college blocks and hospitals are usually the tallest structures nearby. We protect them with a complete system: an ESE or conventional lightning arrester, down conductors, test joints and a low-resistance earthing system.',
          'An ESE arrester such as the TOPBAS SIRIUS can cover up to 107 m from one mast (Level IV, 5 m mast), which suits large campuses. For single points or smaller buildings, our copper bonded conventional arrester (100 kA, 5 m radius) can be enough.',
        ],
      },
      {
        heading: 'Solar plants with proper protection',
        paragraphs: [
          'For rooftop and commercial solar plants, we earth the array, structures and inverters and add lightning protection that does not shade the panels.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you install lightning arresters in Trichy?',
        answer:
          'Yes. Henel Engineers supplies and installs ESE and conventional lightning arresters, earthing and surge protection for factories, temples, colleges, hospitals and homes in Tiruchirappalli and nearby towns.',
      },
      {
        question: 'Do you provide earthing for fabrication units in Thiruverumbur?',
        answer:
          'Yes. We design and install chemical earthing, earth pits and surge protection for fabrication and engineering units around Thiruverumbur, Thuvakudi and the rest of Tiruchirappalli District.',
      },
      {
        question: 'Can you protect a temple tower from lightning?',
        answer:
          'Yes. We assess the structure and recommend an ESE or conventional lightning arrester, with dedicated down conductors and an earthing system, placed so that it does not spoil the tower.',
      },
      { question: 'How do I get a quote in Trichy?', answer: QUOTE('Tiruchirappalli') },
    ],
    nearby: ['madurai', 'dindigul', 'chennai'],
  },

  // ─────────────────────────────── Chitradurga & Gadag (Karnataka) ───────────────────────────────
  {
    slug: 'chitradurga-gadag',
    name: 'Chitradurga & Gadag',
    district: 'Chitradurga',
    state: 'Karnataka',
    metaTitle: 'Windmill O&M & Lightning Protection, Chitradurga',
    metaDescription:
      'Wind turbine O&M, gearbox & blade repair, MCR crane support, lightning arresters & chemical earthing in Chitradurga, Gadag & Davanagere, Karnataka. +91 94432 82312.',
    keywords: [
      'windmill maintenance Chitradurga',
      'windmill maintenance Gadag',
      'wind turbine maintenance Karnataka',
      'WTG gearbox repair Chitradurga',
      'wind turbine crane service Karnataka',
      'lightning arrester Chitradurga',
      'chemical earthing Gadag',
      'solar earthing Karnataka',
    ],
    h1: 'Windmill Maintenance, Gearbox Repair & Lightning Protection in Chitradurga & Gadag',
    intro:
      'Chitradurga, Gadag, Davanagere and Koppal form Karnataka’s core wind and solar generation belt. Henel Engineers Pvt. Ltd. brings 25+ years of multi-brand WTG O&M (225 kW–5 MW), gearbox overhauling, blade repair, MCR crane support, and TOPBAS lightning protection to Karnataka wind farms and industrial sites.',
    heroImage: '/assets/images/windmill/hero-green-hills.jpg',
    heroAlt: 'Wind turbines along ridge lines typical of the Chitradurga and Gadag wind belt in Karnataka',
    highlights: [
      { value: '500+', label: 'WTGs serviced across India' },
      { value: '225 kW–5 MW', label: 'Multi-brand WTG support' },
      { value: '24x7', label: 'Breakdown & MCR support' },
      { value: 'TOPBAS', label: 'Authorised ESE supplier' },
    ],
    localities: ['Chitradurga', 'Gadag', 'Davanagere', 'Koppal', 'Ballari', 'Hiriyur', 'Jagalur', 'Kappatagudda', 'Hubballi-Dharwad'],
    services: [
      'windmill-maintenance-contract',
      'wind-turbine-gearbox-repair',
      'wind-turbine-major-component-replacement',
      'wind-turbine-blade-repair',
      'lightning-arrester',
      'earthing-system',
    ],
    sections: [
      {
        heading: 'Multi-brand windmill O&M across Karnataka’s wind ridges',
        paragraphs: [
          'Turbines across Chitradurga, Kappatagudda (Gadag), Davanagere and Koppal operate through intense monsoon wind seasons where unplanned gearbox, generator, blade, or PCB failures quickly erase annual yield. Henel Engineers provides COAMC/AOMC contracts, in-tower gearbox repair, in-nacelle generator rewinding, E-Lab PCB servicing, and heavy crane MCR support across Vestas, NEG Micon, Suzlon, Gamesa / Siemens Gamesa, Enercon, and ReGen platforms.',
        ],
        bullets: [
          'COAMC / AOMC contracts & pre-monsoon preventive maintenance',
          'Gearbox repair, workshop overhaul & MCR crane swaps',
          'On-site blade patching & lightning damage restoration',
          'Electronics Lab (E-Lab) PCB & converter card repair with standby support',
        ],
      },
      {
        heading: 'Lightning protection & chemical earthing for rocky ridge soil',
        paragraphs: [
          'Elevated wind ridges, substations, and solar parks in North Karnataka frequently face rocky, high-resistivity soil. We supply and install TOPBAS SIRIUS & UMBRAECO ESE arresters, copper bonded & GI earth rods, CARBOMAXX backfill compound, and Type 1+2 SPDs to achieve dependable protection.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Henel Engineers service wind turbines in Chitradurga and Gadag?',
        answer:
          'Yes. Henel Engineers serves wind farms across Chitradurga, Gadag, Davanagere, Koppal and Hubballi-Dharwad with COAMC/AOMC maintenance, gearbox overhaul, generator rewinding, blade repair, E-Lab PCB servicing, and crane MCR support.',
      },
      {
        question: 'Can you supply lightning arresters and earthing materials to Karnataka?',
        answer:
          'Yes. We supply and install TOPBAS ESE lightning arresters, Type 1+2 SPDs, copper bonded and GI earth rods, CARBOMAXX earthing compound, and FRP earth pit covers across Karnataka.',
      },
      { question: 'How do I request a quote in Chitradurga or Gadag?', answer: QUOTE('Chitradurga / Gadag, Karnataka') },
    ],
    nearby: ['bengaluru', 'coimbatore', 'satara-sangli'],
  },

  // ─────────────────────────────── Bengaluru (Karnataka) ───────────────────────────────
  {
    slug: 'bengaluru',
    name: 'Bengaluru',
    district: 'Bengaluru',
    state: 'Karnataka',
    metaTitle: 'Lightning Arrester, Earthing & Solar, Bengaluru',
    metaDescription:
      'Authorised TOPBAS ESE lightning arresters, chemical earthing, Type 1+2 SPDs & solar protection for IT parks, factories, apartments & homes in Bengaluru. +91 94432 82312.',
    keywords: [
      'lightning arrester Bengaluru',
      'ESE lightning arrester Bangalore',
      'TOPBAS SIRIUS Bangalore',
      'chemical earthing contractor Bengaluru',
      'surge protection device Bangalore',
      'solar earthing Bengaluru',
      'earth pit cover supplier Bangalore',
    ],
    h1: 'Lightning Arrester, Chemical Earthing & SPD Services in Bengaluru',
    intro:
      'Bengaluru’s high-rise apartments, IT campuses, Peenya & Bommasandra industrial estates, and rooftop solar installations face severe pre-monsoon and monsoon thunderstorm surges. Henel Engineers supplies and installs TOPBAS ESE lightning arresters, chemical earthing, and Type 1+2 SPDs across Bengaluru.',
    heroImage: '/assets/images/lightning-protection/hero-storm.jpg',
    heroAlt: 'Lightning protection system protecting a city building during a thunderstorm',
    highlights: [
      { value: '107 m', label: 'TOPBAS SIRIUS ESE radius' },
      { value: '1999', label: 'Engineering since 1999' },
      { value: 'Type 1+2', label: 'Three-phase panel SPDs' },
      { value: 'Pan-India', label: 'Direct supply & install' },
    ],
    localities: ['Bengaluru', 'Peenya', 'Electronic City', 'Whitefield', 'Bommasandra', 'Yelahanka', 'Hosur Road', 'Devanahalli', 'Jigani'],
    services: [
      'ese-lightning-arrester',
      'lightning-arrester',
      'earthing-system',
      'surge-protection-device',
      'solar-lightning-protection-earthing',
      'rooftop-solar-installation',
    ],
    sections: [
      {
        heading: 'Lightning & surge protection for Bengaluru industries and high-rises',
        paragraphs: [
          'CNC workshops, data-heavy offices, hospitals, and multi-storey residential towers cannot afford lightning-induced PLC, lift-drive, or server failures. We design and supply complete NF C 17-102 ESE lightning protection (TOPBAS SIRIUS up to 107 m and UMBRAECO up to 51 m), copper bonded chemical earthing, and Type 1+2 three-phase SPDs.',
        ],
        bullets: [
          'TOPBAS SIRIUS (107 m, ΔT 60 μs) & UMBRAECO (51 m) ESE arresters',
          'Copper bonded (17.2 mm) & Class B GI (48 mm) earth rods + CARBOMAXX compound',
          '6-inch polyplastic & 10-inch FRP earth pit chamber covers',
          'Type 1+2 three-phase SPDs for LT panels, lifts, CNCs & rooftop solar inverters',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you supply TOPBAS SIRIUS ESE lightning arresters in Bengaluru?',
        answer:
          'Yes. Henel Engineers is an authorised TOPBAS supplier and supplies SIRIUS and UMBRAECO ESE arresters, SPDs, earth rods, CARBOMAXX compound, and earth pit covers across Bengaluru and Karnataka.',
      },
      {
        question: 'Can you protect high-rise apartments and rooftop solar in Bengaluru?',
        answer:
          'Yes. We design ESE or conventional lightning protection, dedicated chemical earthing, and AC/DC surge protection for apartments, commercial buildings, and rooftop solar plants.',
      },
      { question: 'How do I request a quote in Bengaluru?', answer: QUOTE('Bengaluru') },
    ],
    nearby: ['chitradurga-gadag', 'chennai', 'coimbatore'],
  },

  // ─────────────────────────────── Kochi & Ernakulam (Kerala) ───────────────────────────────
  {
    slug: 'kochi-ernakulam',
    name: 'Kochi & Ernakulam',
    district: 'Ernakulam',
    state: 'Kerala',
    metaTitle: 'Lightning Arrester, Earthing & Solar, Kochi Kerala',
    metaDescription:
      'Lightning arresters, coastal copper chemical earthing, Type 1+2 SPDs, rooftop solar & rooftop windmill consultation in Kochi & Ernakulam, Kerala. +91 94432 82312.',
    keywords: [
      'lightning arrester Kochi',
      'lightning arrester Ernakulam',
      'lightning arrester for home Kerala',
      'chemical earthing Kochi',
      'surge protection device Kerala',
      'rooftop wind turbine Kerala',
      'solar earthing Kochi',
    ],
    h1: 'Lightning Arrester, Coastal Earthing & Solar Services in Kochi & Ernakulam',
    intro:
      'Kerala experiences some of India’s heaviest thunderstorm activity and high coastal humidity. Henel Engineers Pvt. Ltd. — based just south of the Kerala border in Kanyakumari District — supplies and installs corrosion-resistant TOPBAS ESE lightning arresters, copper chemical earthing, Type 1+2 SPDs, solar protection, and rooftop wind feasibility across Kochi and Ernakulam.',
    heroImage: '/assets/images/lightning-protection/work/install-new-3.jpg',
    heroAlt: 'Rooftop lightning arrester mast installed on a house with solar panels',
    highlights: [
      { value: '304L SS', label: 'Corrosion-resistant ESE' },
      { value: 'Copper', label: 'Coastal earth rods & FRP pits' },
      { value: 'Type 1+2', label: 'Appliance & inverter SPDs' },
      { value: 'Since 1999', label: 'Serving Kerala & South India' },
    ],
    localities: ['Kochi', 'Ernakulam', 'Kakkanad', 'Aluva', 'Kalamassery', 'Edappally', 'Tripunithura', 'Angamaly', 'Thrissur'],
    services: [
      'lightning-arrester',
      'ese-lightning-arrester',
      'earthing-system',
      'surge-protection-device',
      'solar-lightning-protection-earthing',
      'rooftop-windmill-installation',
    ],
    sections: [
      {
        heading: 'Built for Kerala’s monsoon lightning and coastal corrosion',
        paragraphs: [
          'Homes, resorts, churches, warehouses, and IT buildings across Kochi and Ernakulam suffer frequent TV, AC, inverter, and broadband burnouts during southwest and northeast monsoons. Coastal salt air also corrodes ordinary mild steel rods quickly — which is why we specify 304L stainless steel TOPBAS SIRIUS ESE arresters, copper bonded earth rods, CARBOMAXX chemical backfill, and 10-inch corrosion-resistant FRP earth pit covers.',
        ],
        bullets: [
          'External ESE & conventional copper lightning arresters for homes, villas, churches & commercial towers',
          'Coastal-grade copper bonded chemical earthing & FRP pit chambers',
          'Main-panel Type 1+2 SPDs to stop repeat TV, AC, lift & solar inverter burnouts',
          'Rooftop solar protection & coastal rooftop windmill consultation',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you install lightning arresters for homes and buildings in Kochi?',
        answer:
          'Yes. Henel Engineers supplies and installs TOPBAS ESE and conventional copper lightning arresters, chemical earthing, and Type 1+2 SPDs across Kochi, Ernakulam, Aluva, Kakkanad and surrounding Kerala districts.',
      },
      {
        question: 'Which earth rod lasts longest in coastal Kerala?',
        answer:
          'Copper bonded earth rods (17.2 mm) combined with CARBOMAXX backfill compound and corrosion-resistant FRP earth pit covers are widely preferred over bare GI in humid, coastal Kerala soil.',
      },
      { question: 'How do I get a quote in Kochi or Ernakulam?', answer: QUOTE('Kochi / Ernakulam, Kerala') },
    ],
    nearby: ['thiruvananthapuram', 'coimbatore', 'kanyakumari'],
  },

  // ─────────────────────────────── Kutch & Bhuj (Gujarat) ───────────────────────────────
  {
    slug: 'kutch-bhuj',
    name: 'Kutch & Bhuj',
    district: 'Kutch',
    state: 'Gujarat',
    metaTitle: 'Windmill O&M, Gearbox & Earthing, Kutch Gujarat',
    metaDescription:
      'Wind turbine O&M, gearbox overhaul, blade & generator repair, WTG spares, lightning protection & coastal chemical earthing in Kutch, Bhuj & Jamnagar, Gujarat. +91 94432 82312.',
    keywords: [
      'windmill maintenance Gujarat',
      'wind turbine maintenance Kutch',
      'windmill gearbox repair Gujarat',
      'wind turbine spare parts Gujarat',
      'lightning arrester Gujarat',
      'chemical earthing Kutch Bhuj',
      'solar earthing Gujarat',
    ],
    h1: 'Windmill Maintenance, Gearbox Overhaul & Lightning Protection in Kutch & Gujarat',
    intro:
      'Kutch, Bhuj, Jamnagar and Saurashtra host India’s largest concentration of utility wind and solar power projects. Henel Engineers Pvt. Ltd. brings 25+ years of multi-brand WTG O&M (225 kW–5 MW), gearbox & generator overhauling, blade repair, WTG spare parts, and coastal-grade lightning & earthing materials to Gujarat sites.',
    heroImage: '/assets/images/windmill/gearbox-repair.jpg',
    heroAlt: 'Wind turbine gearbox and drivetrain assembly being serviced',
    highlights: [
      { value: '500+', label: 'WTGs serviced across India' },
      { value: '225 kW–5 MW', label: 'Suzlon, Vestas, Gamesa & more' },
      { value: 'E-Lab', label: 'PCB & converter repair' },
      { value: 'TOPBAS', label: 'ESE arresters & earthing supply' },
    ],
    localities: ['Bhuj', 'Kutch', 'Gandhidham', 'Mundra', 'Jamnagar', 'Rajkot', 'Porbandar', 'Dwarka', 'Morbi'],
    services: [
      'wind-turbine-gearbox-repair',
      'windmill-maintenance-contract',
      'windmill-spare-parts',
      'wind-turbine-blade-repair',
      'ese-lightning-arrester',
      'earthing-system',
    ],
    sections: [
      {
        heading: 'Multi-brand WTG repairs, spares & E-Lab support for Gujarat wind farms',
        paragraphs: [
          'Harsh desert dust, coastal salinity, and high summer temperatures across Kutch and Saurashtra accelerate gearbox bearing wear, blade leading-edge erosion, and control-panel PCB failures. We support Suzlon, Vestas, NEG Micon, Gamesa / Siemens Gamesa, Enercon, ReGen, Nordex, and GE platforms with gearbox overhaul, generator rewinding, blade patching, spare parts supply, and E-Lab PCB refurbishment.',
        ],
      },
      {
        heading: 'Saline-soil earthing & lightning protection for Gujarat plants',
        paragraphs: [
          'For ports, chemical factories, ceramic units in Morbi, and large solar parks across Kutch, we supply 304L stainless-steel TOPBAS SIRIUS ESE arresters, copper bonded earth rods, CARBOMAXX chemical backfill, 10-inch FRP pit covers, and Type 1+2 SPDs.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you support wind turbines and spare parts in Kutch and Gujarat?',
        answer:
          'Yes. Henel Engineers provides multi-brand wind turbine gearbox overhaul, blade repair, generator rewinding, E-Lab PCB repair, and WTG spare parts supply across Kutch, Bhuj, Jamnagar, Rajkot and Gujarat.',
      },
      {
        question: 'Can you supply TOPBAS lightning arresters and earthing products to Gujarat?',
        answer:
          'Yes. We supply TOPBAS SIRIUS and UMBRAECO ESE arresters, Type 1+2 SPDs, copper bonded and GI earth rods, CARBOMAXX compound, and FRP earth pit covers across Gujarat.',
      },
      { question: 'How do I request a quote in Gujarat?', answer: QUOTE('Kutch / Gujarat') },
    ],
    nearby: ['satara-sangli', 'chitradurga-gadag', 'bengaluru'],
  },

  // ─────────────────────────────── Satara & Sangli (Maharashtra) ───────────────────────────────
  {
    slug: 'satara-sangli',
    name: 'Satara & Sangli',
    district: 'Satara',
    state: 'Maharashtra',
    metaTitle: 'Windmill O&M & Lightning Protection, Satara',
    metaDescription:
      'Wind turbine O&M, gearbox repair, blade patching, generator rewinding, WTG spares & lightning protection in Satara, Sangli, Kolhapur & Pune, Maharashtra. +91 94432 82312.',
    keywords: [
      'windmill maintenance Maharashtra',
      'wind turbine maintenance Satara',
      'windmill gearbox repair Maharashtra',
      'wind turbine blade repair Satara Sangli',
      'lightning arrester Maharashtra',
      'chemical earthing Pune Satara',
    ],
    h1: 'Windmill Maintenance, Gearbox Repair & Lightning Protection in Satara & Sangli',
    intro:
      'Satara (Chalkewadi, Vankusawade), Sangli, Kolhapur and Dhule are Maharashtra’s flagship wind corridors, alongside major industrial estates around Pune and Pimpri-Chinchwad. Henel Engineers provides multi-brand WTG repairs, spares, E-Lab electronics support, and TOPBAS lightning & earthing systems across Maharashtra.',
    heroImage: '/assets/images/windmill/nacelle-erection-1.jpg',
    heroAlt: 'Crane servicing a wind turbine tower and nacelle',
    highlights: [
      { value: '25+ yrs', label: 'Wind energy experience' },
      { value: '225 kW–5 MW', label: 'Multi-brand WTG support' },
      { value: 'Standby', label: 'E-Lab PCB & converter repair' },
      { value: 'Pan-India', label: 'WTG spares & TOPBAS supply' },
    ],
    localities: ['Satara', 'Sangli', 'Kolhapur', 'Chalkewadi', 'Karad', 'Pune', 'Pimpri-Chinchwad', 'Dhule', 'Nashik'],
    services: [
      'wind-turbine-gearbox-repair',
      'windmill-maintenance-contract',
      'windmill-generator-rewinding',
      'wind-turbine-blade-repair',
      'ese-lightning-arrester',
      'earthing-system',
    ],
    sections: [
      {
        heading: 'Dependable wind turbine O&M & component repairs in Western Ghats wind belts',
        paragraphs: [
          'Plateau wind sites in Satara and Sangli combine heavy monsoon gusts with high lightning incidence on turbine blades and control panels. Henel Engineers brings mechanical, electrical, blade lightning-damage restoration, E-Lab PCB repair, and multi-brand WTG spare parts under one roof.',
        ],
      },
      {
        heading: 'Lightning protection & chemical earthing for Western Maharashtra industry',
        paragraphs: [
          'We supply and install TOPBAS ESE lightning arresters, copper & GI chemical earthing pits (ideal for rocky Deccan basalt terrain using CARBOMAXX backfill), and Type 1+2 SPDs for factories, sugar mills, cold storages, and solar rooftops across Satara, Sangli, Kolhapur, and Pune.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you service wind turbines in Satara, Sangli and Maharashtra?',
        answer:
          'Yes. Henel Engineers supports wind farms across Satara, Sangli, Kolhapur and Dhule with multi-brand WTG O&M, gearbox overhaul, blade lightning-damage repair, generator rewinding, E-Lab PCB servicing, and spare parts.',
      },
      {
        question: 'Can you install chemical earthing in rocky Maharashtra soil?',
        answer:
          'Yes. On rocky Deccan sites, we use copper bonded or GI electrodes backfilled with CARBOMAXX conductive earthing compound and spaced multi-pit grids to achieve low, stable earth resistance.',
      },
      { question: 'How do I request a quote in Maharashtra?', answer: QUOTE('Satara / Maharashtra') },
    ],
    nearby: ['chitradurga-gadag', 'kutch-bhuj', 'bengaluru'],
  },
];

export function getLocationPage(slug: string) {
  return locationPages.find((p) => p.slug === slug);
}

export const locationHref = (slug: string) => `/service-areas/${slug}`;
