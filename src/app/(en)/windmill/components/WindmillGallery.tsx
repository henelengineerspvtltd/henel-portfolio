import React from 'react';
import AppImage from '@/components/ui/AppImage';
import ScrollReveal from '@/app/components/ScrollReveal';
import type { Locale } from '@/i18n/config';
import { t, tr } from '@/i18n/translate';

const projects = [
  {
    src: '/assets/images/windmill/gallery-1.jpg',
    alt: 'Vestas RRB wind turbine nacelle being lifted by crane during erection',
    title: 'Vestas RRB Nacelle Lift & Erection',
    scope: 'Heavy crane rigging and precision nacelle seating onto tower flange.',
  },
  {
    src: '/assets/images/windmill/hub-maintenance.jpg',
    alt: 'Crane erecting a wind turbine nacelle onto a tower',
    title: 'Major Component Replacement (MCR)',
    scope: 'Controlled crane mobilization and drivetrain alignment at wind farm pad.',
  },
  {
    src: '/assets/images/windmill/gallery-3.jpg',
    alt: 'Crane erecting a wind turbine tower and rotor against a blue sky',
    title: 'Full Tower & Rotor Installation',
    scope: 'End-to-end tower erection, rotor mounting and commissioning checks.',
  },
  {
    src: '/assets/images/windmill/nacelle-erection-2.jpg',
    alt: 'Technician servicing a wind turbine hub on site',
    title: 'On-Site Hub & Drivetrain Servicing',
    scope: 'Hands-on mechanical inspection and preventive servicing by field engineers.',
  },
  {
    src: '/assets/images/windmill/gearbox-closeup.jpg',
    alt: 'Close-up of a wind turbine gearbox during servicing',
    title: 'Wind Turbine Gearbox Overhaul',
    scope: 'Bearing, shaft and gear-stage inspection for 225 kW–5 MW turbines.',
  },
  {
    src: '/assets/images/windmill/gallery-6.jpg',
    alt: 'Technicians rigging a wind turbine blade flange with lifting straps',
    title: 'Blade Flange Rigging & Handling',
    scope: 'Safe sling rigging for blade patching, single-blade removal and mounting.',
  },
  {
    src: '/assets/images/windmill/gallery-7.jpg',
    alt: 'Crane hook lifting a wind turbine component against a cloudy sky',
    title: 'In-House Crane & Rigging Operations',
    scope: 'Coordinated lifting plans reducing turbine crane-wait downtime.',
  },
  {
    src: '/assets/images/windmill/gallery-8.jpg',
    alt: 'Close-up of a wind turbine rotor and hub against a blue sky',
    title: 'Post-Service Rotor Inspection',
    scope: 'Final blade pitch, hub fastener and aerodynamic safety verification.',
  },
];

export default function WindmillGallery({ locale = 'en' }: { locale?: Locale }) {
  const _ = (text: string) => t(locale, text);
  return (
    <section className="py-16 bg-card border-t border-border" aria-label={_("Our work in the field")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-10">
          <span className="section-label-green">{_("Field Operations")}</span>
          <h2 className="text-section-heading font-800 text-foreground mt-2">
            {_("Our Work in the Field")}
          </h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-2xl mx-auto">
            {_("Real wind turbine erection, gearbox overhaul, blade rigging, and MCR crane operations executed by Henel Engineers.")}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tr(projects, locale).map((p, i) => (
            <ScrollReveal key={p.src} delay={(i % 4) as 0 | 1 | 2 | 3}>
              <figure className="bg-background border border-border rounded-xl overflow-hidden h-full flex flex-col group">
                <div className="relative overflow-hidden aspect-[4/3] bg-muted">
                  <AppImage
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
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
