import React from 'react';
import type { Metadata } from 'next';
import Link from '@/components/LocaleLink';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import FAQSection from '@/components/FAQSection';
import Icon from '@/components/ui/AppIcon';
import LightningHero from '@/app/(en)/lightning-protection/components/LightningHero';
import LightningServices from '@/app/(en)/lightning-protection/components/LightningServices';
import TopbasSection from '@/app/(en)/lightning-protection/components/TopbasSection';
import LightningGallery from '@/app/(en)/lightning-protection/components/LightningGallery';
import HomeCTA from '@/app/components/HomeCTA';
import { serviceSchema, webPageSchema, LIGHTNING_SERVICE_OFFERS } from '@/lib/structured-data';
import { lightningPageFaqs } from '@/lib/faqs';
import { guides, guideHref } from '@/lib/guides';
import GoogleReviews from '@/app/components/GoogleReviews';
import type { Locale } from '@/i18n/config';
import { t, tr } from '@/i18n/translate';
import { localizeMetadata } from '@/i18n/metadata';
import { localizePath } from '@/i18n/config';

const METADATA: Metadata = {
  title: 'Lightning Protection & ESE Arresters India',
  description:
    'Complete lightning protection across India: TOPBAS SIRIUS and UMBRAECO ESE arresters, earth rods, earthing compound and SPDs. Call +91 94432 82312.',
  keywords: [
    'ESE lightning arrester',
    'TOPBAS SIRIUS ESE lightning arrester',
    'UMBRAECO ESE lightning arrester',
    'NF C 17-102 lightning arrester',
    'lightning protection system Tamil Nadu',
    'lightning arrester installation Kanyakumari',
    'copper bonded earth rod',
    'GI earth rod',
    'CARBOMAXX earthing compound',
    'FRP earth pit cover',
    'Type 1 + 2 surge protection device',
    'earthing contractor Tamil Nadu',
  ],
  alternates: {
    canonical: '/lightning-protection',
  },
  openGraph: {
    title: 'Lightning Protection Systems, ESE Arresters & Earthing in India | Henel Engineers',
    description:
      'Supply and installation of ESE lightning arresters, earthing systems and surge protection devices for industrial, commercial and infrastructure projects across India. TOPBAS authorised supplier.',
    url: '/lightning-protection',
    images: [
      {
        url: '/assets/images/lightning-protection/hero-storm.jpg',
        width: 1200,
        height: 630,
        alt: 'Lightning protection system installed on a rooftop during a storm',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lightning Protection Systems, ESE Arresters & Earthing in India | Henel Engineers',
    description:
      'ESE lightning arresters, earthing systems and surge protection devices — supplied and installed across India by an authorised TOPBAS supplier.',
    images: ['/assets/images/lightning-protection/hero-storm.jpg'],
  },
};

export function lightningProtectionMetadata(locale: Locale): Metadata {
  return localizeMetadata(METADATA, '/lightning-protection', locale);
}

export default function LightningProtectionPage({ locale = 'en' }: { locale?: Locale }) {
  const _ = (text: string) => t(locale, text);
  const lpGuides = tr(
    guides.filter((g) => g.category === 'Lightning Protection' || g.category === 'Earthing'),
    locale
  );
  return (
    <>
      <Header />
      <main>
        <LightningHero locale={locale} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <Breadcrumbs locale={locale} items={[{ name: 'Lightning Protection', href: '/lightning-protection' }]} />
        </div>
        <LightningServices locale={locale} />
        <TopbasSection locale={locale} />
        <LightningGallery locale={locale} />

        {/* Technical guides + cross-link to Wind Energy division */}
        <section className="py-14 bg-background border-t border-border" aria-label={_("Helpful guides")}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <span className="section-label">{_("Buyer Guides")}</span>
              <h2 className="text-2xl font-800 text-foreground mt-2">
                {_("Lightning Protection & Earthing Guides")}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
              {lpGuides.map((g) => (
                <Link
                  key={g.slug}
                  href={guideHref(g.slug)}
                  className="group bg-card border border-border rounded-xl p-5 card-hover flex flex-col"
                >
                  <span className="text-[11px] font-800 uppercase tracking-widest mb-1.5" style={{ color: '#CC0000' }}>
                    {g.category}
                  </span>
                  <h3 className="text-sm font-800 text-foreground leading-snug mb-2 group-hover:underline">
                    {g.h1}
                  </h3>
                  <span className="mt-auto text-xs font-700 inline-flex items-center gap-1" style={{ color: '#CC0000' }}>
                    {_("Read the guide")}
                    <Icon name="ArrowRightIcon" size={14} variant="outline" className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-4">
                {_("Also looking for windmill operation and maintenance services?")}
              </p>
              <Link href="/windmill" className="btn-outline-dark inline-flex">
                {_("View Windmill & Wind Turbine Maintenance Services")}
                <Icon name="ArrowRightIcon" size={16} variant="outline" />
              </Link>
            </div>
          </div>
        </section>

        <GoogleReviews locale={locale} source="lightning" />

        <FAQSection locale={locale}
          heading="Lightning Protection FAQs"
          subheading="Common questions about ESE lightning arresters, earthing and surge protection in India."
          items={lightningPageFaqs}
          footer={
            <Link href="/faq#lightning-protection" className="btn-outline-dark inline-flex">
              {_("More Lightning Protection & Earthing FAQs")}
              <Icon name="ArrowRightIcon" size={16} variant="outline" />
            </Link>
          }
        />

        <HomeCTA locale={locale} />
      </main>
      <Footer locale={locale} />

      <JsonLd
        data={[serviceSchema({
          name: _('Lightning Protection & Earthing Services'),
          serviceType: 'Lightning Protection System Installation',
          description: _(
            'Supply, design and installation of ESE lightning arresters, earthing systems and surge protection devices for industrial, commercial and infrastructure projects in India.'),
          areaServed: ['India'],
          url: localizePath('/lightning-protection', locale),
          offers: LIGHTNING_SERVICE_OFFERS,
          image: '/assets/images/lightning-protection/hero-storm.jpg',
        }),
        webPageSchema({
          path: '/lightning-protection',
          locale,
          name: _('Lightning Protection & Lightning Arrester Services in India'),
          description: _(
            'ESE lightning arresters, earthing systems and surge protection devices supplied and installed across India by an authorised TOPBAS supplier.'),
          image: '/assets/images/lightning-protection/hero-storm.jpg',
          about: ['ESE lightning arrester', 'Lightning protection system', 'Earthing', 'Surge protection device'],
        })]}
      />
    </>
  );
}
