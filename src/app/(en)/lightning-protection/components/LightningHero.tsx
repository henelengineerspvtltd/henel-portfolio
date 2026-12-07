import React from 'react';
import Link from '@/components/LocaleLink';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import type { Locale } from '@/i18n/config';
import { t } from '@/i18n/translate';
import { getSeoOverride } from '@/i18n/seo';

export default function LightningHero({ locale = 'en' }: { locale?: Locale }) {
  const _ = (text: string) => t(locale, text);
  const h1 = getSeoOverride('/lightning-protection', locale)?.h1 ?? _('Lightning Protection & Lightning Arrester Services Across India');
  return (
    <section
      className="relative min-h-[60vh] flex items-center overflow-hidden pt-20"
      aria-label={_("Lightning protection hero")}>
      
      <div className="absolute inset-0 z-0">
        <AppImage
          src="/assets/images/lightning-protection/hero-storm.jpg"
          alt={_("Lightning storm over a city with a lightning arrester on a rooftop")}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center" />
        
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <div
              className="w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: '#CC0000' }}>
              
              <Icon name="BoltIcon" size={18} variant="solid" className="text-white" />
            </div>
            <span className="text-xs font-800 uppercase tracking-widest text-white/60">
              {_("Lightning Protection Division")}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-800 text-white mb-4 leading-tight">
            {h1}
          </h1>
          <p className="text-lg text-white/75 leading-relaxed mb-8">
            {_("Henel Engineers supplies and installs comprehensive lightning protection systems — from ESE air terminals to full earthing networks — for industrial, commercial, and infrastructure projects across India.")}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">
              {_("Request a Quote")}
              <Icon name="ArrowRightIcon" size={16} variant="outline" />
            </Link>
            <a href="tel:+919443282312" className="btn-outline-dark" style={{ borderColor: 'rgba(255,255,255,0.35)', color: '#FFFFFF' }}>
              <Icon name="PhoneIcon" size={16} variant="solid" />
              +91 94432 82312
            </a>
            <a href="tel:+919443692711" className="btn-outline-dark" style={{ borderColor: 'rgba(255,255,255,0.35)', color: '#FFFFFF' }}>
              <Icon name="PhoneIcon" size={16} variant="solid" />
              +91 94436 92711
            </a>
          </div>
        </div>
      </div>
    </section>);

}