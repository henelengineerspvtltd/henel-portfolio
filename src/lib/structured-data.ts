/**
 * Structured data (JSON-LD) generators for Henel Engineers Pvt. Ltd.
 *
 * IMPORTANT: Only real, site-verified facts are encoded here (registered
 * office, branch office, phone numbers, email, founding date, CIN, directors,
 * services actually listed on the site). Do not add certifications, review
 * ratings, social profiles, or locations that are not already published
 * elsewhere on this site.
 */

import { HTML_LANG, localizePath, type Locale } from '@/i18n/config';

export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.henelengineers.com').replace(/\/+$/, '');

export const COMPANY_NAME = 'Henel Engineers Pvt. Ltd.';
export const COMPANY_PHONE_1 = '+919443282312';
export const COMPANY_PHONE_2 = '+919443692711';
export const COMPANY_EMAIL = 'henelkkla@gmail.com';
export const COMPANY_WHATSAPP = 'https://wa.me/919443282312';
export const COMPANY_CIN = 'U45207TN1999PTC043025';
export const COMPANY_SLOGAN = 'Engineering Solutions in Lightning Protection & Wind Energy';

/** Official social profiles, shown in the footer. */
export const SOCIAL_PROFILES = {
  instagram: 'https://www.instagram.com/henelengineerspvtltd/',
  // Share link from the Facebook app: it opens the page in a browser but is not the
  // canonical page URL, so it is left out of sameAs until the real page URL is known.
  facebook: 'https://www.facebook.com/share/14tzwVtc7Yg/',
};

/** Profiles that identify the same company, for Organization / LocalBusiness `sameAs`. */
export const SAME_AS = [
  SOCIAL_PROFILES.instagram,
  'https://maps.app.goo.gl/eG8yo7BKjg6gK9xe8',
  'https://maps.app.goo.gl/2whf2eEDufEqSfZw9',
];

export const ORG_ID = `${SITE_URL}/#organization`;
export const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const BRANCH_BUSINESS_ID = `${SITE_URL}/#branch-marthandam`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const ORG_DESC: Record<Locale, string> = {
  en: 'Henel Engineers Pvt. Ltd. supplies and installs lightning protection systems, ESE arresters, earthing solutions and surge protection, installs and services solar panel systems, and provides windmill operation and maintenance services across India.',
  ta: 'ஹெனல் இன்ஜினியர்ஸ் பிரைவேட் லிமிடெட் (1999 முதல்) இந்தியா முழுவதும் TOPBAS ESE இடிதாங்கி, கெமிக்கல் எர்த்திங், சர்ஜ் பாதுகாப்பு, சோலார் பேனல் நிறுவல் மற்றும் 24x7 காற்றாலை இயக்கம் & பராமரிப்பு சேவைகளை வழங்குகிறது.',
  hi: 'हेनेल इंजीनियर्स प्रा. लि. (स्थापना 1999) पूरे भारत में TOPBAS ESE तड़ित चालक (लाइटनिंग अरेस्टर), केमिकल अर्थिंग, सर्ज प्रोटेक्शन, सोलर पैनल इंस्टॉलेशन और 24x7 पवनचक्की संचालन व रखरखाव सेवाएँ प्रदान करती है।',
};

const LOCAL_DESC: Record<Locale, string> = {
  en: 'Lightning protection systems, ESE lightning arresters, earthing, surge protection, solar panel installation and windmill operation & maintenance services across India. Est. 1999.',
  ta: 'கன்னியாகுமரி மாவட்டம் ஆரல்வாய்மொழி மற்றும் மார்த்தாண்டம் அலுவலகங்களிலிருந்து 1999 முதல் இடிதாங்கி, எர்த்திங், SPD, சோலார் மற்றும் காற்றாலை பராமரிப்பு சேவைகள்.',
  hi: 'कन्याकुमारी ज़िले के आरलवाइमोझी व मार्तांडम कार्यालयों से 1999 से लाइटनिंग अरेस्टर, अर्थिंग, SPD, सोलर पैनल इंस्टॉलेशन और पवनचक्की रखरखाव सेवाएँ।',
};

const OPENING_HOURS = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '18:00',
  },
];

/** Builds an absolute URL from a site-relative path. */
export function absoluteUrl(path = '/') {
  if (path.startsWith('http')) return path;
  return `${SITE_URL}${path === '/' ? '' : path}`;
}

const REGISTERED_OFFICE = {
  '@type': 'PostalAddress',
  streetAddress: 'No.8, 1104 J/64, Kamaraj Nagar, Aralvaimozhi',
  addressLocality: 'Aralvaimozhi',
  addressRegion: 'Tamil Nadu',
  postalCode: '629301',
  addressCountry: 'IN',
};

const BRANCH_OFFICE = {
  '@type': 'PostalAddress',
  streetAddress: 'Kalluthotti - Marthandam Rd, Unnamalaikadai',
  addressLocality: 'Marthandam',
  addressRegion: 'Tamil Nadu',
  postalCode: '629165',
  addressCountry: 'IN',
};

/** Topics the company works in — helps search engines and AI assistants understand expertise. */
const KNOWS_ABOUT = [
  'Lightning protection system',
  'Early Streamer Emission (ESE) lightning arrester',
  'Conventional lightning arrester',
  'Earthing system',
  'Copper bonded earth rod',
  'GI earth rod',
  'Earthing compound',
  'Earth pit chamber',
  'Surge protection device (SPD)',
  'NF C 17-102',
  'Wind turbine operation and maintenance',
  'Wind turbine COAMC and AOMC contracts (225 kW to 5 MW)',
  'Wind turbine Major Component Replacement (MCR) and heavy crane services',
  'Single-blade removal and rotor lifting',
  'Windmill gearbox repair and workshop overhaul',
  'Wind turbine blade repair',
  'Generator and transformer rewinding',
  'Wind turbine hydraulic servicing',
  'Wind turbine electronics lab (E-Lab), PCB, control card and SCR thyristor repair',
  'Windmill erection and installation',
  'Rooftop windmill and small wind turbine installation',
  'Hybrid solar and rooftop wind power systems',
  'Windmill spare parts',
  'Multi-brand WTG service (Vestas, Vestas RRB, NEG Micon, Suzlon, Gamesa, Siemens Gamesa, Enercon, ReGen, Nordex, GE)',
  'Solar panel installation',
  'Rooftop solar',
  'Solar power plant installation',
  'Solar panel maintenance',
];

export const LIGHTNING_SERVICE_OFFERS = [
  'ESE Lightning Arresters / Air Terminals',
  'Surge Protection Devices (SPD)',
  'Earthing Solutions',
  'LPS Design & Engineering',
  'Lightning Protection Supply & Installation',
  'Industrial & Building Lightning Protection',
];

export const SOLAR_SERVICE_OFFERS = [
  'Rooftop Solar Panel Installation',
  'Commercial & Industrial Solar Installation',
  'Solar Panel Maintenance & Service',
  'Solar Lightning Protection & Earthing',
];

export const WINDMILL_SERVICE_OFFERS = [
  'Comprehensive (COAMC / CMC) & Annual (AOMC / AMC) WTG Maintenance (225 kW–5 MW)',
  'Major Component Replacement (MCR) & Dedicated Heavy Crane Services',
  'Gearbox Repair, Workshop Overhaul & In-Tower Servicing',
  'Blade Patching, Single-Blade Removal & Composite Repair',
  'Transformer & Generator Rewinding & Bearing Replacement',
  'Sleeve Ring & Slip Ring Replacement',
  'Hydraulic Unit, Pitch Cylinder & Brake Servicing',
  'Electronics Lab (E-Lab): Control Card, SCR Thyristor & PCB Repair',
  'Windmill Erection & Installation Works',
  'Rooftop Windmill & Small Wind Turbine Consultation and Installation',
  'Supply of All Types of Windmill Spare Parts',
  'Windmill Security Services',
  '24x7 Breakdown Support',
];

function offerCatalog(name: string, services: string[], url: string) {
  return {
    '@type': 'OfferCatalog',
    name,
    url: absoluteUrl(url),
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s },
    })),
  };
}

// Serves clients anywhere in India.
const AREA_SERVED = [{ '@type': 'Country', name: 'India' }];

/** Root Organization schema — shared across every page via the layout. */
export function organizationSchema(locale: Locale = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: COMPANY_NAME,
    legalName: COMPANY_NAME,
    alternateName: ['Henel Engineers', 'HENEL ENGINEERS PVT. LTD.', 'Henel Engineers Private Limited', 'ஹெனல் இன்ஜினியர்ஸ்', 'हेनेल इंजीनियर्स'],
    url: SITE_URL,
    sameAs: SAME_AS,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/assets/images/henel-logo.png`,
      width: 449,
      height: 183,
    },
    image: `${SITE_URL}/assets/images/henel-logo.png`,
    slogan: COMPANY_SLOGAN,
    foundingDate: '1999-08-17',
    foundingLocation: {
      '@type': 'Place',
      name: 'Aralvaimozhi, Kanyakumari District, Tamil Nadu, India',
    },
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'CIN',
      name: 'Corporate Identification Number (RoC-Chennai)',
      value: COMPANY_CIN,
    },
    email: COMPANY_EMAIL,
    telephone: COMPANY_PHONE_1,
    description: ORG_DESC[locale],
    address: [REGISTERED_OFFICE, BRANCH_OFFICE],
    areaServed: AREA_SERVED,
    knowsAbout: KNOWS_ABOUT,
    employee: [
      {
        '@type': 'Person',
        name: 'R. Rojore Rajesh',
        jobTitle: 'Director',
        image: `${SITE_URL}/assets/images/director-rajesh.jpg`,
      },
      {
        '@type': 'Person',
        name: 'Rajadhas',
        jobTitle: 'Director',
        image: `${SITE_URL}/assets/images/director-raajadhas.jpg`,
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Henel Engineers Products & Services',
      itemListElement: [
        offerCatalog('Lightning Protection & Earthing', LIGHTNING_SERVICE_OFFERS, '/lightning-protection'),
        offerCatalog('Windmill Operation & Maintenance', WINDMILL_SERVICE_OFFERS, '/windmill'),
        offerCatalog('Solar Energy', SOLAR_SERVICE_OFFERS, '/solar-panel-installation'),
      ],
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: COMPANY_PHONE_1,
        contactType: 'sales',
        areaServed: ['IN'],
        availableLanguage: ['en', 'ta', 'hi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: COMPANY_PHONE_2,
        contactType: 'customer service',
        areaServed: ['IN'],
        availableLanguage: ['en', 'ta', 'hi'],
      },
    ],
  };
}

/** WebSite schema — shared across every page via the layout. */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: COMPANY_NAME,
    alternateName: ['Henel Engineers', 'ஹெனல் இன்ஜினியர்ஸ்', 'हेनेल इंजीनियर्स'],
    url: SITE_URL,
    inLanguage: ['en-IN', 'ta-IN', 'hi-IN'],
    publisher: { '@id': ORG_ID },
  };
}

/** LocalBusiness schema for the registered office — used on the Home and Contact pages. */
export function localBusinessSchema(locale: Locale = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ElectricalContractor', 'ProfessionalService'],
    '@id': LOCAL_BUSINESS_ID,
    name: COMPANY_NAME,
    alternateName: ['Henel Engineers', 'ஹெனல் இன்ஜினியர்ஸ்', 'हेनेल इंजीनियर्स'],
    description: LOCAL_DESC[locale],
    image: `${SITE_URL}/assets/images/henel-logo.png`,
    logo: `${SITE_URL}/assets/images/henel-logo.png`,
    url: SITE_URL,
    sameAs: SAME_AS,
    parentOrganization: { '@id': ORG_ID },
    foundingDate: '1999-08-17',
    telephone: COMPANY_PHONE_1,
    email: COMPANY_EMAIL,
    priceRange: '$$',
    hasMap: 'https://maps.app.goo.gl/eG8yo7BKjg6gK9xe8',
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 8.2553,
      longitude: 77.5295,
    },
    openingHoursSpecification: OPENING_HOURS,
    address: REGISTERED_OFFICE,
    areaServed: AREA_SERVED,
    knowsAbout: KNOWS_ABOUT,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Henel Engineers Products & Services',
      itemListElement: [
        offerCatalog('Lightning Protection & Earthing', LIGHTNING_SERVICE_OFFERS, '/lightning-protection'),
        offerCatalog('Windmill Operation & Maintenance', WINDMILL_SERVICE_OFFERS, '/windmill'),
        offerCatalog('Solar Energy', SOLAR_SERVICE_OFFERS, '/solar-panel-installation'),
      ],
    },
    department: [
      {
        '@type': ['LocalBusiness', 'ElectricalContractor'],
        '@id': BRANCH_BUSINESS_ID,
        name: `${COMPANY_NAME} — Branch Office (Marthandam)`,
        description:
          'Lightning protection systems, TOPBAS ESE lightning arresters, earthing systems, surge protection devices and solar panel installation in Marthandam, Kanyakumari District and across India.',
        image: `${SITE_URL}/assets/images/henel-logo.png`,
        url: `${SITE_URL}/contact`,
        telephone: COMPANY_PHONE_2,
        email: COMPANY_EMAIL,
        priceRange: '$$',
        hasMap: 'https://maps.app.goo.gl/2whf2eEDufEqSfZw9',
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 8.301,
          longitude: 77.234,
        },
        openingHoursSpecification: OPENING_HOURS,
        areaServed: AREA_SERVED,
        address: BRANCH_OFFICE,
      },
    ],
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function faqPageSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/** Service schema — used for the two main service divisions. */
export function serviceSchema(opts: {
  name: string;
  description: string;
  areaServed?: string[];
  serviceType?: string;
  url: string;
  /** Individual services offered under this division (all must already be listed on the page). */
  offers?: string[];
  image?: string;
  /** Explicit schema.org places (e.g. a City); overrides `areaServed` when set. */
  areaServedPlaces?: Record<string, unknown>[];
}) {
  const url = absoluteUrl(opts.url);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    serviceType: opts.serviceType || opts.name,
    name: opts.name,
    description: opts.description,
    provider: {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: COMPANY_NAME,
      telephone: COMPANY_PHONE_1,
      url: SITE_URL,
    },
    areaServed: opts.areaServedPlaces || (opts.areaServed || ['India']).map((a) =>
      a === 'India'
        ? { '@type': 'Country', name: 'India' }
        : { '@type': 'State', name: a, containedInPlace: { '@type': 'Country', name: 'India' } }
    ),
    ...(opts.image ? { image: absoluteUrl(opts.image) } : {}),
    ...(opts.offers ? { hasOfferCatalog: offerCatalog(opts.name, opts.offers, opts.url) } : {}),
    url,
  };
}

/** Article schema for guide pages. Authored by company leadership and published by the company. */
export function articleSchema(opts: {
  path: string;
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified: string;
  section?: string;
  locale?: Locale;
}) {
  const locale = opts.locale || 'en';
  const url = absoluteUrl(localizePath(opts.path, locale));
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${url}#article`,
    headline: opts.headline,
    description: opts.description,
    image: absoluteUrl(opts.image),
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    inLanguage: HTML_LANG[locale],
    isAccessibleForFree: true,
    ...(opts.section ? { articleSection: opts.section } : {}),
    author: {
      '@type': 'Person',
      name: 'R. Rojore Rajesh',
      jobTitle: 'Director',
      worksFor: { '@id': ORG_ID },
      url: `${SITE_URL}/about`,
    },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: { '@id': `${url}#webpage` },
  };
}

/**
 * WebPage schema with `speakable` — tells search engines, voice assistants
 * and AI answer engines which parts of the page best summarise it.
 */
export function webPageSchema(opts: {
  path: string;
  name: string;
  description: string;
  type?: 'WebPage' | 'ContactPage' | 'AboutPage' | 'CollectionPage';
  image?: string;
  about?: string[];
  locale?: Locale;
}) {
  const locale = opts.locale || 'en';
  const url = absoluteUrl(localizePath(opts.path, locale));
  return {
    '@context': 'https://schema.org',
    '@type': opts.type || 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: HTML_LANG[locale],
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
    ...(opts.image
      ? { primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl(opts.image) } }
      : {}),
    ...(opts.about ? { about: opts.about.map((a) => ({ '@type': 'Thing', name: a })) } : {}),
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '#faq summary', '#faq details p'],
    },
  };
}
