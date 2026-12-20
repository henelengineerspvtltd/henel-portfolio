import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import ScrollReveal from '@/app/components/ScrollReveal';
import type { Locale } from '@/i18n/config';
import { t, tr } from '@/i18n/translate';

const stats = [
  { icon: 'turbine', value: '500+', label: 'WTGs Serviced Across India' },
  { icon: 'CalendarIcon', value: '225 kW–5 MW', label: 'Multi-Brand WTG Capacity' },
  { icon: 'DocumentCheckIcon', value: '30+', label: 'Active COAMC / CMC Contracts' },
  { icon: 'ClockIcon', value: '24x7', label: 'Breakdown & Crane Team' },
];

function StatIcon({ icon }: { icon: string }) {
  if (icon === 'turbine') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" style={{ color: '#2D7A2D' }}>
        <circle cx="12" cy="12" r="1.4" fill="currentColor" />
        <path d="M12 12 L12 3.5 C14 3.5 15 5.5 14.3 7.3 Z" fill="currentColor" />
        <path d="M12 12 L19.5 15.5 C18.7 17.3 16.3 17.7 15.1 16 Z" fill="currentColor" />
        <path d="M12 12 L6 17.5 C4.7 16.1 5.1 13.7 7 13 Z" fill="currentColor" />
        <path d="M12 12 L12 21" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  return <Icon name={icon as 'CalendarIcon'} size={20} variant="outline" style={{ color: '#2D7A2D' }} />;
}

export default function WindmillExperience({ locale = 'en' }: { locale?: Locale }) {
  const _ = (text: string) => t(locale, text);
  return (
    <section className="py-16 bg-background" aria-label={_("Windmill maintenance experience")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-10">
          <ScrollReveal>
            <span className="section-label-green">{_("Our Experience")}</span>
            <h2 className="text-section-heading font-800 text-foreground mt-2 mb-5">
              {_("25+ Years of Experience in Wind Energy")}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {_("Henel Engineers is an experienced wind energy service provider specializing in Wind Turbine Generator (WTG) operation, maintenance, breakdown services and technical support.")}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {_("With 25+ years of experience and 500+ WTGs serviced from 225 kW up to 5 MW across Vestas, Vestas RRB, NEG Micon (NM 48/750, NM 82/1650), Suzlon (S33–S120), Gamesa / Siemens Gamesa (G58–G97), Enercon / Wind World, ReGen Vensys, Nordex, and GE, our team combines mechanical, electrical, blade, E-Lab electronics, and dedicated heavy crane specialists under one roof.")}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {_("Today, we manage 30+ active COAMC / AOMC (Comprehensive & Annual Maintenance Contracts) and execute Major Component Replacements (MCR) with our own crane team across Tamil Nadu and pan-India wind belts.")}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={1}>
            <div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-muted">
              <AppImage
                src="/assets/images/windmill/nacelle-erection-2.jpg"
                alt={_("Technician servicing a wind turbine hub and components on site")}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={2}>
          <div className="bg-card border border-border rounded-xl grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border overflow-hidden">
            {tr(stats, locale).map((s) => (
              <div key={s.label} className="p-6 flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: 'rgba(45,122,45,0.1)' }}
                >
                  <StatIcon icon={s.icon} />
                </div>
                <div>
                  <p className="text-lg font-800 text-foreground leading-none">{s.value}</p>
                  <p className="text-xs text-muted-foreground leading-tight mt-1">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
