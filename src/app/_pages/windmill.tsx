import React from 'react';
import type { Metadata } from 'next';
import Link from '@/components/LocaleLink';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import FAQSection from '@/components/FAQSection';
import Icon from '@/components/ui/AppIcon';
import WindmillHero from '@/app/(en)/windmill/components/WindmillHero';
import WindmillExperience from '@/app/(en)/windmill/components/WindmillExperience';
import WindmillCapabilities from '@/app/(en)/windmill/components/WindmillCapabilities';
import WindmillGallery from '@/app/(en)/windmill/components/WindmillGallery';
import WindmillCoverage from '@/app/(en)/windmill/components/WindmillCoverage';
import WindmillWhyChooseUs from '@/app/(en)/windmill/components/WindmillWhyChooseUs';
import WindmillFinalCTA from '@/app/(en)/windmill/components/WindmillFinalCTA';
import GoogleReviews from '@/app/components/GoogleReviews';
import { serviceSchema, webPageSchema, WINDMILL_SERVICE_OFFERS } from '@/lib/structured-data';
import { windmillPageFaqs } from '@/lib/faqs';
import type { Locale } from '@/i18n/config';
import { t } from '@/i18n/translate';
import { localizeMetadata } from '@/i18n/metadata';
import { localizePath } from '@/i18n/config';

const METADATA: Metadata = {
  title: 'Windmill & Wind Turbine Maintenance',
  description:
    'Windmill operation and maintenance, gearbox repair, blade patching, generator rewinding and 24x7 breakdown support across India. Call +91 94432 82312.',
  keywords: [
    'windmill maintenance Tamil Nadu',
    'wind turbine operation and maintenance India',
    'WTG O&M services',
    'wind turbine gearbox repair',
    'wind turbine blade repair',
    'generator rewinding wind turbine',
    'windmill spare parts supplier',
    'windmill erection services',
    'wind turbine breakdown service 24x7',
    'windmill CMC contract',
    'Vestas RRB maintenance',
    'windmill maintenance Karnataka',
    'Muppandal Aralvaimozhi windmill service',
  ],
  alternates: {
    canonical: '/windmill',
  },
  openGraph: {
    title: 'Windmill & Wind Turbine Maintenance across India | Henel Engineers',
    description:
      'Windmill operation & maintenance, gearbox repair, blade patching, generator rewinding, hydraulic servicing and 24x7 breakdown support across India.',
    url: '/windmill',
    images: [
      {
        url: '/assets/images/windmill/hero-green-hills.jpg',
        width: 1200,
        height: 630,
        alt: 'Wind turbines on green rolling hills under a blue sky',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Windmill & Wind Turbine Maintenance across India | Henel Engineers',
    description:
      'Windmill operation & maintenance, gearbox repair, blade patching, generator rewinding and 24x7 breakdown support across India.',
    images: ['/assets/images/windmill/hero-green-hills.jpg'],
  },
};

export function windmillMetadata(locale: Locale): Metadata {
  return localizeMetadata(METADATA, '/windmill', locale);
}


export default function WindmillPage({ locale = 'en' }: { locale?: Locale }) {
  const _ = (text: string) => t(locale, text);
  return (
    <>
      <Header />
      <main>
        <WindmillHero locale={locale} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <Breadcrumbs locale={locale} items={[{ name: 'Windmill Maintenance', href: '/windmill' }]} />
        </div>
        <WindmillExperience locale={locale} />
        <WindmillCapabilities locale={locale} />
        <WindmillGallery locale={locale} />
        <WindmillCoverage locale={locale} />
        <WindmillWhyChooseUs locale={locale} />

        {/* Cross-links to key windmill resources and Lightning Protection division */}
        <section className="py-14 bg-background border-t border-border" aria-label={_("Related service")}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm text-muted-foreground mb-5">
              {_("Explore our dedicated windmill services, multi-brand WTG models (225 kW–5 MW), and Tamil Nadu wind-belt hubs.")}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href="/wind-turbine-major-component-replacement" className="btn-outline-dark inline-flex">
                {_("MCR & Heavy Crane Team")}
                <Icon name="ArrowRightIcon" size={16} variant="outline" />
              </Link>
              <Link href="/wind-turbine-electronics-lab-pcb-repair" className="btn-outline-dark inline-flex">
                {_("Electronics Lab (E-Lab & PCB)")}
                <Icon name="ArrowRightIcon" size={16} variant="outline" />
              </Link>
              <Link href="/multi-brand-wtg-models-serviced" className="btn-outline-dark inline-flex">
                {_("WTG Models (225 kW–5 MW)")}
                <Icon name="ArrowRightIcon" size={16} variant="outline" />
              </Link>
              <Link href="/windmill-maintenance-muppandal-aralvaimozhi" className="btn-outline-dark inline-flex">
                {_("Muppandal & Aralvaimozhi Hub")}
                <Icon name="ArrowRightIcon" size={16} variant="outline" />
              </Link>
              <Link href="/windmill-maintenance-udumalpet-palladam-coimbatore" className="btn-outline-dark inline-flex">
                {_("Udumalpet & Palladam Hub")}
                <Icon name="ArrowRightIcon" size={16} variant="outline" />
              </Link>
              <Link href="/windmill-spare-parts" className="btn-outline-dark inline-flex">
                {_("Windmill Spare Parts Supply")}
                <Icon name="ArrowRightIcon" size={16} variant="outline" />
              </Link>
              <Link href="/rooftop-windmill-installation" className="btn-outline-dark inline-flex">
                {_("Rooftop Windmills (Home & Commercial)")}
                <Icon name="ArrowRightIcon" size={16} variant="outline" />
              </Link>
              <Link href="/guides/wind-turbine-gearbox-repair-or-replace" className="btn-outline-dark inline-flex">
                {_("Gearbox Repair vs Replace Guide")}
                <Icon name="ArrowRightIcon" size={16} variant="outline" />
              </Link>
              <Link href="/guides/wind-turbine-gearbox-and-generator-maintenance-checklist" className="btn-outline-dark inline-flex">
                {_("WTG Maintenance Checklist Guide")}
                <Icon name="ArrowRightIcon" size={16} variant="outline" />
              </Link>
              <Link href="/lightning-protection" className="btn-outline-dark inline-flex">
                {_("View Lightning Protection & Earthing Services")}
                <Icon name="ArrowRightIcon" size={16} variant="outline" />
              </Link>
            </div>
          </div>
        </section>

        <GoogleReviews locale={locale} source="windmill" />

        <FAQSection locale={locale}
          heading="Windmill Maintenance FAQs"
          subheading="Common questions about windmill operation, maintenance and breakdown support across India."
          items={windmillPageFaqs}
        />

        <WindmillFinalCTA locale={locale} />
      </main>
      <Footer locale={locale} />

      <JsonLd
        data={[serviceSchema({
          name: _('Windmill Operation & Maintenance Services'),
          serviceType: 'Wind Turbine Operation and Maintenance',
          description: _(
            'Windmill operation and maintenance, gearbox repair, blade patching, generator and transformer rewinding, hydraulic servicing, erection and 24x7 breakdown support across India.'),
          areaServed: ['India'],
          url: localizePath('/windmill', locale),
          offers: WINDMILL_SERVICE_OFFERS,
          image: '/assets/images/windmill/hero-green-hills.jpg',
        }),
        webPageSchema({
          path: '/windmill',
          locale,
          name: _('Windmill Operation & Maintenance Services — India'),
          description: _(
            'Windmill operation & maintenance, gearbox repair, blade patching, generator rewinding, hydraulic servicing and 24x7 breakdown support across India.'),
          image: '/assets/images/windmill/hero-green-hills.jpg',
          about: ['Wind turbine maintenance', 'Windmill operation and maintenance', 'Gearbox repair', 'Blade repair'],
        })]}
      />
    </>
  );
}
