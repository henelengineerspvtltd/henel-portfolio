import React from 'react';
import AppImage from '@/components/ui/AppImage';
import ScrollReveal from '@/app/components/ScrollReveal';
import type { Locale } from '@/i18n/config';
import { t, tr } from '@/i18n/translate';

const projects = [
  {
    src: '/assets/images/lightning-protection/work/install-1.jpg',
    alt: 'Lightning arrester installed on a rooftop mast above a temple building',
    title: 'Temple Rooftop ESE Mast',
    scope: 'Elevated air terminal & down-conductor routing without spoiling heritage masonry.',
  },
  {
    src: '/assets/images/lightning-protection/work/install-new-2.jpg',
    alt: 'Lightning arrester mast installed on a building under construction',
    title: 'Commercial Building Under Construction',
    scope: 'Pre-completion rooftop lightning mast & dedicated earthing layout.',
  },
  {
    src: '/assets/images/lightning-protection/work/install-new-3.jpg',
    alt: 'Lightning arrester mast installed on a residential building rooftop with solar panels',
    title: 'Residential Solar + Lightning Protection',
    scope: 'Non-shading elevated mast protecting rooftop solar panels & home electricals.',
  },
  {
    src: '/assets/images/lightning-protection/work/install-new-4.jpg',
    alt: 'Technician installing a lightning arrester mast on a building rooftop',
    title: 'On-Site Mast & Parapet Anchoring',
    scope: 'Precision mast alignment & mechanical clamping by Henel field technicians.',
  },
  {
    src: '/assets/images/lightning-protection/work/install-5.jpg',
    alt: 'Lightning arrester mast installed on a building under construction',
    title: 'Multi-Storey Structural Protection',
    scope: 'High-point interception mast protecting concrete terrace & lift room.',
  },
  {
    src: '/assets/images/lightning-protection/work/install-6.jpg',
    alt: 'Technicians installing a lightning arrester on a church steeple',
    title: 'Church Steeple High-Altitude Rigging',
    scope: 'Tall spire lightning arrester installation & safe external down-conductor run.',
  },
];

export default function LightningGallery({ locale = 'en' }: { locale?: Locale }) {
  const _ = (text: string) => t(locale, text);
  return (
    <section className="py-16 bg-card border-t border-border" aria-label={_("Our work in the field")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-10">
          <span className="section-label">{_("Field Installations")}</span>
          <h2 className="text-section-heading font-800 text-foreground mt-2">
            {_("Our Work in the Field")}
          </h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-2xl mx-auto">
            {_("Real lightning protection installations carried out by Henel Engineers across temples, churches, commercial buildings, and solar rooftops.")}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tr(projects, locale).map((p, i) => (
            <ScrollReveal key={p.src} delay={(i % 3) as 0 | 1 | 2}>
              <figure className="bg-background border border-border rounded-xl overflow-hidden h-full flex flex-col group">
                <div className="relative overflow-hidden aspect-[4/3] bg-muted">
                  <AppImage
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-4 flex-1 flex flex-col">
                  <h3 className="text-sm font-800 text-foreground mb-1">{p.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{p.scope}</p>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
