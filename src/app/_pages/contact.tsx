import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import ContactForm from '@/app/(en)/contact/components/ContactForm';
import { CONTACT_FORM_STRINGS } from '@/app/(en)/contact/components/contact-form-strings';
import ContactInfo from '@/app/(en)/contact/components/ContactInfo';
import ScrollReveal from '@/app/components/ScrollReveal';
import FAQSection from '@/components/FAQSection';
import { localBusinessSchema, webPageSchema } from '@/lib/structured-data';
import { contactFaqs } from '@/lib/faqs';
import type { Locale } from '@/i18n/config';
import { t } from '@/i18n/translate';
import { localizeMetadata } from '@/i18n/metadata';
import { getSeoOverride } from '@/i18n/seo';

const METADATA: Metadata = {
  title: 'Contact Us — Lightning & Windmill Quotes',
  description:
    'Contact Henel Engineers for lightning protection, earthing, solar and windmill maintenance across India. Call +91 94432 82312 or +91 94436 92711.',
  keywords: [
    'contact Henel Engineers',
    'lightning arrester quote',
    'earthing contractor contact',
    'windmill maintenance quote',
    'solar installation enquiry',
    'Henel Engineers Aralvaimozhi',
    'Henel Engineers Marthandam',
  ],
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Henel Engineers Pvt. Ltd. — Lightning Protection & Windmill Maintenance',
    description:
      'Reach our team for lightning protection systems, ESE air terminals, earthing solutions, or windmill operation and maintenance services across India.',
    url: '/contact',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Henel Engineers Pvt. Ltd.',
    description: 'Reach our team for lightning protection, earthing, solar and windmill maintenance across India.',
  },
};

export function contactMetadata(locale: Locale): Metadata {
  return localizeMetadata(METADATA, '/contact', locale);
}

export default function ContactPage({ locale = 'en' }: { locale?: Locale }) {
  const _ = (text: string) => t(locale, text);
  return (
    <>
      <Header />
      <main>
        {/* Page Hero */}
        <section className="pt-28 pb-14 bg-primary" aria-label={_("Contact page header")}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs locale={locale} items={[{ name: 'Contact', href: '/contact' }]} light className="mb-6" />
            <ScrollReveal>
              <span className="inline-block text-xs font-800 uppercase tracking-widest text-primary-foreground/50 mb-3">
                {_("Get in Touch")}
              </span>
              <h1 className="text-4xl sm:text-5xl font-800 text-primary-foreground mb-4 leading-tight">
                {getSeoOverride('/contact', locale)?.h1 ?? _("Let's Discuss Your Project")}
              </h1>
              <p className="text-base text-primary-foreground/65 leading-relaxed max-w-xl">
                {_("Reach our team for enquiries about lightning protection systems, ESE air terminals, earthing solutions, surge protection, or windmill operation and maintenance services across India.")}
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Contact Grid */}
        <section className="py-16 bg-background" aria-label={_("Contact details and form")}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Info column */}
              <div className="lg:col-span-1">
                <ContactInfo locale={locale} />
              </div>
              {/* Form column */}
              <div className="lg:col-span-2">
                <ScrollReveal>
                  <ContactForm strings={Object.fromEntries(CONTACT_FORM_STRINGS.map((k) => [k, t(locale, k)]))} />
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Office Location Maps */}
        <section className="py-14 bg-card border-t border-border" aria-label={_("Location map")}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              <ScrollReveal className="flex flex-col h-full">
                <h2 className="text-base font-800 text-foreground mb-2">{_("Main Office Location")}</h2>
                <p className="text-sm text-muted-foreground mb-4 min-h-[2.5rem]">
                  {_("Aralvaimozhi, Kanyakumari District, Tamil Nadu — 629 301")}
                </p>
                <div className="w-full h-72 sm:h-80 rounded-xl overflow-hidden border border-border bg-muted">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3948.4761694688113!2d77.5294929758539!3d8.255308900618028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b04f5d838dd7421%3A0x33ab7343e4968c37!2sHenel%20Engineers%20Pvt%20Ltd%20%7C%20Windmill%20operation%20and%20maintenance%20service!5e0!3m2!1sen!2sin!4v1798208195764!5m2!1sen!2sin"
                    title={_("Henel Engineers Registered Office — Aralvaimozhi on Google Maps")}
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-muted-foreground font-600">
                    {_("Mon – Sat · 9:00 AM – 6:00 PM")}
                  </span>
                  <a
                    href="https://maps.app.goo.gl/eG8yo7BKjg6gK9xe8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-dark text-xs"
                  >
                    {_("Open in Google Maps")}
                  </a>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={1} className="flex flex-col h-full">
                <h2 className="text-base font-800 text-foreground mb-2">{_("Branch Office Location")}</h2>
                <p className="text-sm text-muted-foreground mb-4 min-h-[2.5rem]">
                  {_("Kalluthotti - Marthandam Rd, Marthandam, Unnamalaikadai, Tamil Nadu — 629 165")}
                </p>
                <div className="w-full h-72 sm:h-80 rounded-xl overflow-hidden border border-border bg-muted">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3948.018448789102!2d77.23404427585419!3d8.30096219995831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0455006aafd44d%3A0x54a1f16848f08abe!2sHenel%20Engineers%20(Pvt)%20Ltd%20%7C%20lightning%20arrester%20and%20earthing%20systems!5e0!3m2!1sen!2sin!4v1798208143517!5m2!1sen!2sin"
                    title={_("Henel Engineers Branch Office — Marthandam on Google Maps")}
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-muted-foreground font-600">
                    {_("Mon – Sat · 9:00 AM – 6:00 PM")}
                  </span>
                  <a
                    href="https://maps.app.goo.gl/2whf2eEDufEqSfZw9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-dark text-xs"
                  >
                    {_("Open in Google Maps")}
                  </a>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <FAQSection locale={locale}
          heading="Contact FAQs"
          subheading="How to reach Henel Engineers and where we work."
          items={contactFaqs}
        />
      </main>
      <Footer locale={locale} />

      <JsonLd
        data={[
          localBusinessSchema(locale),
          webPageSchema({
            path: '/contact',
            locale,
            type: 'ContactPage',
            name: _('Contact Henel Engineers Pvt. Ltd.'),
            description: _(
              'Phone, WhatsApp, email, office addresses and quote request form for lightning protection and windmill maintenance across India.'),
          }),
        ]}
      />
    </>
  );
}
