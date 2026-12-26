/**
 * Keyword-focused service pages (rendered by src/app/[slug]/page.tsx).
 *
 * Each page targets one cluster of related searches (e.g. "ESE lightning
 * arrester", "solar earthing", "wind turbine gearbox repair") so Google and
 * AI search engines have a dedicated, in-depth answer for that topic.
 *
 * IMPORTANT: Company-specific statements must only restate facts already
 * published on this site (services, products, specs, regions, experience).
 * General technical explanations must stay accurate and conservative.
 */

import type { FaqItem } from './structured-data';
import type { GuideTable } from './guides';

export type Division = 'lightning' | 'wind' | 'solar' | 'renewable';

export interface ContentSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: GuideTable;
}

export interface Highlight {
  value: string;
  label: string;
}

export interface LandingPage {
  slug: string;
  division: Division;
  /** Short name used in navigation, breadcrumbs and related-page cards. */
  navLabel: string;
  /** <title> (the site name is appended by the layout template). */
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  intro: string;
  /** Other names people search for (incl. Hindi / Tamil), shown as an "Also known as" line. */
  alsoKnownAs?: string[];
  heroImage: string;
  heroAlt: string;
  /** Optional product photo shown in the sidebar (white-background product shots). */
  productImage?: { src: string; alt: string };
  highlights: Highlight[];
  /** Services / products offered under this topic (also used for Service JSON-LD). */
  offers: string[];
  sections: ContentSection[];
  faqs: FaqItem[];
  related: string[];
  areaServed: string[];
  serviceType: string;
}

// Henel Engineers serves clients anywhere in India (based in Kanyakumari District, Tamil Nadu).
const LP_AREAS = ['India'];
const WIND_AREAS = ['India'];
const SOLAR_AREAS = ['India'];

/**
 * Free-licence Unsplash stock photos used until Henel's own solar project photos are
 * available. Self-hosted (public/assets/images/stock) so pages don't open a second
 * connection to images.unsplash.com before the hero image can load.
 */
const stock = (name: string) => `/assets/images/stock/${name}.webp`;
export const SOLAR_IMAGES = {
  field: stock('solar-field'),
  installer: stock('solar-installer'),
  technician: stock('solar-technician'),
  hardHat: stock('solar-hard-hat'),
  house: stock('solar-house'),
  industrialRoof: stock('solar-industrial-roof'),
  closeUp: stock('solar-close-up'),
  wiring: stock('solar-wiring'),
};

const QUOTE_ANSWER =
  'Call +91 94432 82312 or +91 94436 92711, chat on WhatsApp at +91 94432 82312, email henelkkla@gmail.com, or use the quote request form on the contact page.';

export const landingPages: LandingPage[] = [
  // ───────────────────────────── Lightning protection ─────────────────────────────
  {
    slug: 'lightning-arrester',
    division: 'lightning',
    navLabel: 'Lightning Arrester',
    metaTitle: 'Lightning Arrester Supply & Installation',
    metaDescription:
      'Lightning arrester supply and installation for homes, factories, temples and towers across India. ESE and copper arresters with earthing. Est. 1999.',
    keywords: [
      'lightning arrester for building',
      'lightning arrester for home',
      'lightning arrester for high rise building',
      'lightning arrester near me',
      'lightning arrester installation near me',
      'lightning arrester',
      'lightning arrester installation',
      'lightning arrester for home',
      'lightning arrester for building',
      'lightning arrester for house',
      'lightning conductor',
      'lightning rod installation',
      'copper lightning arrester',
      'lightning arrester dealers in India',
      'lightning arrester supplier India',
      'lightning arrester Kanyakumari',
      'lightning arrester Nagercoil',
      'lightning arrester company',
      'lightning protection for temple',
      'lightning arrester near me',
    ],
    eyebrow: 'Lightning Protection',
    h1: 'Lightning Arrester Supply & Installation in India',
    intro:
      'Henel Engineers Pvt. Ltd. supplies and installs lightning arresters for homes, factories, warehouses, commercial buildings, temples, churches, communication towers and infrastructure across India — both ESE (Early Streamer Emission) and copper conventional lightning arresters, complete with down conductors, earthing and surge protection.',
    alsoKnownAs: ['lightning conductor','lightning rod','air terminal','तड़ित चालक (tadit chalak)','மின்னல் தாங்கி (minnal thaangi)'],
    heroImage: '/assets/images/lightning-protection/work/install-new-4.jpg',
    heroAlt: 'Technician installing a lightning arrester mast on a building rooftop',
    productImage: {
      src: '/assets/images/copper-spike-lightning-arrester.webp',
      alt: 'Copper bonded conventional lightning arrester with mounting base',
    },
    highlights: [
      { value: 'Up to 107 m', label: 'ESE protection radius (TOPBAS SIRIUS, Level IV)' },
      { value: '100 kA', label: 'Copper conventional arrester rating' },
      { value: 'Since 1999', label: 'Engineering experience' },
      { value: 'TOPBAS', label: 'Authorised supplier' },
    ],
    offers: [
      'ESE lightning arrester supply & installation',
      'Copper bonded conventional lightning arrester',
      'Lightning protection system (LPS) design',
      'Down conductors, clamps & test joints',
      'Earthing system & earth pits',
      'Surge protection devices (SPD)',
    ],
    sections: [
      {
        heading: 'What is a lightning arrester?',
        paragraphs: [
          'A lightning arrester — also called a lightning conductor, lightning rod or air terminal — is the top part of an external lightning protection system. It intercepts a lightning strike and carries the current safely through down conductors into the earthing system, so the strike does not pass through the building structure, its wiring or the people inside.',
          'A lightning arrester only works as part of a complete system: the air terminal, the down conductors, a low-resistance earthing system and surge protection devices for the electrical installation. Henel Engineers supplies and installs every part of that system.',
        ],
      },
      {
        heading: 'Types of lightning arrester we supply',
        paragraphs: [
          'We supply and install two families of lightning arrester. The right choice depends on the size of the structure, the area to be protected and the protection level required by the risk assessment.',
        ],
        bullets: [
          'TOPBAS SIRIUS ESE lightning arrester — non-electronic, ΔT 60 μs, protection radius up to 107 m (5 m mast, Level IV), 304L stainless steel, tested at 200 kA (10/350 μs).',
          'UMBRAECO ESE lightning arrester — non-electronic, ΔT 10 µs, protection radius up to 51 m (Level IV), CE certified, no battery or external power required.',
          'Copper bonded conventional lightning arrester — copper, 100 kA rating, 5-metre protection radius, made in India.',
        ],
      },
      {
        heading: 'ESE or conventional — which lightning arrester do you need?',
        paragraphs: [
          'A conventional (Franklin rod) lightning arrester protects a small area around its tip, so larger roofs need several rods and more conductors. An ESE lightning arrester launches an upward streamer earlier and protects a much larger radius from a single mast — up to 107 m for the TOPBAS SIRIUS at Level IV — which makes it practical for factories, campuses, warehouses and tall buildings.',
          'For small structures or a single point, a conventional arrester can be enough. We recommend the type and number of arresters after a site-specific risk assessment and zone-of-protection calculation.',
        ],
      },
      {
        heading: 'How we install a lightning arrester',
        paragraphs: [
          'Every project follows the same end-to-end process, from initial site assessment through supply, installation and ongoing maintenance.',
        ],
        bullets: [
          'Site assessment and lightning risk assessment',
          'System design to the applicable standards, including zone-of-protection calculations',
          'Supply of the arrester, mast, conductors, clamps, test joints and accessories',
          'Installation of the air terminal and down conductors',
          'Earthing system with earth electrodes and earth pits',
          'Surge protection devices at electrical panels',
        ],
      },
      {
        heading: 'Lightning arresters for buildings, homes and high-rise structures',
        paragraphs: [
          'The right lightning arrester for a building depends on its height, roof area, location and what is inside it. A lightning arrester for home use is often a simpler job, and a conventional arrester with a 5-metre protection radius can be enough for a small house or a single point on a roof.',
          'Larger roofs and taller structures usually need more coverage. A lightning arrester for a high-rise building, factory or school is often an ESE type, because one mast can protect a much larger radius than a conventional rod. Whatever the building, we recommend the type and number of arresters after a site-specific risk assessment.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How does a lightning arrester work?',
        answer:
          'A lightning arrester is positioned at the highest point of a structure to intercept a lightning strike. The current is carried through down conductors into the earthing system, where it dissipates safely into the ground instead of passing through the building, its wiring or occupants.',
      },
      {
        question: 'Does my house need a lightning arrester?',
        answer:
          'Buildings that are tall, isolated, on high ground, or that contain sensitive electronics or many people benefit most from lightning protection. A lightning risk assessment decides whether protection is required and which level is needed. Henel Engineers installs lightning arresters on residential buildings as well as industrial and commercial sites across India.',
      },
      {
        question: 'What is the difference between a lightning arrester and a surge protection device?',
        answer:
          'A lightning arrester (air terminal) protects the structure from a direct strike, while a surge protection device (SPD) protects the electrical installation and equipment inside from overvoltages that travel along power and data lines. A complete lightning protection system uses both.',
      },
      {
        question: 'How many lightning arresters does a building need?',
        answer:
          'It depends on the area to be protected and the protection radius of the arrester. A conventional copper arrester covers about a 5-metre radius, so large roofs need several. A single ESE lightning arrester such as the TOPBAS SIRIUS can cover a radius of up to 107 m (5 m mast, Level IV). Henel Engineers calculates the exact layout during design.',
      },
      {
        question: 'Can a lightning arrester be installed on a temple or church?',
        answer:
          'Yes. Henel Engineers’ field installations include lightning arresters on a temple building and on a church steeple, as well as on residential rooftops and buildings under construction.',
      },
      {
        question: 'Which lightning arrester is best for a home?',
        answer:
          'For a small house, a conventional lightning arrester can be enough, while a larger home may suit an ESE arrester. A lightning risk assessment shows which type and how many you need.',
      },
      {
        question: 'Which lightning arrester is used for high-rise buildings?',
        answer:
          'High-rise buildings often use an ESE lightning arrester, because it protects a larger radius from a single mast. The final choice depends on a site-specific risk assessment and zone-of-protection calculation.',
      },
      { question: 'How do I get a lightning arrester quote?', answer: QUOTE_ANSWER },
    ],
    related: ['ese-lightning-arrester', 'earthing-system', 'surge-protection-device', 'solar-lightning-protection-earthing'],
    areaServed: LP_AREAS,
    serviceType: 'Lightning Arrester Installation',
  },
  {
    slug: 'ese-lightning-arrester',
    division: 'lightning',
    navLabel: 'ESE Lightning Arrester',
    metaTitle: 'ESE Lightning Arrester — TOPBAS SIRIUS',
    metaDescription:
      'Authorised TOPBAS supplier of ESE lightning arresters: SIRIUS (up to 107 m radius) and UMBRAECO (up to 51 m). NF C 17-102. Supplied across India.',
    keywords: [
      'ESE lightning arrester',
      'early streamer emission lightning arrester',
      'ESE lightning arrester supplier India',
      'ESE lightning arrester dealer Tamil Nadu',
      'ESE lightning arrester installation',
      'TOPBAS ESE lightning arrester',
      'TOPBAS SIRIUS',
      'UMBRAECO ESE lightning arrester',
      'NF C 17-102 lightning arrester',
      'ESE lightning arrester protection radius',
      'ESE air terminal',
      'non-electronic ESE lightning arrester',
      'ESE lightning conductor',
      'ESE lightning arrester for industry',
    ],
    eyebrow: 'Authorised TOPBAS Supplier',
    h1: 'ESE Lightning Arrester Supplier & Installer',
    intro:
      'Henel Engineers Pvt. Ltd. is an authorised supplier of TOPBAS ESE (Early Streamer Emission) lightning arresters, imported from Turkey. We supply, design and install ESE lightning protection for industrial, commercial and infrastructure projects across India.',
    alsoKnownAs: ['early streamer emission air terminal','ESE lightning conductor','ESE lightning rod'],
    heroImage: '/assets/images/lightning-protection/work/install-1.jpg',
    heroAlt: 'Lightning arrester installed on a rooftop mast above a temple building',
    productImage: {
      src: '/assets/images/sirius-ese-lightning-arrester.webp',
      alt: 'TOPBAS SIRIUS ESE lightning arrester, stainless steel early streamer emission air terminal',
    },
    highlights: [
      { value: '107 m', label: 'Max. protection radius — SIRIUS (5 m mast, Level IV)' },
      { value: '60 μs', label: 'Advance time ΔT — SIRIUS' },
      { value: '200 kA', label: 'Tested impulse current (10/350 μs)' },
      { value: 'No battery', label: 'Non-electronic design' },
    ],
    offers: [
      'TOPBAS SIRIUS ESE lightning arrester',
      'UMBRAECO ESE lightning arrester',
      'ESE lightning protection design & risk assessment',
      'Mast, down conductor & test joint installation',
      'Earthing system for ESE installations',
      'Surge protection devices (SPD)',
    ],
    sections: [
      {
        heading: 'How an ESE lightning arrester works',
        paragraphs: [
          'An Early Streamer Emission (ESE) lightning arrester is an air terminal designed to launch its upward streamer earlier than a simple rod under the same storm conditions. That time advance — called ΔT and measured in microseconds — lets it intercept lightning over a much larger area, so one ESE mast can protect a zone that would otherwise need many conventional rods.',
          'The TOPBAS SIRIUS and UMBRAECO arresters supplied by Henel Engineers are non-electronic: they need no battery or external power source, which keeps maintenance simple.',
        ],
      },
      {
        heading: 'Protection radius and protection levels',
        paragraphs: [
          'Standards such as NF C 17-102 define four protection levels, from Level I (most stringent, smallest radius) to Level IV (least stringent, largest radius). The protection radius of an ESE arrester depends on the protection level, the height of the arrester above the structure and its ΔT.',
          'The level is chosen from a lightning risk assessment of the structure, which is why we design every ESE installation for the specific site rather than quoting a radius in isolation.',
        ],
      },
      {
        heading: 'ESE lightning arresters we supply',
        paragraphs: [],
        bullets: [
          'TOPBAS SIRIUS — non-electronic ESE · ΔT 60 μs · 304L stainless steel · protection radius up to 107 m (5 m mast, Level IV) · 200 kA tested (10/350 μs) · NF C 17-102, UNE 21186, TS EN 62561.',
          'UMBRAECO — non-electronic ESE · ΔT 10 µs · protection radius up to 51 m (Level IV) · designed and tested to NF C 17-102 (2011) · CE certified · no battery or external power.',
        ],
        table: {
          caption: 'Lightning arrester models supplied by Henel Engineers',
          headers: ['Model', 'Type', 'Advance Time (ΔT)', 'Max Radius (Level IV)', 'Best Suited For'],
          rows: [
            ['TOPBAS SIRIUS', 'Non-electronic ESE', '60 μs', 'Up to 107 m (5 m mast)', 'Factories, warehouses, campuses & hospitals'],
            ['UMBRAECO', 'Non-electronic ESE', '10 µs', 'Up to 51 m', 'Medium commercial buildings & solar rooftops'],
            ['Copper Bonded Spike', 'Conventional rod', 'N/A', '5 m', 'Compact roofs & small structures'],
          ],
        },
      },
      {
        heading: 'Where ESE lightning arresters are used',
        paragraphs: [
          'ESE lightning protection suits structures where a large area must be covered from a single point: factories, warehouses, commercial buildings, communication towers, campuses and infrastructure facilities. Our field installations also include temples, church steeples, buildings under construction and residential rooftops with solar panels.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is an ESE lightning arrester?',
        answer:
          'An Early Streamer Emission (ESE) lightning arrester is a non-electronic air terminal designed to trigger an earlier upward streamer than a conventional lightning rod, giving it a wider zone of protection. Henel Engineers supplies and installs ESE lightning arresters, including the TOPBAS SIRIUS and UMBRAECO models.',
      },
      {
        question: 'What is the protection radius of an ESE lightning arrester?',
        answer:
          'It depends on the model, mast height and protection level. The TOPBAS SIRIUS offers up to 107 m (5 m mast, Level IV) and the UMBRAECO up to 51 m (Level IV). Higher protection levels (Level I–III) give smaller radii.',
      },
      {
        question: 'Which standard do ESE lightning arresters follow?',
        answer:
          'The TOPBAS SIRIUS is designed to NF C 17-102, UNE 21186 and TS EN 62561. The UMBRAECO is designed and tested to NF C 17-102 (2011) and is CE certified.',
      },
      {
        question: 'Does an ESE lightning arrester need earthing?',
        answer:
          'Yes. An ESE lightning arrester must be connected by down conductors to a low-resistance earthing system so the lightning current can dissipate safely. Henel Engineers designs and installs the earthing along with the arrester.',
      },
      {
        question: 'Is Henel Engineers an authorised TOPBAS supplier?',
        answer:
          'Yes. Henel Engineers is an authorised supplier of TOPBAS lightning protection products, which are imported from Turkey, including ESE lightning arresters, surge protection devices and earthing accessories.',
      },
      { question: 'How do I get an ESE lightning arrester quote?', answer: QUOTE_ANSWER },
    ],
    related: ['lightning-arrester', 'earthing-system', 'surge-protection-device', 'solar-lightning-protection-earthing'],
    areaServed: LP_AREAS,
    serviceType: 'ESE Lightning Arrester Supply and Installation',
  },
  {
    slug: 'earthing-system',
    division: 'lightning',
    navLabel: 'Earthing System',
    metaTitle: 'Earthing Contractor & Chemical Earthing',
    metaDescription:
      'Earthing design and installation across India: chemical earthing, copper bonded and GI earth rods, CARBOMAXX compound and earth pit covers. Est. 1999.',
    keywords: [
      'earthing contractor Tamil Nadu',
      'earthing system installation',
      'chemical earthing',
      'earthing for home',
      'industrial earthing',
      'copper bonded earth rod',
      'copper earthing electrode',
      'GI earth rod',
      'GI pipe earthing',
      'earthing compound',
      'CARBOMAXX earthing compound',
      'earth pit',
      'earth pit cover',
      'FRP earth pit cover',
      'earthing materials supplier',
      'grounding system',
    ],
    eyebrow: 'Earthing Solutions',
    h1: 'Earthing System Installation & Earthing Materials',
    intro:
      'Henel Engineers Pvt. Ltd. designs and installs earthing systems — including chemical earth electrodes and earth pits — that safely dissipate fault and lightning currents, and supplies earthing materials: copper bonded and GI earth rods, earthing compound and earth pit covers.',
    alsoKnownAs: ['grounding system','earth pit','अर्थिंग (earthing)','எர்த்திங் (earthing)'],
    heroImage: '/assets/images/lightning-protection/work/install-5.jpg',
    heroAlt: 'Lightning arrester mast installed on a building under construction',
    productImage: {
      src: '/assets/images/copper-earth-rod.webp',
      alt: 'Copper bonded earth rod for earthing and grounding installations',
    },
    highlights: [
      { value: '17.2 mm', label: 'Copper bonded earth rod diameter' },
      { value: '48 mm', label: 'Class B GI pipe earth rod' },
      { value: '10 / 25 kg', label: 'CARBOMAXX compound bags' },
      { value: '1–3 m', label: 'Earth rod lengths' },
    ],
    offers: [
      'Earthing system design & installation',
      'Chemical earth electrodes & earth pits',
      'Copper bonded earth rods',
      'GI earth rods',
      'CARBOMAXX earthing compound',
      'Polyplastic & FRP earth pit covers',
    ],
    sections: [
      {
        heading: 'Why a good earthing system matters',
        paragraphs: [
          'Earthing (grounding) gives fault currents and lightning currents a low-resistance path into the ground. It protects people from electric shock, helps protective devices operate correctly, and is the foundation of every lightning protection system — even the best lightning arrester cannot protect a structure without good earthing.',
        ],
      },
      {
        heading: 'Chemical earthing and earth pits',
        paragraphs: [
          'In chemical earthing, the earth electrode is surrounded by a conductive backfill compound that helps achieve and maintain a low earth resistance, even in difficult soil. Each electrode sits in an earth pit with a cover, so the connection can be inspected and tested over the life of the installation.',
        ],
      },
      {
        heading: 'Earthing materials we supply',
        paragraphs: [],
        bullets: [
          'Copper bonded earth rod — 17.2 mm diameter, 1 m, 2 m and 3 m lengths, minimum order 1 piece.',
          'GI earth rod — Class B GI pipe, 48 mm diameter, 3 mm wall thickness, 1 m, 2 m and 3 m lengths.',
          'CARBOMAXX earthing compound (TOPBAS) — powder backfill in 10 kg and 25 kg bags, made in India.',
          'Earth pit cover — 6-inch black polyplastic (top 155 mm, bottom 210 mm, height 240 mm).',
          'FRP earth pit cover — 10-inch, corrosion resistant (top 254 mm, bottom 210 mm, height 240 mm).',
        ],
      },
      {
        heading: 'Copper bonded vs GI earth rods',
        paragraphs: [
          'A copper bonded earth rod has a copper layer bonded to a steel core, combining good conductivity with corrosion resistance for a long service life. A GI (galvanised iron) pipe earth rod is a widely used, economical electrode. The right choice depends on soil conditions, the earth resistance required and the project budget — we recommend the electrode during design.',
        ],
        table: {
          caption: 'Earthing electrodes supplied by Henel Engineers',
          headers: ['Electrode', 'Size Options', 'Key Strength', 'Typical Use'],
          rows: [
            ['Copper Bonded Earth Rod', '17.2 mm dia · 1 m / 2 m / 3 m', 'High conductivity & corrosion resistance', 'Coastal sites, industrial LPS & long-life pits'],
            ['GI Earth Rod (Class B Pipe)', '48 mm dia · 3 mm wall · 1–3 m', 'Economical & widely used', 'General residential, commercial & industrial earthing'],
            ['CARBOMAXX Compound (Backfill)', '10 kg & 25 kg bags', 'Maintains low resistance in dry/rocky soil', 'Chemical earthing around copper or GI rods'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'What is chemical earthing?',
        answer:
          'Chemical earthing is an earthing method where the earth electrode is surrounded by a conductive backfill compound — such as CARBOMAXX earthing compound — to help achieve and maintain a low, stable earth resistance. Henel Engineers designs and installs chemical earth electrodes and earth pits.',
      },
      {
        question: 'Which is better: copper bonded or GI earth rod?',
        answer:
          'Copper bonded earth rods offer good conductivity and corrosion resistance for a long service life, while GI earth rods are an economical, widely used option. The best choice depends on soil conditions, required earth resistance and budget.',
      },
      {
        question: 'Why is an earth pit cover needed?',
        answer:
          'An earth pit cover protects the top of the earth electrode and its connections, and gives easy access for periodic inspection and earth resistance testing. Henel Engineers supplies 6-inch polyplastic and 10-inch corrosion-resistant FRP earth pit covers.',
      },
      {
        question: 'Can I buy earthing materials without installation?',
        answer:
          'Henel Engineers supplies earthing materials including copper bonded earth rods (minimum order 1 piece), GI earth rods, CARBOMAXX earthing compound and earth pit covers. Contact us with your quantities for a quote.',
      },
      { question: 'How do I get an earthing quote?', answer: QUOTE_ANSWER },
    ],
    related: ['lightning-arrester', 'ese-lightning-arrester', 'surge-protection-device', 'solar-lightning-protection-earthing'],
    areaServed: LP_AREAS,
    serviceType: 'Earthing System Installation',
  },
  {
    slug: 'surge-protection-device',
    division: 'lightning',
    navLabel: 'Surge Protection Device (SPD)',
    metaTitle: 'Surge Protection Device (SPD), Type 1 + 2',
    metaDescription:
      'Type 1 + 2 three-phase surge protection devices for panels and sensitive equipment. TOPBAS TB7K320T12L: Iimp 7 kA, In 30 kA. Supplied across India.',
    keywords: [
      'SPD supplier India',
      'surge protection device supplier',
      'surge protection device',
      'SPD',
      'Type 1 + 2 SPD',
      'Type 1 SPD',
      'Type 2 SPD',
      'three phase SPD',
      'Class B + C surge protection',
      'surge arrester for electrical panel',
      'lightning surge protection',
      'TOPBAS SPD',
      'surge protector for industry',
      'SPD supplier Tamil Nadu',
    ],
    eyebrow: 'Surge Protection',
    h1: 'Surge Protection Devices (SPD) — Supply & Installation',
    intro:
      'Henel Engineers Pvt. Ltd. supplies and installs surge protection devices (SPDs) for electrical panels, data systems and sensitive equipment, preventing damage from transient overvoltages caused by lightning and switching.',
    alsoKnownAs: ['surge arrester','surge protector','surge suppressor','lightning surge protection'],
    heroImage: '/assets/images/lightning-protection/hero-storm.jpg',
    heroAlt: 'Lightning storm over a city with a lightning arrester installed on a rooftop',
    productImage: {
      src: '/assets/images/type-1-2-spd.webp',
      alt: 'Type 1 + 2 three-phase surge protection device for electrical panels',
    },
    highlights: [
      { value: 'Type 1 + 2', label: 'Class B + C combined protection' },
      { value: '7 kA', label: 'Impulse current (Iimp)' },
      { value: '30 kA', label: 'Nominal discharge current (In)' },
      { value: '1.6 kV', label: 'Voltage protection level (Up)' },
    ],
    offers: [
      'Type 1 + 2 three-phase SPD supply',
      'SPD installation at main incoming panels',
      'Surge protection for data systems',
      'Surge protection as part of complete LPS',
    ],
    sections: [
      {
        heading: 'What a surge protection device does',
        paragraphs: [
          'A surge protection device limits transient overvoltages and diverts the excess current safely to earth before it reaches connected equipment. Surges can come from a nearby or direct lightning strike, or from switching operations on the power network, and can damage drives, controllers, computers and communication equipment in an instant.',
        ],
      },
      {
        heading: 'Type 1, Type 2 and Type 1 + 2 SPDs',
        paragraphs: [
          'Type 1 SPDs are designed for partial lightning currents and are typically installed where the supply enters a building that has external lightning protection. Type 2 SPDs protect against induced surges and are installed at distribution boards. A combined Type 1 + 2 (Class B + C) device provides both in a single unit at the main incoming panel.',
        ],
      },
      {
        heading: 'TOPBAS TB7K320T12L specifications',
        paragraphs: [],
        bullets: [
          'Protection type: Type 1 + 2 (Class B + C)',
          'Phase: three phase · Poles: 3 pole + N',
          'Rated voltage (Uc): 320 VAC',
          'Voltage protection level (Up): 1.6 kV',
          'Impulse current (Iimp): 7 kA · Nominal discharge current (In): 30 kA',
          'IP rating: IP20',
        ],
      },
      {
        heading: 'Why SPDs belong in every lightning protection system',
        paragraphs: [
          'A lightning arrester protects the structure from a direct strike, but surges can still travel through power and data cables into the building. That is why a complete lightning protection system from Henel Engineers includes surge protection for the electrical installation.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is a surge protection device (SPD)?',
        answer:
          'A surge protection device (SPD) protects electrical panels, data systems and sensitive equipment from transient overvoltages caused by lightning or switching. It limits the surge voltage and diverts the excess current safely to earth.',
      },
      {
        question: 'What is the difference between Type 1 and Type 2 SPD?',
        answer:
          'A Type 1 SPD handles partial lightning currents and is installed at the service entrance of buildings with external lightning protection. A Type 2 SPD protects against induced surges at distribution boards. A Type 1 + 2 SPD combines both functions in one device.',
      },
      {
        question: 'Where should an SPD be installed?',
        answer:
          'A Type 1 + 2 SPD is typically installed at the main incoming electrical panel, with further protection closer to sensitive equipment where needed. The exact arrangement is decided during the lightning protection design.',
      },
      {
        question: 'Do I need an SPD if my building has a lightning arrester?',
        answer:
          'Yes. A lightning arrester protects the structure from a direct strike, but surges can still enter through power and data lines and damage equipment inside. SPDs protect the internal installation.',
      },
      { question: 'How do I get an SPD quote?', answer: QUOTE_ANSWER },
    ],
    related: ['lightning-arrester', 'ese-lightning-arrester', 'earthing-system', 'solar-lightning-protection-earthing'],
    areaServed: LP_AREAS,
    serviceType: 'Surge Protection Device Supply and Installation',
  },
  {
    slug: 'solar-lightning-protection-earthing',
    division: 'solar',
    navLabel: 'Solar Lightning Protection & Earthing',
    metaTitle: 'Solar Earthing & Lightning Arresters',
    metaDescription:
      'Lightning arresters, earthing and surge protection for rooftop solar panels and solar power plants in India. Arresters, earth rods and SPDs.',
    keywords: [
      'solar earthing',
      'solar panel earthing',
      'solar plant earthing',
      'solar rooftop earthing',
      'lightning arrester for solar panel',
      'lightning arrester for solar plant',
      'solar lightning protection',
      'solar rooftop lightning protection',
      'solar surge protection',
      'solar structure earthing',
      'earthing for solar inverter',
      'solar earthing Tamil Nadu',
    ],
    eyebrow: 'Renewable Energy Protection',
    h1: 'Lightning Protection & Earthing for Solar Panels',
    intro:
      'Rooftop solar panels sit in the most exposed part of a building and are wired to inverters and sensitive electronics. Henel Engineers Pvt. Ltd. supplies and installs the lightning arresters, earthing and surge protection that keep solar installations — and the buildings beneath them — protected.',
    heroImage: '/assets/images/lightning-protection/work/install-new-3.jpg',
    heroAlt: 'Lightning arrester mast installed on a residential building rooftop with solar panels',
    highlights: [
      { value: 'Up to 107 m', label: 'ESE protection radius from one mast' },
      { value: 'Type 1 + 2', label: 'Surge protection available' },
      { value: 'Copper & GI', label: 'Earth rods in 1–3 m lengths' },
      { value: 'Since 1999', label: 'Lightning protection experience' },
    ],
    offers: [
      'Lightning arresters for solar rooftops',
      'Earthing for solar structures & equipment',
      'Earth rods, earthing compound & earth pits',
      'Surge protection devices',
      'Lightning protection design & risk assessment',
    ],
    sections: [
      {
        heading: 'Why solar installations need lightning protection',
        paragraphs: [
          'Solar arrays are mounted on rooftops and open ground, often the highest and most exposed point of a site. A direct strike can damage panels and structures, while surges induced by nearby lightning can travel along cables and destroy inverters and monitoring electronics.',
          'Protection works in three layers: air terminals that intercept strikes, an earthing system that dissipates the current, and surge protection devices that protect the electrical equipment.',
        ],
      },
      {
        heading: 'Lightning arresters for solar rooftops',
        paragraphs: [
          'Air terminals are positioned so that the solar array lies inside the zone of protection. Because an ESE lightning arrester covers a large radius from a single mast, it can protect a whole rooftop array without a forest of rods across the roof. Henel Engineers has installed lightning arrester masts on residential rooftops with solar panels.',
        ],
      },
      {
        heading: 'Solar earthing',
        paragraphs: [
          'Module mounting structures, equipment and the lightning protection system all need reliable earthing. We supply and install earth electrodes, earth pits and earthing materials — copper bonded and GI earth rods, CARBOMAXX earthing compound and polyplastic or FRP earth pit covers.',
        ],
      },
      {
        heading: 'Surge protection for solar systems',
        paragraphs: [
          'Surge protection devices protect the electrical installation from transient overvoltages. Every SPD must be selected for where it is installed — the AC side of an inverter and the DC side of a solar array have different requirements — so SPD selection is part of the design.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do solar panels need a lightning arrester?',
        answer:
          'Solar panels are usually the most exposed part of a building, so lightning protection is strongly recommended where a risk assessment shows a strike risk. An air terminal places the array inside a zone of protection, with earthing and surge protection completing the system.',
      },
      {
        question: 'Will a lightning arrester shade my solar panels?',
        answer:
          'A lightning arrester mast is slim and is positioned during design to protect the array while keeping shading to a minimum. Because one ESE arrester covers a large radius, fewer masts are needed than with conventional rods.',
      },
      {
        question: 'What is solar earthing?',
        answer:
          'Solar earthing connects the solar mounting structures and electrical equipment to a low-resistance earth electrode, protecting people and equipment from fault and lightning currents. Henel Engineers supplies and installs earth rods, earthing compound and earth pits.',
      },
      {
        question: 'Has Henel Engineers installed lightning protection on solar rooftops?',
        answer:
          'Yes. Henel Engineers’ field installations include a lightning arrester mast on a residential building rooftop with solar panels.',
      },
      { question: 'How do I get a quote for solar lightning protection?', answer: QUOTE_ANSWER },
    ],
    related: ['rooftop-solar-installation', 'solar-panel-maintenance', 'ese-lightning-arrester', 'earthing-system'],
    areaServed: LP_AREAS,
    serviceType: 'Solar Lightning Protection and Earthing',
  },
  {
    slug: 'renewable-energy-services',
    division: 'renewable',
    navLabel: 'Renewable Energy Services',
    metaTitle: 'Renewable Energy Services: Wind & Solar',
    metaDescription:
      'Wind turbine O&M across India, plus lightning protection and earthing for solar plants. 25+ years, 30+ active CMCs. Henel Engineers, Tamil Nadu.',
    keywords: [
      'renewable energy services Tamil Nadu',
      'renewable energy company Tamil Nadu',
      'renewable energy company Kanyakumari',
      'wind energy services',
      'wind energy company Tamil Nadu',
      'wind power maintenance',
      'green energy engineering services',
      'wind and solar services',
      'renewable energy maintenance',
      'wind farm services Tamil Nadu',
    ],
    eyebrow: 'Renewable Energy',
    h1: 'Renewable Energy Engineering Services',
    intro:
      'From its base in Kanyakumari District — home to some of India’s most active wind energy infrastructure — Henel Engineers Pvt. Ltd. keeps renewable energy assets productive and protected: wind turbine operation & maintenance across India, and solar panel installation, maintenance, lightning protection and earthing.',
    heroImage: '/assets/images/windmill/hero-green-hills.jpg',
    heroAlt: 'Wind turbines on green rolling hills under a blue sky',
    highlights: [
      { value: '25+', label: 'Years in wind energy' },
      { value: '30+', label: 'Active wind CMC contracts' },
      { value: '7+', label: 'WTG makes supported' },
      { value: '24x7', label: 'Breakdown support' },
    ],
    offers: [
      'Wind turbine operation & maintenance',
      'Comprehensive Maintenance Contracts (CMC)',
      'Gearbox, blade, generator & hydraulic repairs',
      'Windmill erection & spare parts',
      'Rooftop & commercial solar installation',
      'Solar panel maintenance & service',
      'Solar lightning protection & earthing',
    ],
    sections: [
      {
        heading: 'Wind energy: operation & maintenance',
        paragraphs: [
          'Henel Engineers is an experienced wind energy service provider specialising in Wind Turbine Generator (WTG) operation, maintenance, breakdown services and technical support. With more than 25 years in the industry, we manage 30+ active Comprehensive Maintenance Contracts and support 7+ WTG makes across India.',
        ],
        bullets: [
          'Gearbox repair & overhaul',
          'Blade patching, lightning damage repair & restoration',
          'Generator & transformer rewinding and bearing replacement',
          'Hydraulic unit and PCB servicing',
          'Windmill erection, installation & commissioning support',
          'Spare parts supply, site security and 24x7 breakdown support',
        ],
      },
      {
        heading: 'Solar: installation, maintenance & protection',
        paragraphs: [
          'Henel Engineers installs and services rooftop and commercial solar panel systems across India. Our lightning protection division protects solar installations with ESE and conventional lightning arresters, earthing systems and surge protection devices — the same engineering we have delivered for industrial and commercial buildings across India since 1999.',
        ],
      },
      {
        heading: 'One partner for protection and performance',
        paragraphs: [
          'Lightning is one of the biggest risks to renewable assets — from damaged turbine blades to failed inverters. Combining wind O&M experience with a dedicated lightning protection division lets Henel Engineers address both the performance and the protection of your renewable energy investment.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What renewable energy services does Henel Engineers provide?',
        answer:
          'Henel Engineers provides wind turbine (WTG) operation & maintenance, repairs, erection, spare parts and 24x7 breakdown support across India, and lightning protection, earthing and surge protection for solar installations in India.',
      },
      {
        question: 'Where is Henel Engineers based?',
        answer:
          'Henel Engineers is based in Aralvaimozhi, Kanyakumari District, Tamil Nadu, with a branch office in Marthandam. Kanyakumari District is home to some of India’s most active wind energy infrastructure.',
      },
      {
        question: 'How experienced is Henel Engineers in wind energy?',
        answer:
          'Henel Engineers has more than 25 years of experience in the wind energy sector, manages 30+ active Comprehensive Maintenance Contracts (CMC) and supports 7+ WTG makes.',
      },
      { question: 'How do I contact Henel Engineers?', answer: QUOTE_ANSWER },
    ],
    related: ['rooftop-solar-installation', 'windmill-maintenance-contract', 'commercial-solar-power-plant', 'solar-panel-maintenance'],
    areaServed: WIND_AREAS,
    serviceType: 'Renewable Energy Engineering Services',
  },

  // ───────────────────────────── Wind energy ─────────────────────────────
  {
    slug: 'windmill-maintenance-contract',
    division: 'wind',
    navLabel: 'Windmill COAMC / CMC',
    metaTitle: 'Wind Turbine O&M: COAMC, AOMC & CMC (225 kW–5 MW)',
    metaDescription:
      '500+ WTGs serviced across India (225 kW to 5 MW): Comprehensive (COAMC/CMC) & Annual (AOMC/AMC) windmill O&M for Vestas, NEG Micon, Suzlon, Gamesa, Enercon & ReGen with 24x7 breakdown & crane team.',
    keywords: [
      'wind turbine maintenance services',
      'wind turbine maintenance company',
      'windmill service companies',
      'WTG repair and services',
      'windmill maintenance contract',
      'COAMC wind turbine',
      'AOMC wind turbine',
      'windmill AMC',
      'windmill CMC',
      'wind turbine annual maintenance contract',
      'wind turbine O&M contract',
      'windmill maintenance company Tamil Nadu',
      'windmill service provider Muppandal Aralvaimozhi',
      'windmill maintenance Udumalpet Palladam',
      'multi brand WTG O&M India',
      'WTG O&M services 225 kW to 5 MW',
      'windmill operation and maintenance',
    ],
    eyebrow: 'Wind Energy Division',
    h1: 'Windmill Maintenance Contracts (COAMC / AOMC / CMC)',
    intro:
      'Henel Engineers Pvt. Ltd. has serviced 500+ wind turbines (225 kW to 5 MW) and manages 30+ active Comprehensive Operation & Maintenance Contracts (COAMC / CMC) and Annual Maintenance Contracts (AOMC / AMC) across India — backed by our in-house crane team, gearbox overhaul workshop, electronics lab (E-Lab) and 24x7 breakdown teams.',
    alsoKnownAs: ['COAMC / AOMC wind turbine O&M', 'wind turbine generator (WTG) maintenance', 'multi-brand WTG O&M (225 kW–5 MW)', 'पवन चक्की रखरखाव (pawan chakki)', 'காற்றாலை பராமரிப்பு (kaatraalai)'],
    heroImage: '/assets/images/windmill/tower-technician.jpg',
    heroAlt: 'Technician on a wind turbine tower carrying out maintenance against a cloudy sky',
    highlights: [
      { value: '500+', label: 'WTGs serviced across India' },
      { value: '225 kW–5 MW', label: 'Turbine capacity range' },
      { value: '30+', label: 'Active COAMC / CMC contracts' },
      { value: '24x7', label: 'Breakdown & crane support' },
    ],
    offers: [
      'Comprehensive (COAMC / CMC) & Annual (AOMC / AMC) contracts',
      'Preventive & corrective maintenance (225 kW to 5 MW)',
      'Major Component Replacement (MCR) with in-house crane team',
      'Gearbox workshop overhaul & generator rewinding',
      'Electronics Lab (E-Lab) PCB & control card repair',
      '24x7 breakdown support & spare parts supply',
    ],
    sections: [
      {
        heading: 'What a COAMC / AOMC windmill maintenance contract covers',
        paragraphs: [
          'A Comprehensive Operation & Maintenance Contract (COAMC / CMC) or Annual Operation & Maintenance Contract (AOMC / AMC) puts routine service, troubleshooting, and major component reliability under one experienced engineering team. Henel Engineers covers multi-brand WTGs from 225 kW legacy turbines up to 5 MW modern machines across Vestas, Vestas RRB, NEG Micon, Suzlon, Gamesa / Siemens Gamesa, Enercon / Wind World, ReGen Powertech, Nordex, and GE.',
        ],
        table: {
          caption: 'Comparison of COAMC (CMC) and AOMC (AMC) wind turbine contracts',
          headers: ['Contract Area', 'COAMC / CMC (Comprehensive)', 'AOMC / AMC (Annual)'],
          rows: [
            ['Preventive & scheduled maintenance', 'Included across all seasons', 'Included across all seasons'],
            ['24x7 breakdown response', 'Included with priority field dispatch', 'Included with rapid troubleshooting'],
            ['Spare parts & repairs', 'Broad component & repair coverage under contract', 'Billed separately as required'],
            ['Best suited for', 'Predictable annual budgeting & high uptime', 'Lower fixed fee with pay-as-needed spares'],
          ],
        },
      },
      {
        heading: 'Why wind turbine owners choose Henel Engineers',
        paragraphs: [],
        bullets: [
          '25+ years of hands-on wind energy experience with 500+ WTGs serviced',
          '30+ active Comprehensive Maintenance Contracts (COAMC / CMC)',
          'Full multi-brand WTG support from 225 kW up to 5 MW capacity',
          'Dedicated in-house heavy crane & rigging team for Major Component Replacement (MCR)',
          'In-house gearbox overhaul, generator rewinding, blade care & E-Lab PCB repair',
          'Rapid response across Aralvaimozhi, Muppandal, Kayathar, Surandai, Udumalpet, Gudimangalam, Palladam & pan-India wind belts',
        ],
      },
      {
        heading: 'Tamil Nadu wind-belt hubs & pan-India coverage',
        paragraphs: [
          'From our headquarters in Aralvaimozhi (Muppandal wind corridor), our field teams serve major wind belts across Tamil Nadu (Muppandal, Aralvaimozhi, Kayathar, Kovilpatti, Surandai, Udumalpet, Gudimangalam, Palladam, Dharapuram, and Kambam) as well as Karnataka (Chitradurga, Gadag), Andhra Pradesh (Anantapur), Maharashtra (Satara, Sangli), Gujarat (Kutch, Jamnagar), and Rajasthan.',
        ],
      },
      {
        heading: 'Complete A-to-Z wind turbine O&M services under one roof',
        paragraphs: [
          'As a full-service independent wind turbine O&M company, Henel Engineers handles mechanical, electrical, hydraulic, blade, electronics, and heavy crane works without depending on multiple sub-contractors.',
        ],
        bullets: [
          'Scheduled preventive & corrective WTG maintenance (COAMC / AOMC)',
          'Major Component Replacement (MCR) & single-blade removal with dedicated crane team',
          'Gearbox repair, workshop overhaul, in-tower service & replacement (225 kW–5 MW)',
          'Generator & transformer rewinding, slip ring & sleeve ring replacement',
          'Blade care, composite patching & lightning damage repair',
          'Electronics Lab (E-Lab) PCB, control card, SCR thyristor & inverter repair',
          'Hydraulic unit, pitch cylinder, brake servicing & windmill spare parts supply',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the difference between COAMC (CMC) and AOMC (AMC) for wind turbines?',
        answer:
          'A Comprehensive Operation & Maintenance Contract (COAMC / CMC) covers complete ongoing O&M, preventive servicing, fault diagnostics, and broader component support, while an Annual Operation & Maintenance Contract (AOMC / AMC) covers scheduled preventive maintenance and breakdown response with parts billed as required. Henel Engineers offers both tailored to your turbine model.',
      },
      {
        question: 'Which wind turbine makes and MW capacities does Henel Engineers maintain?',
        answer:
          'Henel Engineers has serviced 500+ WTGs from 225 kW up to 5 MW across Vestas, Vestas RRB, NEG Micon (NM 48/750, NM 82/1650), Suzlon (S33–S120), Gamesa / Siemens Gamesa (G58 850 kW, G80/G87/G97 2 MW+), Enercon / Wind World (E-48/E-53), ReGen Vensys, Nordex, and GE.',
      },
      {
        question: 'Do you have your own crane team for Major Component Replacement (MCR)?',
        answer:
          'Yes. Henel Engineers has a dedicated heavy crane and rigging team for Major Component Replacement (MCR) including gearbox, generator, rotor, nacelle, and single-blade removal and refitting.',
      },
      {
        question: 'Which Tamil Nadu wind belts do you cover?',
        answer:
          'Our field teams operate from Aralvaimozhi across Muppandal, Kayathar, Kovilpatti, Surandai (Tenkasi), Udumalpet, Gudimangalam, Palladam, Dharapuram, and Kambam, plus Karnataka, Andhra Pradesh, Maharashtra, Gujarat, and Rajasthan.',
      },
      {
        question: 'Does the contract include 24x7 breakdown support?',
        answer:
          'Yes. Our mechanical, electrical, and electronics field teams are available 24x7 to attend breakdowns and restore turbines to generation quickly.',
      },
      { question: 'How do I request a windmill COAMC / AOMC quote?', answer: QUOTE_ANSWER },
    ],
    related: ['wind-turbine-major-component-replacement', 'wind-turbine-gearbox-repair', 'wind-turbine-electronics-lab-pcb-repair', 'multi-brand-wtg-models-serviced'],
    areaServed: WIND_AREAS,
    serviceType: 'Wind Turbine Operation and Maintenance Contract',
  },
  {
    slug: 'wind-turbine-gearbox-repair',
    division: 'wind',
    navLabel: 'Gearbox Repair',
    metaTitle: 'Wind Turbine Gearbox Repair & Overhaul (225 kW–5 MW)',
    metaDescription:
      '500+ WTGs serviced: Wind turbine gearbox repair, workshop overhaul, in-tower bearing replacement & MCR crane exchange (225 kW to 5 MW) for Vestas, NEG Micon, Suzlon, Gamesa & Enercon. +91 94432 82312.',
    keywords: [
      'wind turbine gearbox repair',
      'windmill gearbox repair Tamil Nadu',
      'wind turbine gearbox overhaul 225 kW to 5 MW',
      'in-tower gearbox repair',
      'wind gearbox service in tower',
      'complete gearbox replacement',
      'wind gearbox repair',
      'wind gearbox service',
      'wind turbine gearbox replacement',
      'wind turbine gearbox maintenance',
      'WTG gearbox repair Muppandal Aralvaimozhi',
      'WTG gearbox overhaul Udumalpet Palladam',
      'Vestas NEG Micon Suzlon Gamesa gearbox repair',
      'gearbox bearing replacement wind turbine',
      'wind turbine gearbox repair Karnataka',
      'windmill gearbox overhauling',
    ],
    eyebrow: 'Wind Energy Division',
    h1: 'Wind Turbine Gearbox Repair, Workshop Overhaul & Replacement (225 kW – 5 MW)',
    intro:
      'Henel Engineers Pvt. Ltd. repairs, overhauls, and replaces wind turbine gearboxes from 225 kW up to 5 MW — combining in-tower servicing, complete workshop overhauling, main-shaft and bearing replacement, and our dedicated crane team for Major Component Replacement (MCR) across Vestas, NEG Micon, Suzlon, Gamesa / Siemens Gamesa, Enercon, and ReGen turbines.',
    alsoKnownAs: ['WTG gearbox repair (225 kW–5 MW)', 'in-tower gearbox service', 'wind gearbox overhaul', 'MCR gearbox replacement', 'காற்றாலை கியர்பாக்ஸ் பழுதுநீக்கம்'],
    heroImage: '/assets/images/windmill/gearbox-repair.jpg',
    heroAlt: 'Wind turbine gearbox and generator assembly lifted by crane during repair and overhaul',
    highlights: [
      { value: '225 kW–5 MW', label: 'Gearbox capacity range' },
      { value: '500+', label: 'WTGs serviced across India' },
      { value: 'In-House', label: 'Crane team & MCR rigging' },
      { value: '24x7', label: 'Breakdown turnaround' },
    ],
    offers: [
      'Gearbox fault diagnosis, borescope & oil/vibration inspection',
      'In-tower bearing, high-speed shaft & seal replacement',
      'Complete workshop gearbox overhaul (225 kW to 5 MW)',
      'Main shaft, planetary stage & helical gear replacement',
      'Hydraulic shrink-fitting & precision alignment',
      'Complete gearbox MCR removal & refitting with our crane team',
      'Gearbox spare parts sourcing & supply',
    ],
    sections: [
      {
        heading: 'Multi-brand WTG gearbox overhauling from 225 kW to 5 MW',
        paragraphs: [
          'The gearbox carries severe variable rotor loads, making bearing spalling, planetary/helical gear tooth wear, shaft misalignment, and lubrication failure the most common causes of extended WTG downtime. With 500+ WTGs serviced over 25+ years, Henel Engineers handles gearboxes from 225 kW legacy units up to 5 MW multi-megawatt turbines across Vestas, Vestas RRB, NEG Micon (NM 48/750, NM 82/1650), Suzlon (S33–S120), Gamesa / Siemens Gamesa (G58 850 kW, G80/G87/G97 2 MW+), Enercon / Wind World, ReGen Vensys, Nordex, and GE.',
        ],
      },
      {
        heading: 'In-tower gearbox service vs. full workshop overhaul',
        paragraphs: [
          'Where damage is confined to the high-speed shaft, intermediate bearings, seals, or lubrication power pack, our technicians perform in-tower gearbox repair without bringing the gearbox down — saving heavy crane mobilization and days of lost generation.',
          'When full planetary stage, main shaft, or casing work is needed, our dedicated crane team executes safe Major Component Replacement (MCR) de-installation, transports the gearbox for controlled workshop overhauling and hydraulic assembly, and refits and aligns it back in the nacelle.',
        ],
        bullets: [
          'Replacement of high-speed, intermediate & planetary bearings, shafts and gears',
          'Hydraulic fitting methods and precision shaft alignment',
          'Controlled workshop reassembly, lubrication flushing & no-load spin checks',
          'Dedicated in-house heavy crane & rigging crew for full MCR gearbox swaps',
        ],
        table: {
          caption: 'Wind turbine gearbox repair options compared',
          headers: ['Service Option', 'When Recommended', 'Crane Required', 'Typical Downtime Impact'],
          rows: [
            ['In-Tower Gearbox Repair', 'High-speed shaft, bearings, seals or oil pump fault', 'No heavy main crane', 'Shortest — repaired inside the nacelle'],
            ['Workshop Gearbox Overhaul', 'Planetary/helical gear wear, multi-stage bearing damage', 'Yes (in-house MCR crane team)', 'Lower cost than a new gearbox'],
            ['Complete Gearbox Replacement', 'Cracked housing or severe multi-stage failure', 'Yes (in-house MCR crane team)', 'Fastest with ready exchange unit'],
          ],
        },
      },
      {
        heading: 'Preventive wind turbine gearbox maintenance & oil service',
        paragraphs: [
          'Routine wind turbine gearbox maintenance prevents costly unplanned failures during peak wind months. Our O&M teams carry out scheduled gearbox oil sampling and oil changes, filter inspection, borescope gear-tooth checks, shaft alignment verification, and temperature/vibration monitoring across Tamil Nadu and pan-India wind belts.',
        ],
      },
      {
        heading: 'Early warning signs of wind turbine gearbox trouble',
        paragraphs: [
          'Planned gearbox maintenance under a COAMC / AOMC contract prevents catastrophic failure. Call our 24x7 field teams across Muppandal, Aralvaimozhi, Kayathar, Surandai, Udumalpet, Gudimangalam, Palladam, or any Indian wind belt as soon as you see:',
        ],
        bullets: [
          'Abnormal gearbox noise or metallic knocking in the nacelle',
          'Rising high-speed or planetary bearing temperatures',
          'Increased vibration readings or oil cooler overheating',
          'Metallic wear debris in gearbox oil filters or magnetic plugs',
        ],
      },
    ],
    faqs: [
      {
        question: 'What wind turbine gearbox capacities and brands does Henel Engineers repair?',
        answer:
          'We repair, overhaul, and replace wind turbine gearboxes from 225 kW up to 5 MW across Vestas, Vestas RRB, NEG Micon (NM 48/750, NM 82/1650), Suzlon (S33–S120), Gamesa / Siemens Gamesa (G58, G80, G87, G97), Enercon / Wind World, ReGen Vensys, Nordex, and GE turbines.',
      },
      {
        question: 'Can a wind turbine gearbox be repaired in the tower without a heavy crane?',
        answer:
          'Yes, wherever the fault is accessible up-tower (such as high-speed shaft bearings, seals, or oil pump/power pack issues). When full planetary or casing work requires lowering the gearbox, our dedicated in-house crane team handles safe MCR removal and refitting.',
      },
      {
        question: 'Should a wind turbine gearbox be repaired, overhauled, or replaced?',
        answer:
          'We start with thorough inspection and fault diagnosis. Isolated bearing or gear wear can be repaired in-tower or overhauled at a fraction of new gearbox cost; complete gearbox exchange is carried out when structural housing or multi-stage damage makes overhaul uneconomical.',
      },
      {
        question: 'Do you supply wind turbine gearbox spare parts?',
        answer:
          'Yes. We source and supply gearbox bearings, shafts, seals, gears, oil coolers, and lubrication components across multi-brand WTG models.',
      },
      { question: 'How quickly can your team reach Tamil Nadu wind belts?', answer: 'From our Aralvaimozhi base in the Muppandal corridor, our breakdown and crane teams deploy rapidly across Muppandal, Kayathar, Surandai, Udumalpet, Gudimangalam, Palladam, Dharapuram, and across India.' },
      { question: 'How do I request wind turbine gearbox repair?', answer: QUOTE_ANSWER },
    ],
    related: ['wind-turbine-major-component-replacement', 'windmill-maintenance-contract', 'multi-brand-wtg-models-serviced', 'windmill-spare-parts'],
    areaServed: WIND_AREAS,
    serviceType: 'Wind Turbine Gearbox Repair',
  },
  {
    slug: 'wind-turbine-blade-repair',
    division: 'wind',
    navLabel: 'Blade Repair',
    metaTitle: 'Wind Turbine Blade Repair Services',
    metaDescription:
      'Windmill blade patching, lightning damage repair and on-site blade restoration across India. Henel Engineers. Call +91 94432 82312.',
    keywords: [
      'wind blade repair',
      'wind turbine blade repair companies',
      'WTG rotor blade services',
      'wind turbine blade maintenance',
      'wind turbine blade repair',
      'windmill blade repair',
      'blade patching',
      'wind turbine blade lightning damage repair',
      'rotor blade repair',
      'on-site blade restoration',
      'windmill blade repair Tamil Nadu',
      'wind turbine blade maintenance',
    ],
    eyebrow: 'Wind Energy Division',
    h1: 'Wind Turbine Blade Repair & Patching',
    intro:
      'Henel Engineers Pvt. Ltd. undertakes wind turbine blade patching, lightning damage repair and on-site blade restoration to keep rotors running safely across India.',
    alsoKnownAs: ['wind blade repair', 'WTG rotor blade service', 'rotor blade repair', 'wind turbine blade maintenance'],
    heroImage: '/assets/images/windmill/blade-patching.jpg',
    heroAlt: 'Technician working inside a wind turbine hub during blade patching and repair work',
    highlights: [
      { value: 'On-site', label: 'Blade restoration' },
      { value: 'Lightning', label: 'Damage repair' },
      { value: '25+', label: 'Years in wind energy' },
      { value: '24x7', label: 'Breakdown support' },
    ],
    offers: ['Blade patching & repair', 'Lightning damage repair', 'On-site blade restoration', 'Blade installation support'],
    sections: [
      {
        heading: 'Why blade damage matters',
        paragraphs: [
          'Wind turbine blades are exposed to rain, dust, heat and lightning throughout their life. Cracks, erosion and lightning damage reduce aerodynamic performance and, if left unrepaired, can grow into serious structural problems. Timely patching and repair protect both output and safety.',
        ],
      },
      {
        heading: 'Lightning damage repair — from lightning specialists',
        paragraphs: [
          'Blades are the most likely part of a turbine to be struck by lightning. As a company with a dedicated lightning protection division, Henel Engineers understands lightning damage and repairs it as part of our blade services.',
        ],
      },
      {
        heading: 'Our blade services',
        paragraphs: [],
        bullets: ['Blade patching & repair', 'Lightning damage repair', 'On-site blade restoration'],
      },
      {
        heading: 'What wind blade repair involves',
        paragraphs: [
          'Wind blade repair starts with finding the damage and understanding how far it has spread. Surface cracks, erosion and lightning strikes all weaken a blade over time, and each one reduces how efficiently the rotor turns wind into power.',
          'Henel Engineers patches damaged areas, repairs lightning damage and restores blades on site, which reduces the time and cost of bringing a turbine back into service.',
        ],
        bullets: [
          'Blade patching and repair',
          'Lightning damage repair',
          'On-site blade restoration',
          'Blade installation support',
        ],
      },
      {
        heading: 'Choosing a wind turbine blade repair company',
        paragraphs: [
          'A good wind turbine blade repair company should be able to work on site and understand why the damage happened. Henel Engineers has a dedicated lightning protection division as well as a wind energy division, so we understand lightning damage from both sides, and we bring more than 25 years of wind experience to the job.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Henel Engineers repair lightning damage on wind turbine blades?',
        answer:
          'Yes. Henel Engineers undertakes blade patching, lightning damage repair and on-site blade restoration to keep wind turbine rotors running safely.',
      },
      {
        question: 'Can wind turbine blades be repaired on site?',
        answer:
          'Yes. Henel Engineers provides on-site blade restoration, reducing the time and cost of bringing a turbine back into service.',
      },
      {
        question: 'Why repair blade damage early?',
        answer:
          'Small cracks and erosion reduce aerodynamic efficiency and can grow into larger structural damage. Early patching keeps the rotor running safely and avoids bigger repairs later.',
      },
      {
        question: 'What wind turbine blade damage can you repair?',
        answer:
          'Henel Engineers undertakes blade patching for cracks and erosion, lightning damage repair and on-site blade restoration for wind turbine rotors across India.',
      },
      { question: 'How do I request blade repair?', answer: QUOTE_ANSWER },
    ],
    related: ['windmill-maintenance-contract', 'wind-turbine-gearbox-repair', 'windmill-erection', 'renewable-energy-services'],
    areaServed: WIND_AREAS,
    serviceType: 'Wind Turbine Blade Repair',
  },
  {
    slug: 'windmill-generator-rewinding',
    division: 'wind',
    navLabel: 'Generator Rewinding',
    metaTitle: 'Wind Turbine Generator Repair',
    metaDescription:
      'Wind turbine generator repair: rewinding, slip ring repair, bearing and sleeve ring replacement, in the nacelle wherever possible. Henel Engineers.',
    keywords: [
      'wind turbine slip ring repair',
      'wind slip ring repair India',
      'WTG slip ring repair',
      'wind turbine generator repair',
      'wind generator repair',
      'windmill generator bearing',
      'wind turbine generator replacement',
      'wind turbine generator rewinding',
      'windmill generator repair',
      'windmill generator rewinding',
      'generator bearing replacement wind turbine',
      'transformer rewinding',
      'sleeve ring replacement',
      'WTG generator repair Tamil Nadu',
      'wind turbine generator service',
    ],
    eyebrow: 'Wind Energy Division',
    h1: 'Wind Turbine Generator Repair & Rewinding',
    intro:
      'Henel Engineers Pvt. Ltd. carries out wind turbine generator and transformer rewinding, bearing replacement and sleeve ring replacement — without dismantling the generator from the nacelle wherever possible.',
    alsoKnownAs: ['wind generator repair', 'wind turbine slip ring repair', 'WTG generator repair', 'windmill generator bearing replacement'],
    heroImage: '/assets/images/windmill/generator-rewinding.jpg',
    heroAlt: 'Wind turbine generator being serviced on site during rewinding work',
    highlights: [
      { value: 'In-nacelle', label: 'Work wherever possible' },
      { value: 'Rewinding', label: 'Generator & transformer' },
      { value: 'Bearings', label: 'Replacement' },
      { value: '24x7', label: 'Breakdown support' },
    ],
    offers: [
      'Generator rewinding',
      'Transformer rewinding',
      'Generator bearing replacement',
      'Sleeve ring replacement',
      'Slip ring repair',
      'Electrical fault diagnosis',
    ],
    sections: [
      {
        heading: 'Less downtime by working in the nacelle',
        paragraphs: [
          'Removing a generator from the nacelle needs a large crane and adds days to a repair. Wherever possible, Henel Engineers carries out rewinding and bearing replacement without dismantling the generator from the nacelle, which helps reduce downtime and crane costs.',
        ],
      },
      {
        heading: 'Our generator and transformer services',
        paragraphs: [],
        bullets: [
          'Generator & transformer rewinding',
          'Bearing replacement',
          'Sleeve ring replacement',
          'On-site technical assessment and fault diagnosis',
        ],
      },
      {
        heading: 'Electrical expertise under one roof',
        paragraphs: [
          'Our team brings together mechanical, electrical and technical professionals, supported by dedicated field manpower and service vehicles — so generator work can be combined with gearbox, hydraulic and control-system servicing in a single visit.',
        ],
      },
      {
        heading: 'Wind generator repair or generator replacement?',
        paragraphs: [
          'A wind turbine generator replacement does not have to be the first step. Electrical fault diagnosis shows whether the problem lies in the windings, the bearings, the slip rings or the sleeve rings, and each of these can often be put right without changing the whole machine.',
          'Henel Engineers carries out wind generator repair including rewinding, slip ring repair, bearing replacement and sleeve ring replacement, without dismantling the generator from the nacelle wherever possible. That helps to reduce crane costs and time out of service.',
        ],
      },
      {
        heading: 'Wind turbine slip ring repair',
        paragraphs: [
          'Slip rings carry electrical current between the rotating and stationary parts of a wind turbine generator. Wear and poor contact can cause faults and unplanned stops, so they need attention before they lead to a bigger failure.',
          'Henel Engineers provides wind slip ring repair across India as part of its generator services, alongside rewinding, bearing replacement and electrical fault diagnosis.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a wind turbine generator be rewound without removing it from the nacelle?',
        answer:
          'Henel Engineers carries out generator and transformer rewinding and bearing replacement without dismantling the generator from the nacelle wherever possible, which helps reduce downtime and crane costs.',
      },
      {
        question: 'Do you replace generator bearings?',
        answer: 'Yes. Henel Engineers replaces generator bearings as part of its generator and transformer services.',
      },
      {
        question: 'Do you carry out sleeve ring replacement?',
        answer: 'Yes. Sleeve ring replacement is carried out as part of Henel Engineers’ windmill maintenance services.',
      },
      {
        question: 'What are the signs that a wind turbine generator needs repair?',
        answer:
          'Common signs include repeated tripping, overheating, unusual noise or vibration, and worn bearings. Fault diagnosis identifies the cause so the right repair can be planned.',
      },
      {
        question: 'Should a wind generator be repaired or replaced?',
        answer:
          'That depends on the fault. Henel Engineers diagnoses the generator first, and rewinding, bearing replacement or sleeve ring replacement can often return it to service.',
      },
      {
        question: 'Do you repair wind turbine slip rings?',
        answer:
          'Yes. Henel Engineers provides slip ring repair for wind turbine generators across India, as part of its generator repair services.',
      },
      { question: 'How do I request generator rewinding?', answer: QUOTE_ANSWER },
    ],
    related: ['windmill-maintenance-contract', 'wind-turbine-gearbox-repair', 'wind-turbine-hydraulic-pcb-repair', 'windmill-spare-parts'],
    areaServed: WIND_AREAS,
    serviceType: 'Wind Turbine Generator Rewinding',
  },
  {
    slug: 'wind-turbine-hydraulic-pcb-repair',
    division: 'wind',
    navLabel: 'Hydraulic & PCB Repair',
    metaTitle: 'Wind Turbine Hydraulic & PCB Repair',
    metaDescription:
      'Windmill hydraulic unit, pump, pitch cylinder and brake servicing, plus control PCB repair with a standby PCB. Call +91 94432 82312.',
    keywords: [
      'wind turbine hydraulic repair',
      'windmill hydraulic unit service',
      'pitch cylinder repair',
      'wind turbine brake servicing',
      'hydraulic pump repair windmill',
      'wind turbine PCB repair',
      'windmill PCB repair',
      'windmill control card repair',
      'WTG PCB servicing',
    ],
    eyebrow: 'Wind Energy Division',
    h1: 'Hydraulic Servicing & PCB Repair for Wind Turbines',
    intro:
      'Henel Engineers Pvt. Ltd. services wind turbine hydraulic units, pumps, pitch cylinders and brakes, and repairs the printed circuit boards (PCBs) used in turbine control systems — with a standby PCB provided to reduce windmill downtime.',
    heroImage: '/assets/images/windmill/hydraulic-servicing.jpg',
    heroAlt: 'Wind turbine hydraulic unit and related components laid out for servicing',
    highlights: [
      { value: 'Standby', label: 'PCB provided during repair' },
      { value: 'Pitch', label: 'Cylinder repair' },
      { value: 'Brakes', label: 'Hydraulic servicing' },
      { value: '24x7', label: 'Breakdown support' },
    ],
    offers: [
      'Hydraulic unit & brake servicing',
      'Hydraulic pump & pitch cylinder repair',
      'Grease pump & oil seal replacement',
      'PCB diagnosis & repair',
      'Standby PCB during repair',
    ],
    sections: [
      {
        heading: 'Hydraulic unit servicing',
        paragraphs: [
          'Hydraulic systems drive critical turbine functions such as braking and blade pitch. We provide hydraulic system services to ensure safe and efficient turbine operation.',
        ],
        bullets: [
          'Hydraulic unit & brake servicing',
          'Hydraulic pump & pitch cylinder repair',
          'Grease pump & oil seal replacement',
        ],
      },
      {
        heading: 'PCB servicing & repair — with a standby PCB',
        paragraphs: [
          'A faulty control board can stop a healthy turbine. Henel Engineers diagnoses and repairs the printed circuit boards used in wind turbine control systems, and provides a standby PCB so the machine can keep running while the original board is repaired.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How does Henel Engineers reduce downtime during PCB failures?',
        answer:
          'Henel Engineers diagnoses and repairs printed circuit boards used in wind turbine control systems, and provides a standby PCB to reduce windmill downtime while the original board is being repaired.',
      },
      {
        question: 'What hydraulic services do you provide for wind turbines?',
        answer:
          'Henel Engineers provides hydraulic unit and brake servicing, hydraulic pump and pitch cylinder repair, and grease pump and oil seal replacement.',
      },
      { question: 'How do I request hydraulic or PCB repair?', answer: QUOTE_ANSWER },
    ],
    related: ['windmill-maintenance-contract', 'windmill-generator-rewinding', 'windmill-spare-parts', 'wind-turbine-gearbox-repair'],
    areaServed: WIND_AREAS,
    serviceType: 'Wind Turbine Hydraulic and PCB Repair',
  },
  {
    slug: 'windmill-spare-parts',
    division: 'wind',
    navLabel: 'Windmill Spare Parts',
    metaTitle: 'Windmill Spare Parts, Tamil Nadu',
    metaDescription:
      'All types of windmill spare parts: gearbox, generator, hydraulic and electrical components for wind turbines across India. Call +91 94432 82312.',
    keywords: [
      'windmill spare parts',
      'wind turbine spare parts supplier',
      'windmill spares Tamil Nadu',
      'WTG spare parts',
      'windmill gearbox spare parts',
      'wind turbine generator spare parts',
      'windmill hydraulic spare parts',
      'windmill electrical spare parts',
    ],
    eyebrow: 'Wind Energy Division',
    h1: 'Windmill Spare Parts Supply',
    intro:
      'Henel Engineers Pvt. Ltd. sources and supplies all types of windmill spare parts — including gearbox, generator, hydraulic and electrical system components — for wind turbines across India.',
    heroImage: '/assets/images/windmill/nacelle-components.jpg',
    heroAlt: 'Wind turbine nacelle components laid out for maintenance',
    highlights: [
      { value: 'All types', label: 'Of windmill spare parts' },
      { value: '7+', label: 'WTG makes supported' },
      { value: 'Standby', label: 'PCB service' },
      { value: '24x7', label: 'Breakdown support' },
    ],
    offers: [
      'Gearbox spare parts',
      'Generator spare parts',
      'Hydraulic system spare parts',
      'Electrical system spare parts',
      'Installation by our field teams',
    ],
    sections: [
      {
        heading: 'Spare parts backed by service',
        paragraphs: [
          'Getting the right part quickly is often what decides how long a turbine stays down. As an O&M provider supporting 7+ WTG makes, Henel Engineers sources the spare parts your machine needs and our field teams can install them — so supply and repair come from one partner.',
        ],
        bullets: ['Gearbox components', 'Generator components', 'Hydraulic system components', 'Electrical system components'],
        table: {
          caption: 'Windmill spare parts supplied by Henel Engineers',
          headers: ['WTG Subsystem', 'Common Spare Parts Supplied', 'Field Support'],
          rows: [
            ['Gearbox & Drivetrain', 'Bearings, shafts, gears, oil seals, coolers & couplings', 'In-tower fitting & workshop overhaul'],
            ['Generator & Electrical', 'Slip rings, sleeve rings, carbon brushes, bearings & sensors', 'In-nacelle rewinding & replacement'],
            ['Hydraulic & Pitch', 'Hydraulic pumps, pitch cylinders, valves, brake pads & hoses', 'On-site pressure testing & servicing'],
            ['Control & Electronics', 'Control PCBs, SCR thyristors, relays & power supplies', 'E-Lab repair & standby PCB support'],
          ],
        },
      },
      {
        heading: 'Multi-brand WTG spare parts across 225 kW to 5 MW',
        paragraphs: [
          'We supply wind turbine spare parts for Vestas, Vestas RRB, NEG Micon (NM 48/750, NM 82/1650), Suzlon, Gamesa / Siemens Gamesa, Enercon / Wind World, ReGen Powertech, Nordex, and GE turbines across Tamil Nadu, Karnataka, Andhra Pradesh, Maharashtra, Gujarat, and Rajasthan.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Henel Engineers supply windmill spare parts?',
        answer:
          'Yes. Henel Engineers sources and supplies all types of windmill spare parts, including gearbox, generator, hydraulic and electrical system components.',
      },
      {
        question: 'Can you install the spare parts you supply?',
        answer:
          'Yes. Henel Engineers’ field teams carry out repairs and component replacement as part of its windmill maintenance services across India.',
      },
      { question: 'How do I request windmill spare parts?', answer: QUOTE_ANSWER },
    ],
    related: ['windmill-maintenance-contract', 'wind-turbine-gearbox-repair', 'wind-turbine-hydraulic-pcb-repair', 'windmill-generator-rewinding'],
    areaServed: WIND_AREAS,
    serviceType: 'Windmill Spare Parts Supply',
  },
  {
    slug: 'windmill-erection',
    division: 'wind',
    navLabel: 'Windmill Erection',
    metaTitle: 'Windmill Erection & Turbine Installation',
    metaDescription:
      'End-to-end windmill erection: tower, nacelle and hub installation, commissioning support and heavy-duty crane arrangement. Henel Engineers, India.',
    keywords: [
      'WTG erection',
      'WTG rotor erection',
      'WTG hub erection',
      'wind turbine nacelle installation services',
      'wind turbine erection contractor',
      'windmill erection',
      'wind turbine installation',
      'wind turbine erection services',
      'nacelle erection',
      'WTG erection',
      'windmill installation Tamil Nadu',
      'crane for windmill erection',
      'wind turbine commissioning',
      'Vestas RRB erection',
    ],
    eyebrow: 'Wind Energy Division',
    h1: 'Windmill Erection & Installation',
    intro:
      'From tower erection to commissioning, Henel Engineers Pvt. Ltd. provides end-to-end windmill erection and installation services — nacelle, hub and component installation, start-up and commissioning support, and heavy-duty crane arrangement.',
    alsoKnownAs: ['WTG erection', 'WTG rotor erection', 'WTG hub erection', 'wind turbine installation'],
    heroImage: '/assets/images/windmill/nacelle-erection-1.jpg',
    heroAlt: 'Crane erecting a wind turbine tower and rotor during installation',
    highlights: [
      { value: 'End-to-end', label: 'Tower to commissioning' },
      { value: 'Heavy-duty', label: 'Crane arrangement' },
      { value: 'Vestas RRB', label: 'Erection experience' },
      { value: '25+', label: 'Years in wind energy' },
    ],
    offers: [
      'Tower erection',
      'Nacelle, hub & component installation',
      'Start-up & commissioning support',
      'Heavy-duty crane arrangement',
      'Component lifting for major repairs',
    ],
    sections: [
      {
        heading: 'End-to-end erection services',
        paragraphs: [
          'Erecting a wind turbine needs careful planning, heavy lifting and experienced rigging. Henel Engineers handles the complete job — tower erection, nacelle, hub and component installation — through to start-up and commissioning support, with heavy-duty crane arrangement.',
        ],
        bullets: [
          'Nacelle, hub & component installation',
          'Start-up & commissioning support',
          'Heavy-duty crane arrangement',
        ],
      },
      {
        heading: 'Experience in the field',
        paragraphs: [
          'Our field work includes erection of Vestas RRB wind turbines, nacelle lifts, rotor installation and blade rigging. The same lifting capability supports major component replacement such as gearbox and generator exchanges.',
        ],
      },
      {
        heading: 'WTG tower, nacelle, hub and rotor erection',
        paragraphs: [
          'WTG erection is carried out in stages, and each lift needs careful planning and experienced rigging. Henel Engineers provides wind turbine nacelle installation services alongside tower erection, hub and rotor installation and blade rigging, with a heavy-duty crane arrangement for the lifts.',
          'Our field work includes erection of Vestas RRB wind turbines. The same crane arrangement and rigging experience also support component lifting for major repairs on turbines that are already running.',
        ],
        bullets: [
          'Tower erection',
          'Nacelle lifts and installation',
          'Hub and rotor installation',
          'Blade rigging',
          'Start-up and commissioning support',
        ],
        table: {
          caption: 'WTG erection & nacelle installation stages',
          headers: ['Stage', 'Scope of Work', 'Key Focus'],
          rows: [
            ['Tower Erection', 'Foundation check, tower section lifting & bolt torquing', 'Vertical alignment & torque verification'],
            ['Nacelle Installation', 'Heavy crane nacelle lift, yaw-ring seating & drivetrain check', 'Safe rigging & wind-window planning'],
            ['Hub & Blade Rigging', 'Rotor assembly or single-blade mounting & pitch check', 'Controlled lifting & flange alignment'],
            ['Commissioning', 'Electrical termination, hydraulic checks & grid synchronization', 'Safe start-up & handover testing'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Does Henel Engineers handle windmill erection and installation?',
        answer:
          'Yes. Henel Engineers provides end-to-end windmill erection and installation — tower erection, nacelle, hub and component installation, start-up and commissioning support, and heavy-duty crane arrangement.',
      },
      {
        question: 'Do you arrange cranes for windmill erection?',
        answer:
          'Yes. Heavy-duty crane arrangement is part of Henel Engineers’ windmill erection and installation services.',
      },
      {
        question: 'Which turbines have you erected?',
        answer:
          'Henel Engineers’ field work includes erection of Vestas RRB wind turbines, and the company supports 7+ WTG makes.',
      },
      {
        question: 'Do you handle WTG rotor and hub erection?',
        answer:
          'Yes. Henel Engineers carries out WTG hub and rotor installation, nacelle lifts and blade rigging as part of its windmill erection services.',
      },
      {
        question: 'Can you lift components for repairs on an existing wind turbine?',
        answer:
          'Yes. Our heavy-duty crane arrangement and rigging experience support component lifting for major repairs as well as new erection work.',
      },
      { question: 'How do I request windmill erection services?', answer: QUOTE_ANSWER },
    ],
    related: ['wind-turbine-major-component-replacement', 'windmill-maintenance-contract', 'wind-turbine-blade-repair', 'wind-turbine-gearbox-repair'],
    areaServed: WIND_AREAS,
    serviceType: 'Wind Turbine Erection and Installation',
  },
  // ───────── Dedicated New Windmill Capability & Tamil Nadu Wind-Belt Pages (5) ─────────
  {
    slug: 'wind-turbine-major-component-replacement',
    division: 'wind',
    navLabel: 'MCR & Crane Team',
    metaTitle: 'Wind Turbine MCR & Crane Services (225 kW–5 MW)',
    metaDescription:
      'Dedicated crane & rigging team for Wind Turbine Major Component Replacement (MCR) across India: gearbox, generator, main shaft, rotor & single-blade removal (225 kW to 5 MW). 500+ WTGs serviced.',
    keywords: [
      'wind turbine major component replacement',
      'WTG MCR services India',
      'WTG MCR Tamil Nadu',
      'windmill crane services Tamil Nadu',
      'wind turbine crane lifting Muppandal',
      'single blade removal wind turbine',
      'gearbox de-installation wind turbine',
      'wind turbine rotor lifting crane',
      'windmill heavy lifting team Udumalpet Palladam',
      'MCR contractor 225 kW to 5 MW',
    ],
    eyebrow: 'Wind Energy Division',
    h1: 'Wind Turbine Major Component Replacement (MCR) & Heavy Crane Services',
    intro:
      'Henel Engineers Pvt. Ltd. operates a dedicated heavy crane and rigging team for Wind Turbine Major Component Replacement (MCR) across India — handling safe de-installation, lifting, and re-installation of gearboxes, generators, main shafts, hubs, nacelles, and single blades on 225 kW to 5 MW wind turbines.',
    alsoKnownAs: ['WTG MCR services', 'wind turbine crane services', 'single-blade removal', 'heavy lifting & rigging (225 kW–5 MW)', 'காற்றாலை கிரேன் சேவை'],
    heroImage: '/assets/images/windmill/nacelle-erection-1.jpg',
    heroAlt: 'Heavy crane lifting a major wind turbine component during MCR replacement',
    highlights: [
      { value: 'In-House', label: 'Dedicated crane & rigging team' },
      { value: '225 kW–5 MW', label: 'Turbine lifting capacity' },
      { value: '500+', label: 'WTGs serviced across India' },
      { value: 'Single-Blade', label: 'Removal & rotor rigging' },
    ],
    offers: [
      'Gearbox de-installation, lifting & refitting (225 kW–5 MW)',
      'Generator & transformer crane replacement',
      'Main shaft, bearing housing & yaw gear replacement',
      'Single-blade removal & full rotor lifting',
      'Nacelle, hub & tower erection crane packages',
      'Dedicated lifting jigs, slings & hydraulic tooling',
    ],
    sections: [
      {
        heading: 'End-to-end Major Component Replacement (MCR) with our own crane team',
        paragraphs: [
          'Major Component Replacement (MCR) requires tight coordination between mechanical technicians, crane operators, and rigging crews so wind windows are never wasted. Because Henel Engineers fields an experienced crane and rigging team alongside our mechanical and electrical engineers, you get single-point accountability from site preparation through lift, alignment, and turbine restart.',
        ],
        bullets: [
          'Gearbox removal, workshop overhaul coordination, and precision refitting',
          'Generator removal, rewinding turnaround, and nacelle re-installation',
          'Single-blade removal and full 3-blade rotor de-installation & mounting',
          'Main shaft, main bearing, yaw bearing, and pitch assembly replacements',
        ],
      },
      {
        heading: 'Multi-brand MCR across 225 kW to 5 MW wind turbines',
        paragraphs: [
          'Our crane and MCR crews support legacy and modern multi-megawatt platforms including Vestas, Vestas RRB, NEG Micon (NM 48/750, NM 82/1650), Suzlon (S33–S120), Gamesa / Siemens Gamesa (G58 850 kW, G80/G87/G97 2 MW+), Enercon / Wind World (E-48/E-53), ReGen Vensys (1.5 MW), Nordex, and GE turbines across Tamil Nadu, Karnataka, Andhra Pradesh, Maharashtra, Gujarat, and Rajasthan.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Henel Engineers have its own crane and rigging team for WTG MCR?',
        answer:
          'Yes. We deploy our dedicated crane and rigging crew together with mechanical and electrical technicians for complete Major Component Replacement (MCR) on 225 kW to 5 MW wind turbines.',
      },
      {
        question: 'Do you perform single-blade removal as well as full rotor lifting?',
        answer:
          'Yes. Depending on the turbine model, site pad space, and blade fault, our team performs both single-blade removal and complete rotor de-installation and re-installation.',
      },
      {
        question: 'Which wind belts can your MCR crane team mobilize to?',
        answer:
          'From our Aralvaimozhi hub in the Muppandal corridor, we mobilize quickly across Kayathar, Surandai, Udumalpet, Gudimangalam, Palladam, Dharapuram, and wind farms across Karnataka, Andhra Pradesh, Maharashtra, Gujarat, and Rajasthan.',
      },
      { question: 'How do I book an MCR crane team?', answer: QUOTE_ANSWER },
    ],
    related: ['wind-turbine-gearbox-repair', 'windmill-erection', 'wind-turbine-blade-repair', 'multi-brand-wtg-models-serviced'],
    areaServed: WIND_AREAS,
    serviceType: 'Wind Turbine Major Component Replacement and Crane Services',
  },
  {
    slug: 'wind-turbine-electronics-lab-pcb-repair',
    division: 'wind',
    navLabel: 'Electronics Lab (E-Lab)',
    metaTitle: 'Wind Turbine Electronics Lab (E-Lab) & PCB Repair India',
    metaDescription:
      'In-house Wind Turbine Electronics Lab (E-Lab): component-level repair & testing of WTG PCBs, nacelle control cards, SCR thyristor triggers & inverters for Vestas, NEG Micon, Suzlon & Gamesa. Standby PCB available.',
    keywords: [
      'wind turbine electronics lab',
      'WTG E-Lab Tamil Nadu',
      'wind turbine PCB repair',
      'nacelle control card repair',
      'SCR thyristor trigger card repair wind turbine',
      'Vestas 225 kW control card repair',
      'NEG Micon NM 48 NM 82 PCB repair',
      'Gamesa 850 kW controller repair',
      'wind turbine inverter module repair',
      'standby PCB wind turbine India',
    ],
    eyebrow: 'Wind Energy Division',
    h1: 'Wind Turbine Electronics Lab (E-Lab): PCB, Control Card & Inverter Repair',
    intro:
      'Henel Engineers Pvt. Ltd. diagnoses, repairs, and bench-tests wind turbine electronic modules at the component level — covering nacelle control cards, PLC boards, SCR thyristor trigger modules, and converter/inverter drives across 225 kW to 5 MW turbines, with standby PCBs provided to keep turbines generating.',
    alsoKnownAs: ['WTG E-Lab', 'nacelle controller & PCB repair', 'SCR thyristor trigger repair', 'wind turbine inverter repair', 'காற்றாலை PCB பழுதுநீக்கம்'],
    heroImage: '/assets/images/windmill/hydraulic-servicing.jpg',
    heroAlt: 'Wind turbine electronic control and hydraulic components prepared for repair',
    highlights: [
      { value: 'Component-Level', label: 'PCB & control card repair' },
      { value: 'Standby PCB', label: 'Minimizes turbine downtime' },
      { value: '225 kW–5 MW', label: 'Legacy & modern WTGs' },
      { value: '500+', label: 'WTGs supported' },
    ],
    offers: [
      'Nacelle & ground controller PCB diagnosis and repair',
      'SCR thyristor trigger & soft-starter card repair',
      'Inverter, converter & pitch control module servicing',
      'Vestas 225 kW & Vestas RRB control system testing',
      'NEG Micon NM 48/750 kW & NM 82/1650 kW card servicing',
      'Gamesa 850 kW / 2 MW, Suzlon, Enercon & ReGen electronics repair',
      'Standby PCB swap while original card is repaired',
    ],
    sections: [
      {
        heading: 'Component-level WTG electronics diagnostics & repair',
        paragraphs: [
          'Replacing OEM control cards and power electronics outright is expensive and often faces long lead times — especially on legacy 225 kW to 1.65 MW turbines. Our electronics repair team traces faults down to failed IGBTs, SCR thyristors, optocouplers, relays, power supplies, and signal stages, restoring boards reliably at a fraction of replacement cost.',
        ],
        bullets: [
          'Vestas 225 kW & Vestas RRB nacelle control cards and processor modules',
          'NEG Micon NM 48/750 kW & NM 82/1650 kW control panels and thyristor triggers',
          'Gamesa G58 850 kW & G80/G87/G97 2 MW controller and converter boards',
          'Suzlon, Enercon / Wind World, ReGen Vensys & multi-brand pitch/yaw PCBs',
        ],
      },
      {
        heading: 'Standby PCB support to eliminate long wind-season downtime',
        paragraphs: [
          'During peak Tamil Nadu wind season (May–September), every stopped day costs significant generation revenue. Wherever compatible boards are available, Henel Engineers supplies a standby PCB so your turbine stays online while we repair and test your original module.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which wind turbine control cards and PCBs can Henel Engineers repair?',
        answer:
          'We repair nacelle control cards, ground controller PCBs, SCR thyristor trigger boards, pitch/yaw controller cards, and converter/inverter modules for Vestas (225 kW+), Vestas RRB, NEG Micon (NM 48/750, NM 82/1650), Gamesa (850 kW, 2 MW+), Suzlon, Enercon / Wind World, and ReGen turbines.',
      },
      {
        question: 'Do you provide a standby PCB during repair?',
        answer:
          'Yes. We provide standby PCBs wherever available so your wind turbine can keep generating while your faulty board is diagnosed and repaired.',
      },
      {
        question: 'Can you troubleshoot electronics faults on-site in the wind farm?',
        answer:
          'Yes. Our field electrical and electronics technicians attend breakdowns 24x7 across Muppandal, Aralvaimozhi, Kayathar, Surandai, Udumalpet, Gudimangalam, Palladam, and pan-India sites.',
      },
      { question: 'How do I send a faulty WTG PCB for repair?', answer: QUOTE_ANSWER },
    ],
    related: ['wind-turbine-hydraulic-pcb-repair', 'multi-brand-wtg-models-serviced', 'windmill-maintenance-contract', 'windmill-spare-parts'],
    areaServed: WIND_AREAS,
    serviceType: 'Wind Turbine Electronics Lab and PCB Repair',
  },
  {
    slug: 'multi-brand-wtg-models-serviced',
    division: 'wind',
    navLabel: 'WTG Models (225 kW–5 MW)',
    metaTitle: 'Multi-Brand Wind Turbine Models Serviced (225 kW to 5 MW)',
    metaDescription:
      '500+ WTGs serviced across India (225 kW to 5 MW): O&M, COAMC/AOMC, gearbox overhaul, MCR crane & PCB repair for Vestas, NEG Micon, Suzlon, Gamesa, Siemens Gamesa, Enercon & ReGen. +91 94432 82312.',
    keywords: [
      'multi brand WTG O&M India',
      'Vestas RRB maintenance Tamil Nadu',
      'NEG Micon NM 48 NM 82 maintenance',
      'Suzlon S66 S82 S88 S97 S111 maintenance',
      'Gamesa G58 G80 G87 G97 Siemens Gamesa O&M',
      'Enercon Wind World E48 E53 maintenance',
      'ReGen Vensys 1.5 MW service Tamil Nadu',
      'wind turbine maintenance 225 kW to 5 MW',
      'independent WTG service provider Tamil Nadu',
    ],
    eyebrow: 'Wind Energy Division',
    h1: 'Multi-Brand Wind Turbine Models Serviced (225 kW to 5 MW)',
    intro:
      'Henel Engineers Pvt. Ltd. has serviced 500+ wind turbines across India spanning capacities from 225 kW up to 5 MW — delivering independent COAMC/AOMC maintenance, gearbox overhaul, MCR crane work, blade repair, generator rewinding, and E-Lab PCB support across all major OEM platforms.',
    alsoKnownAs: ['multi-brand WTG service provider', 'Vestas NEG Micon Suzlon Gamesa O&M', '225 kW to 5 MW wind turbine maintenance'],
    heroImage: '/assets/images/windmill/hero-green-hills.jpg',
    heroAlt: 'Multi-brand wind turbines operating on green hills in Tamil Nadu',
    highlights: [
      { value: '500+', label: 'WTGs serviced across India' },
      { value: '225 kW–5 MW', label: 'Full capacity coverage' },
      { value: '25+', label: 'Years multi-brand experience' },
      { value: '30+', label: 'Active COAMC / CMC contracts' },
    ],
    offers: [
      'Vestas & Vestas RRB (225 kW, 500 kW, 600 kW, 1.65 MW, 2 MW+)',
      'NEG Micon (NM 48/750 kW, NM 52/900 kW, NM 82/1650 kW)',
      'Suzlon (S33, S52, S66, S82, S88, S97, S111, S120)',
      'Gamesa & Siemens Gamesa (G58 850 kW, G80/G87/G97 2 MW, SG 2.x–3.x)',
      'Enercon / Wind World (E-48 & E-53 800 kW)',
      'ReGen Powertech (Vensys 1.5 MW), Nordex, GE & modern 3–5 MW WTGs',
    ],
    sections: [
      {
        heading: 'WTG makes and models supported by Henel Engineers',
        paragraphs: [
          'Wind farm owners often operate mixed fleets of legacy sub-MW machines alongside modern 2 MW–5 MW turbines. Instead of juggling multiple OEM service contracts, Henel Engineers provides one experienced Tamil Nadu-based partner across all major makes:',
        ],
        bullets: [
          'Vestas & Vestas RRB: 225 kW, 500 kW, 600 kW, V82 1.65 MW, and 2 MW+ platforms (erection, COAMC, gearbox, generator & control cards)',
          'NEG Micon: NM 48/750 kW, NM 52/900 kW, and NM 82/1650 kW (nacelle controllers, SCR thyristors, gearbox & blade care)',
          'Suzlon: S33, S52, S66, S82, S88, S97, S111, and S120 (gearbox overhaul, generator rewinding, hydraulics, MCR & spares)',
          'Gamesa / Siemens Gamesa: G58 850 kW, G80/G87/G97 2 MW, and SG 2.x–3.x class turbines',
          'Enercon / Wind World: E-48 and E-53 800 kW turbines (electrical, blade care, yaw/pitch & crane works)',
          'ReGen Powertech (Vensys 1.5 MW), Nordex, GE, Envision & Senvion turbines up to 5 MW',
        ],
      },
      {
        heading: 'One team from routine O&M to heavy crane MCR',
        paragraphs: [
          'Every make we maintain is backed by our Aralvaimozhi headquarters, dedicated crane team, gearbox overhaul capability, in-nacelle generator rewinding, composite blade technicians, electronics lab (E-Lab), and spare parts sourcing.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can Henel Engineers maintain a mixed wind farm with different turbine brands?',
        answer:
          'Yes. Many IPPs and industrial wind owners hold mixed fleets (such as Vestas RRB, NEG Micon, Suzlon, and Gamesa). We cover multiple makes under unified COAMC or AOMC agreements.',
      },
      {
        question: 'Do you service both older 225 kW–850 kW machines and modern 2 MW–5 MW turbines?',
        answer:
          'Yes. We have serviced 500+ WTGs ranging from 225 kW legacy turbines (including E-Lab PCB repair and spare parts sourcing) up to modern 5 MW wind turbines.',
      },
      { question: 'How do I get a quote for my specific WTG model?', answer: QUOTE_ANSWER },
    ],
    related: ['windmill-maintenance-contract', 'wind-turbine-gearbox-repair', 'wind-turbine-major-component-replacement', 'wind-turbine-electronics-lab-pcb-repair'],
    areaServed: WIND_AREAS,
    serviceType: 'Multi-Brand Wind Turbine Generator Maintenance',
  },
  {
    slug: 'windmill-maintenance-muppandal-aralvaimozhi',
    division: 'wind',
    navLabel: 'Muppandal & Aralvaimozhi Hub',
    metaTitle: 'Windmill Maintenance in Muppandal, Aralvaimozhi, Kayathar & Surandai',
    metaDescription:
      'Headquartered in Aralvaimozhi (Muppandal wind belt) since 1999: 500+ WTGs serviced (225 kW–5 MW). COAMC/AOMC, gearbox overhaul, MCR crane team, E-Lab PCB & 24x7 breakdown across Kayathar, Kovilpatti & Surandai.',
    keywords: [
      'windmill maintenance Muppandal',
      'windmill maintenance Aralvaimozhi',
      'wind turbine service Kayathar',
      'windmill repair Surandai Tenkasi',
      'windmill service Kovilpatti Radhapuram',
      'WTG O&M South Tamil Nadu',
      'wind turbine gearbox repair Muppandal',
      'windmill crane services Aralvaimozhi',
      'Muppandal wind farm maintenance company',
    ],
    eyebrow: 'South Tamil Nadu Wind Belt Hub',
    h1: 'Windmill Maintenance in Muppandal, Aralvaimozhi, Kayathar & Surandai',
    intro:
      'Headquartered directly in Aralvaimozhi inside the Muppandal wind corridor since 1999, Henel Engineers Pvt. Ltd. delivers rapid 24x7 WTG breakdown support, COAMC/AOMC contracts, gearbox overhauls (225 kW–5 MW), E-Lab PCB repairs, blade care, and dedicated MCR crane services across Muppandal, Aralvaimozhi, Kayathar, Kovilpatti, Surandai (Tenkasi), Vallioor, and Radhapuram.',
    alsoKnownAs: ['Muppandal wind farm O&M', 'Aralvaimozhi WTG service hub', 'Kayathar & Surandai windmill maintenance', 'முப்பந்தல் ஆரல்வாய்மொழி காற்றாலை பராமரிப்பு'],
    heroImage: '/assets/images/windmill/nacelle-erection-2.jpg',
    heroAlt: 'Henel Engineers technicians servicing a wind turbine in the Muppandal Aralvaimozhi wind belt',
    highlights: [
      { value: 'HQ', label: 'Aralvaimozhi (Muppandal Pass)' },
      { value: '500+', label: 'WTGs serviced (225 kW–5 MW)' },
      { value: '24x7', label: 'South TN breakdown response' },
      { value: 'In-House', label: 'Crane team & MCR support' },
    ],
    offers: [
      'Aralvaimozhi & Muppandal Pass 24x7 WTG breakdown teams',
      'Kayathar & Kovilpatti wind farm COAMC / AOMC contracts',
      'Surandai & Shencottah Pass (Tenkasi) gearbox & blade repair',
      'Vallioor, Panagudi & Radhapuram MCR crane & generator rewinding',
      'Multi-brand support: Vestas, NEG Micon, Suzlon, Gamesa, Enercon & ReGen',
    ],
    sections: [
      {
        heading: 'Direct presence in India’s largest wind pass — Muppandal & Aralvaimozhi',
        paragraphs: [
          'Located at Kamaraj Nagar, Aralvaimozhi (629301) right beside the Muppandal wind belt, our technicians, service vehicles, spares sourcing, and heavy crane crew reach turbines across Kanyakumari, Tirunelveli, Thoothukudi, and Tenkasi districts faster than outstation contractors — cutting critical peak-season generation loss.',
        ],
        bullets: [
          'Muppandal, Aralvaimozhi, Thovalai & Panagudi wind corridor',
          'Kayathar, Kovilpatti & Ottapidaram wind farms (Thoothukudi)',
          'Surandai, Tenkasi, Alangulam & Shencottah Pass wind belt',
          'Vallioor, Radhapuram & Nanguneri wind farm clusters (Tirunelveli)',
        ],
      },
      {
        heading: 'Complete services for South Tamil Nadu wind farms (225 kW – 5 MW)',
        paragraphs: [
          'Whether you own a single legacy 225 kW / 750 kW turbine in Muppandal or a multi-megawatt 2 MW–5 MW wind farm near Kayathar or Surandai, Henel Engineers handles COAMC/AOMC contracts, gearbox overhauls, MCR crane replacements, single-blade removal, in-nacelle generator rewinding, hydraulic servicing, and E-Lab PCB repair.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where is Henel Engineers located in the Muppandal wind belt?',
        answer:
          'Our Registered Office and wind operations headquarters is at No.8, 1104 J/64, Kamaraj Nagar, Aralvaimozhi, Kanyakumari District, Tamil Nadu — 629301, directly inside the Muppandal wind corridor.',
      },
      {
        question: 'Do you cover Kayathar, Surandai, Kovilpatti, and Radhapuram wind farms?',
        answer:
          'Yes. Our Aralvaimozhi field teams and dedicated crane crew regularly service turbines across Muppandal, Aralvaimozhi, Panagudi, Vallioor, Radhapuram, Kayathar, Kovilpatti, and Surandai (Tenkasi).',
      },
      { question: 'How do I call your Muppandal / Aralvaimozhi breakdown team?', answer: QUOTE_ANSWER },
    ],
    related: ['windmill-maintenance-udumalpet-palladam-coimbatore', 'wind-turbine-major-component-replacement', 'wind-turbine-gearbox-repair', 'multi-brand-wtg-models-serviced'],
    areaServed: ['Tamil Nadu', 'India'],
    serviceType: 'Windmill Maintenance in Muppandal and South Tamil Nadu',
  },
  {
    slug: 'windmill-maintenance-udumalpet-palladam-coimbatore',
    division: 'wind',
    navLabel: 'Udumalpet & Palladam Hub',
    metaTitle: 'Windmill Maintenance in Udumalpet, Gudimangalam, Palladam & Dharapuram',
    metaDescription:
      'Multi-brand WTG O&M (225 kW–5 MW) across Udumalpet, Gudimangalam, Palladam, Dharapuram, Pollachi & Kambam: COAMC/AOMC, gearbox overhaul, MCR crane team, blade repair & E-Lab PCB. 500+ WTGs serviced.',
    keywords: [
      'windmill maintenance Udumalpet',
      'windmill maintenance Gudimangalam',
      'windmill maintenance Palladam',
      'wind turbine service Dharapuram',
      'windmill O&M Coimbatore Tiruppur',
      'wind turbine gearbox repair Udumalpet Palladam',
      'windmill crane services Gudimangalam',
      'WTG service Pollachi Sulur Kambam',
    ],
    eyebrow: 'West Tamil Nadu Wind Belt Hub',
    h1: 'Windmill Maintenance in Udumalpet, Gudimangalam, Palladam & Dharapuram',
    intro:
      'Henel Engineers Pvt. Ltd. serves wind farms across the Coimbatore–Tiruppur–Theni wind corridor — delivering COAMC/AOMC contracts, gearbox repair & overhaul (225 kW–5 MW), dedicated MCR crane services, blade patching, generator rewinding, and E-Lab PCB support across Udumalpet, Gudimangalam, Palladam, Dharapuram, Pollachi, Sulur, and Kambam.',
    alsoKnownAs: ['Udumalpet & Gudimangalam WTG service', 'Palladam & Dharapuram windmill O&M', 'Coimbatore–Tiruppur wind belt maintenance', 'உடுமலைப்பேட்டை பல்லடம் காற்றாலை பராமரிப்பு'],
    heroImage: '/assets/images/windmill/gearbox-repair.jpg',
    heroAlt: 'Wind turbine gearbox and crane servicing for Tamil Nadu wind farms',
    highlights: [
      { value: 'West TN', label: 'Udumalpet–Palladam corridor' },
      { value: '500+', label: 'WTGs serviced (225 kW–5 MW)' },
      { value: 'In-House', label: 'MCR crane & rigging team' },
      { value: '24x7', label: 'Breakdown support' },
    ],
    offers: [
      'Udumalpet & Gudimangalam wind farm COAMC / AOMC contracts',
      'Palladam, Sultanpet & Sulur gearbox & generator rewinding',
      'Dharapuram & Kangeyam MCR crane & single-blade removal',
      'Pollachi & Kambam (Theni) 24x7 breakdown & E-Lab PCB repair',
      'Multi-brand WTG support: Vestas, NEG Micon, Suzlon, Gamesa, Enercon & ReGen',
    ],
    sections: [
      {
        heading: 'Dedicated support across the Coimbatore–Tiruppur–Theni wind corridor',
        paragraphs: [
          'The Palghat Gap and Kambam Valley corridors power hundreds of industrial captive and IPP wind turbines across Tiruppur, Coimbatore, and Theni districts. Henel Engineers brings 25+ years of Tamil Nadu wind experience (500+ WTGs serviced) directly to your turbines for planned maintenance and emergency breakdowns.',
        ],
        bullets: [
          'Udumalpet & Gudimangalam wind farm belt (Tiruppur)',
          'Palladam, Sultanpet & Sulur wind corridor (Tiruppur / Coimbatore)',
          'Dharapuram, Kangeyam & Kundadam wind farms',
          'Pollachi, Kinathukadavu & Kambam / Theni wind pass',
        ],
      },
      {
        heading: 'Full mechanical, electrical, blade & crane capabilities (225 kW – 5 MW)',
        paragraphs: [
          'From Vestas 225 kW and NEG Micon 750 kW/1.65 MW machines to Suzlon, Gamesa / Siemens Gamesa, Enercon, ReGen, and modern 3 MW–5 MW WTGs, our engineers handle gearbox overhauls, MCR crane exchanges, blade lightning-damage repairs, hydraulic & pitch servicing, E-Lab PCB testing, and spare parts supply.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Henel Engineers service windmills in Udumalpet, Gudimangalam, and Palladam?',
        answer:
          'Yes. Our multi-brand field teams and dedicated MCR crane crew serve wind farms across Udumalpet, Gudimangalam, Palladam, Dharapuram, Pollachi, Sulur, and Kambam (Theni).',
      },
      {
        question: 'Can you handle both gearbox overhauls and crane MCR lifts in the Tiruppur–Coimbatore belt?',
        answer:
          'Yes. We handle in-tower gearbox repairs as well as complete MCR crane de-installation, overhaul, and refitting for 225 kW to 5 MW turbines.',
      },
      { question: 'How do I request WTG service in Udumalpet or Palladam?', answer: QUOTE_ANSWER },
    ],
    related: ['windmill-maintenance-muppandal-aralvaimozhi', 'wind-turbine-major-component-replacement', 'wind-turbine-gearbox-repair', 'multi-brand-wtg-models-serviced'],
    areaServed: ['Tamil Nadu', 'India'],
    serviceType: 'Windmill Maintenance in Udumalpet and Palladam',
  },
  // ───────────────────────────── Solar energy ─────────────────────────────
  {
    slug: 'rooftop-solar-installation',
    division: 'solar',
    navLabel: 'Rooftop Solar Installation',
    metaTitle: 'Rooftop Solar for Homes & Businesses',
    metaDescription:
      'Rooftop solar for homes, shops, offices and factories in India: survey, design, installation and commissioning, with lightning protection and earthing.',
    keywords: [
      'rooftop solar installation',
      'solar panel installation for home',
      'home solar system',
      'solar power system for home',
      'residential solar installation',
      'rooftop solar Tamil Nadu',
      'solar panel installation Kanyakumari',
      'solar panel installation Nagercoil',
      'solar installers near me',
      'solar panel fitting',
      'rooftop solar company',
      'PM Surya Ghar rooftop solar',
    ],
    eyebrow: 'Solar Energy Division',
    h1: 'Rooftop Solar Panel Installation',
    intro:
      'Henel Engineers Pvt. Ltd. installs rooftop solar panel systems for homes, shops, offices and factories across India — from site survey and system design to installation and commissioning — backed by more than 25 years of engineering experience in power, lightning protection and earthing.',
    alsoKnownAs: ['rooftop solar system','solar rooftop','सोलर पैनल (solar panel)','சோலார் பேனல் (solar panel)'],
    heroImage: SOLAR_IMAGES.installer,
    heroAlt: 'Installer placing a solar panel on a house roof under a clear blue sky (representative image)',
    highlights: [
      { value: 'Since 1999', label: 'Engineering experience' },
      { value: 'Survey → Commission', label: 'End-to-end installation' },
      { value: 'Built-in', label: 'Lightning protection & earthing' },
      { value: 'After-sales', label: 'Maintenance & servicing' },
    ],
    offers: [
      'Site survey & shadow assessment',
      'System sizing & design',
      'Panel mounting structure installation',
      'Solar panel & inverter installation',
      'Earthing & lightning protection',
      'Commissioning & handover',
      'Maintenance & servicing',
    ],
    sections: [
      {
        heading: 'Why go solar on your rooftop?',
        paragraphs: [
          'A rooftop solar system turns unused roof space into a source of electricity for your home or business. Tamil Nadu receives abundant sunshine for much of the year, which makes rooftop solar a practical way to reduce electricity bills and dependence on the grid while producing clean, renewable energy.',
        ],
      },
      {
        heading: 'How we install your rooftop solar system',
        paragraphs: ['Every installation follows a clear, engineered process:'],
        bullets: [
          'Site survey — roof condition, orientation, available area and shading',
          'System design — sizing the system to your electricity use and roof space',
          'Mounting structure — secure installation on RCC, sheet or tiled roofs',
          'Panel and inverter installation with safe, neat cabling',
          'Earthing and lightning protection for the array and equipment',
          'Testing, commissioning and handover, with guidance on monitoring',
        ],
      },
      {
        heading: 'Choosing the right type of solar system',
        paragraphs: [
          'An on-grid (grid-tied) system feeds the grid and is the most common choice where supply is reliable. An off-grid system works with batteries and suits locations without a dependable grid connection. A hybrid system combines grid connection with battery backup. We assess your site and needs and recommend the configuration that fits.',
        ],
        table: {
          caption: 'Comparison of rooftop solar system types',
          headers: ['System Type', 'Grid Connection', 'Battery Backup', 'Best Suited For'],
          rows: [
            ['On-Grid (Grid-Tied)', 'Yes', 'No', 'Homes & businesses with reliable grid power'],
            ['Hybrid', 'Yes', 'Yes', 'Bill savings plus backup during power cuts'],
            ['Off-Grid', 'No', 'Yes', 'Remote farms & sites without grid supply'],
          ],
        },
      },
      {
        heading: 'Protection built in — from lightning protection specialists',
        paragraphs: [
          'Solar panels are usually the most exposed part of a building. Unlike many installers, Henel Engineers has a dedicated lightning protection division and is an authorised TOPBAS supplier, so every rooftop system can be designed with proper earthing, lightning protection and surge protection from day one.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Henel Engineers install solar panels?',
        answer:
          'Yes. Henel Engineers installs rooftop solar panel systems for homes, shops, offices and factories in India, from site survey and design through installation, commissioning and ongoing servicing.',
      },
      {
        question: 'How much roof space does a solar system need?',
        answer:
          'It depends on the system size and the panels used. During the site survey we measure the shade-free roof area and size the system to fit your roof and electricity use.',
      },
      {
        question: 'Is there a government subsidy for rooftop solar in India?',
        answer:
          'Central government schemes such as PM Surya Ghar: Muft Bijli Yojana provide financial assistance for eligible residential rooftop solar systems. Eligibility and amounts can change, so check the official scheme portal for current details.',
      },
      {
        question: 'Do solar panels need lightning protection?',
        answer:
          'Rooftop solar panels are often the most exposed part of a building, so lightning protection, earthing and surge protection are strongly recommended. Henel Engineers designs these into its solar installations.',
      },
      { question: 'How do I get a rooftop solar quote?', answer: QUOTE_ANSWER },
    ],
    related: ['solar-panel-maintenance', 'commercial-solar-power-plant', 'solar-lightning-protection-earthing', 'renewable-energy-services'],
    areaServed: SOLAR_AREAS,
    serviceType: 'Rooftop Solar Panel Installation',
  },
  {
    slug: 'commercial-solar-power-plant',
    division: 'solar',
    navLabel: 'Commercial & Industrial Solar',
    metaTitle: 'Commercial & Industrial Solar Power Plants',
    metaDescription:
      'Solar power plants for factories, warehouses and open land in India: design, installation, earthing and lightning protection. Est. 1999.',
    keywords: [
      'commercial solar installation',
      'industrial solar installation',
      'solar power plant installation',
      'solar plant for factory',
      'ground mounted solar plant',
      'commercial rooftop solar',
      'solar EPC Tamil Nadu',
      'solar power plant Tamil Nadu',
      'solar installation company',
      'solar for warehouse',
    ],
    eyebrow: 'Solar Energy Division',
    h1: 'Commercial & Industrial Solar Installation',
    intro:
      'Henel Engineers Pvt. Ltd. installs solar power systems for factories, warehouses, commercial buildings and open land across India — engineered for high output, safe operation and long life, with earthing and lightning protection designed in.',
    heroImage: SOLAR_IMAGES.industrialRoof,
    heroAlt: 'Rows of solar panels installed on a large industrial sheet roof (representative image)',
    highlights: [
      { value: 'Rooftop & ground', label: 'Mounted solar systems' },
      { value: 'Since 1999', label: 'Industrial engineering' },
      { value: 'TOPBAS', label: 'Authorised lightning protection' },
      { value: '30+', label: 'Active O&M contracts (wind)' },
    ],
    offers: [
      'Feasibility & site assessment',
      'Plant design & layout',
      'Rooftop and ground-mounted structures',
      'Panel, inverter & cabling installation',
      'Plant earthing & lightning protection',
      'Surge protection',
      'Operation & maintenance',
    ],
    sections: [
      {
        heading: 'Solar for businesses and industry',
        paragraphs: [
          'Factories, warehouses and commercial buildings often have large roofs and high daytime power use — an excellent match for solar. A well-designed solar plant can reduce operating costs and help businesses meet sustainability goals.',
        ],
      },
      {
        heading: 'Engineering that comes from industrial experience',
        paragraphs: [
          'Henel Engineers has worked with industrial and commercial clients since 1999, and our wind energy division manages 30+ active Comprehensive Maintenance Contracts for power-generating assets. We bring the same discipline — careful design, safe installation and responsive maintenance — to commercial and industrial solar.',
        ],
        bullets: [
          'Rooftop systems on RCC and metal sheet roofs',
          'Ground-mounted solar on open land',
          'Plant-level earthing, lightning protection and surge protection',
          'Operation & maintenance after commissioning',
        ],
      },
      {
        heading: 'Protecting a large solar investment',
        paragraphs: [
          'Large solar plants cover a wide area and connect to sensitive inverters and electronics. Our lightning protection division designs air terminals, earthing and surge protection for the whole plant, so a single storm does not undo years of savings.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Henel Engineers install commercial and industrial solar plants?',
        answer:
          'Yes. Henel Engineers installs rooftop and ground-mounted solar power systems for factories, warehouses, commercial buildings and open land in India.',
      },
      {
        question: 'Can solar be installed on a metal sheet roof?',
        answer:
          'Yes. Solar panels can be mounted on metal sheet roofs with suitable mounting structures. We assess the roof condition and structure during the site survey.',
      },
      {
        question: 'Do you provide maintenance after installation?',
        answer:
          'Yes. Henel Engineers provides solar panel maintenance and servicing, including cleaning, inspection and troubleshooting, to keep the plant performing.',
      },
      { question: 'How do I get a commercial solar quote?', answer: QUOTE_ANSWER },
    ],
    related: ['rooftop-solar-installation', 'solar-panel-maintenance', 'solar-lightning-protection-earthing', 'surge-protection-device'],
    areaServed: SOLAR_AREAS,
    serviceType: 'Commercial and Industrial Solar Installation',
  },
  {
    slug: 'solar-panel-maintenance',
    division: 'solar',
    navLabel: 'Solar Panel Maintenance & Service',
    metaTitle: 'Solar Panel Maintenance & Cleaning',
    metaDescription:
      'Solar panel cleaning, inspection, troubleshooting and repair for home, commercial and industrial systems in India. Call +91 94432 82312.',
    keywords: [
      'solar panel maintenance',
      'solar panel cleaning',
      'solar panel service',
      'solar panel repair',
      'solar O&M services',
      'solar plant maintenance',
      'solar system troubleshooting',
      'solar panel cleaning near me',
      'solar AMC',
      'solar panel service Tamil Nadu',
    ],
    eyebrow: 'Solar Energy Division',
    h1: 'Solar Panel Maintenance & Service',
    intro:
      'Dust, bird droppings, loose connections and weather all reduce what a solar system produces. Henel Engineers Pvt. Ltd. keeps home, commercial and industrial solar systems in India performing with cleaning, inspection, maintenance and troubleshooting.',
    heroImage: SOLAR_IMAGES.hardHat,
    heroAlt: 'White safety helmet resting on blue solar panels during maintenance (representative image)',
    highlights: [
      { value: 'Cleaning', label: 'Restore lost output' },
      { value: 'Inspection', label: 'Panels, cabling & structures' },
      { value: 'Earthing', label: 'Testing & upkeep' },
      { value: '25+ yrs', label: 'O&M experience in energy' },
    ],
    offers: [
      'Solar panel cleaning',
      'Visual & electrical inspection',
      'Cable, connector & junction checks',
      'Mounting structure inspection',
      'Earthing & lightning protection checks',
      'Troubleshooting & repair',
      'Maintenance contracts',
    ],
    sections: [
      {
        heading: 'Why solar panels need regular maintenance',
        paragraphs: [
          'Solar panels have no moving parts, but they are not maintenance-free. Dust and dirt block sunlight and cut generation, especially in dry, dusty conditions. Loose or corroded connections, damaged cables and faulty earthing can reduce output or create safety risks. Regular maintenance protects both performance and your investment.',
        ],
      },
      {
        heading: 'What our solar maintenance includes',
        paragraphs: [],
        bullets: [
          'Panel cleaning to restore generation',
          'Visual inspection for cracks, hot spots and damage',
          'Checks on cables, connectors and junction boxes',
          'Mounting structure and fastener inspection',
          'Earthing, lightning protection and surge protection checks',
          'Troubleshooting when generation drops',
        ],
      },
      {
        heading: 'Maintenance experience from the energy sector',
        paragraphs: [
          'Henel Engineers has more than 25 years of operation and maintenance experience in the wind energy sector, with 30+ active maintenance contracts. We bring the same preventive approach to solar: find problems early, fix them quickly and keep the system generating.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How often should solar panels be cleaned?',
        answer:
          'It depends on local dust, pollution and rainfall. In dusty conditions panels may need cleaning frequently; after rain, less often. A drop in generation is a common sign that cleaning is due.',
      },
      {
        question: 'Why has my solar generation dropped?',
        answer:
          'Common causes include dirty panels, new shading, loose or damaged connections, and equipment faults. Henel Engineers inspects and troubleshoots solar systems to find and fix the cause.',
      },
      {
        question: 'Do you service solar systems installed by other companies?',
        answer:
          'Contact Henel Engineers with details of your system and we will advise on inspection and maintenance.',
      },
      { question: 'How do I book solar panel maintenance?', answer: QUOTE_ANSWER },
    ],
    related: ['rooftop-solar-installation', 'commercial-solar-power-plant', 'solar-lightning-protection-earthing', 'earthing-system'],
    areaServed: SOLAR_AREAS,
    serviceType: 'Solar Panel Maintenance and Service',
  },
  {
    slug: 'rooftop-windmill-installation',
    division: 'wind',
    navLabel: 'Rooftop Windmills',
    metaTitle: 'Rooftop Windmill & Home Wind Turbine India',
    metaDescription:
      'Rooftop windmill and small wind turbine installation for homes, commercial roofs, coastal sites & solar+wind hybrid systems across India. 25+ yrs wind engineering. +91 94432 82312.',
    keywords: [
      'rooftop windmill',
      'rooftop wind turbine',
      'rooftop wind turbine India',
      'rooftop wind turbine manufacturers in India',
      'wind turbine for home',
      'wind turbine installation for home',
      'wind turbine for home in Kerala',
      'wind turbine for home installation near me',
      'windmill installation at home',
      'small wind turbine India',
      'rooftop windmill Tamil Nadu',
      'hybrid solar and wind turbine for home',
    ],
    eyebrow: 'Wind Energy Division · New Offering',
    h1: 'Rooftop Windmill & Small Wind Turbine Installation in India',
    intro:
      'Henel Engineers Pvt. Ltd. brings 25+ years of utility-scale wind turbine experience to rooftop windmills and small wind turbines for homes, commercial buildings, farms, coastal properties, and solar+wind hybrid setups across India — engineered with structural mounting, earthing, and lightning protection built in.',
    alsoKnownAs: ['rooftop wind turbine', 'small wind turbine for home', 'hybrid solar wind system', 'வீட்டு கூரை காற்றாலை', 'रूफ़टॉप पवनचक्की'],
    heroImage: '/assets/images/stock/wind-turbines-golden-hour.webp',
    heroAlt: 'Wind turbines generating clean power at sunset',
    highlights: [
      { value: '25+ yrs', label: 'Wind engineering heritage' },
      { value: 'Hybrid', label: 'Pairs with rooftop solar' },
      { value: 'Built-In', label: 'Earthing & lightning protection' },
      { value: 'Pan-India', label: 'Site feasibility & consultation' },
    ],
    offers: [
      'Rooftop wind-speed & site feasibility assessment',
      'Residential & commercial rooftop windmill consultation',
      'Hybrid solar + rooftop wind system planning',
      'Structural roof-mount, vibration-isolation & electrical integration',
      'Dedicated lightning protection, chemical earthing & Type 1+2 SPD',
      'Ongoing preventive maintenance & technical support',
    ],
    sections: [
      {
        heading: 'Where rooftop windmills work best in India',
        paragraphs: [
          'Unlike solar panels, a rooftop wind turbine can generate electricity day and night — including during monsoon winds, cloudy days, and evening coastal breezes. Performance depends directly on clean, unobstructed wind flow at your roof height.',
          'Rooftop windmills are best suited to open coastal zones, windy passes (such as Kanyakumari, Muppandal, Tirunelveli, Thoothukudi, and Coimbatore), Kerala hilltops and coastal belts, high-rise commercial terraces, institutional campuses, and agricultural estates with minimal surrounding obstructions.',
        ],
        bullets: [
          'Coastal homes, villas, resorts & beachfront properties',
          'Commercial buildings, warehouses & institutions in wind corridors',
          'Farms, estates & off-grid hilltop properties',
          'Rooftop solar owners adding wind for night-time & monsoon generation',
        ],
      },
      {
        heading: 'Rooftop windmill vs. rooftop solar vs. hybrid wind + solar',
        paragraphs: [
          'For most Indian properties, rooftop wind works even better alongside rooftop solar as a hybrid system: solar generates peak power on bright afternoons, while wind covers evenings, night-time breezes, and overcast monsoon months.',
        ],
        table: {
          caption: 'Comparison of rooftop windmill, rooftop solar, and hybrid systems',
          headers: ['Option', 'When It Generates', 'Ideal Site Condition', 'Best Suited For'],
          rows: [
            ['Rooftop Windmill', 'Day & night whenever wind blows', 'Open coastal, hilltop, or wind-corridor roof', 'Windy locations needing 24-hour generation'],
            ['Rooftop Solar', 'Daytime sunlight hours', 'Unshaded south-facing roof anywhere in India', 'Homes & businesses reducing daytime electricity bills'],
            ['Hybrid Wind + Solar', 'Daytime sun + evening/monsoon wind', 'Windy roof with open sky exposure', 'Maximum year-round self-generation & battery backup'],
          ],
        },
      },
      {
        heading: 'Engineering checks before installing a rooftop wind turbine',
        paragraphs: [
          'Safe rooftop wind installation requires real mechanical and electrical engineering — not just bolting a mast to a terrace. Drawing on 25+ years in wind energy and lightning protection, Henel Engineers evaluates every critical detail before recommending a unit:',
        ],
        bullets: [
          'Local wind exposure, prevailing direction & nearby building/tree turbulence',
          'Roof slab load capacity, mast anchoring & vibration-damping mounts',
          'Controller, inverter, battery or grid-tie integration matching your load',
          'Dedicated lightning arrester, chemical earthing & surge protection (SPD) for exposed roof masts',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a rooftop windmill be installed on a house in Tamil Nadu or Kerala?',
        answer:
          'Yes, provided the roof has steady, unobstructed wind exposure and a structurally suitable RCC slab or mounting frame. Coastal areas, hilltops, and wind corridors in Tamil Nadu and Kerala are especially good candidates. Henel Engineers assesses your site before recommending a system.',
      },
      {
        question: 'Can I combine a rooftop wind turbine with my existing rooftop solar panels?',
        answer:
          'Yes. Hybrid solar + rooftop wind systems complement each other well because wind can generate during evenings, nights, and cloudy monsoon weather when solar output drops. Our engineers can advise on hybrid inverter, battery, and protection compatibility.',
      },
      {
        question: 'Does a rooftop windmill need lightning protection and earthing?',
        answer:
          'Yes. A wind turbine mast is typically the highest conductive point on a roof. Proper chemical earthing, surge protection (SPD), and coordinated lightning protection are essential to protect the turbine controller, inverter, and building wiring.',
      },
      {
        question: 'How do I book a rooftop windmill feasibility check or early enquiry?',
        answer:
          'Share your city/district, roof type (RCC terrace, shed, or open land), and approximate monthly electricity usage by calling +91 94432 82312, messaging us on WhatsApp, or using the quick quote form on this page.',
      },
    ],
    related: ['rooftop-solar-installation', 'windmill-maintenance-contract', 'solar-lightning-protection-earthing', 'renewable-energy-services'],
    areaServed: WIND_AREAS,
    serviceType: 'Rooftop Windmill and Small Wind Turbine Installation',
  },
];

export function getLandingPage(slug: string) {
  return landingPages.find((p) => p.slug === slug);
}

export const lightningLandingPages = landingPages.filter((p) => p.division === 'lightning');
export const windLandingPages = landingPages.filter((p) => p.division === 'wind');
const SOLAR_ORDER = ['rooftop-solar-installation', 'commercial-solar-power-plant', 'solar-panel-maintenance', 'solar-lightning-protection-earthing'];
export const solarLandingPages = SOLAR_ORDER.map((slug) => landingPages.find((p) => p.slug === slug)!).filter(Boolean);
export const renewableLandingPages = landingPages.filter((p) => p.division === 'renewable');
