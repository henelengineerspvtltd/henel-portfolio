import React from 'react';
import type { Metadata } from 'next';
import Link from '@/components/LocaleLink';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import FAQSection from '@/components/FAQSection';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import HomeCTA from '@/app/components/HomeCTA';
import QuickQuoteCard from '@/components/QuickQuoteCard';
import { guides, getGuide, guideHref } from '@/lib/guides';
import { articleSchema, webPageSchema } from '@/lib/structured-data';
import type { Locale } from '@/i18n/config';
import { alternatesFor, HTML_LANG, OG_LOCALE } from '@/i18n/config';
import { t, tr } from '@/i18n/translate';
import { withNativeKeywords } from '@/i18n/keywords';
import { getSeoOverride } from '@/i18n/seo';

export function guideStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export function guideMetadata(slug: string, locale: Locale): Metadata {
  const gEn = getGuide(slug);
  if (!gEn) return {};
  const g = tr(gEn, locale);
  const path = guideHref(gEn.slug);
  const seo = getSeoOverride(path, locale);
  const title = seo?.title ?? g.metaTitle;
  const description = seo?.description ?? g.metaDescription;
  const alternates = alternatesFor(path, locale);
  return withNativeKeywords({
    title,
    description,
    alternates,
    openGraph: {
      type: 'article',
      title: `${title} | Henel Engineers`,
      description,
      url: alternates.canonical,
      locale: OG_LOCALE[locale],
      publishedTime: gEn.datePublished,
      modifiedTime: gEn.dateModified,
      images: [{ url: gEn.image, alt: g.imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Henel Engineers`,
      description,
      images: [gEn.image],
    },
  }, `/guides/${slug}`, locale);
}

const formatDate = (d: string, locale: Locale) =>
  new Date(d).toLocaleDateString(HTML_LANG[locale], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function GuidePage({ slug, locale }: { slug: string; locale: Locale }) {
  const _ = (text: string) => t(locale, text);
  const gEn = getGuide(slug);
  if (!gEn) notFound();
  const g = tr(gEn, locale);
  const seo = getSeoOverride(guideHref(gEn.slug), locale);
  const h1 = seo?.h1 ?? g.h1;
  const seoDesc = seo?.description ?? g.metaDescription;

  const others = tr(guides.filter((o) => o.slug !== gEn.slug), locale);

  return (
    <>
      <Header />
      <main>
        <section className="bg-primary pt-28 pb-12 md:pb-16" aria-label={_('Guide header')}>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              locale={locale}
              items={[
                { name: 'Guides', href: '/guides' },
                { name: gEn.h1, href: guideHref(gEn.slug) },
              ]}
              light
              className="mb-6"
            />
            <span className="inline-block text-xs font-800 uppercase tracking-widest text-white/60 mb-3">
              {t(locale, '{category} guide', { category: g.category })}
            </span>
            <h1 className="text-3xl md:text-5xl font-800 text-white mb-5 leading-tight">{h1}</h1>
            <p className="text-base md:text-lg text-white/80 leading-relaxed">{g.intro}</p>
            <p className="text-xs text-white/50 mt-6">
              {_('By Henel Engineers Pvt. Ltd.')} · {_('Updated')}{' '}
              <time dateTime={gEn.dateModified}>{formatDate(gEn.dateModified, locale)}</time>
            </p>
          </div>
        </section>

        <article className="py-12 md:py-16 bg-background">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <aside className="bg-card border border-border rounded-xl p-6 mb-10" aria-label={_('Key points')}>
              <h2 className="text-base font-800 text-foreground mb-3">{_('Key points')}</h2>
              <ul className="space-y-2">
                {g.keyPoints.map((k) => (
                  <li key={k} className="flex gap-2 text-sm text-foreground leading-relaxed">
                    <Icon name="CheckCircleIcon" size={18} variant="solid" className="flex-shrink-0 mt-0.5" style={{ color: '#2D7A2D' }} />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </aside>

            <figure className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-10">
              <AppImage src={gEn.image} alt={g.imageAlt} fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
            </figure>

            {g.sections.map((s) => (
              <section key={s.heading} className="mb-9">
                <h2 className="text-2xl font-800 text-foreground mb-3 leading-snug">{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="text-base text-foreground/85 leading-relaxed mb-4">
                    {p}
                  </p>
                ))}
                {s.bullets && (
                  <ul className="list-disc pl-5 space-y-2 text-base text-foreground/85 leading-relaxed">
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {s.table && (
                  <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-card">
                    <table className="w-full text-left border-collapse text-sm">
                      {s.table.caption && (
                        <caption className="px-4 py-3 text-left text-xs font-700 uppercase tracking-wider text-muted-foreground border-b border-border bg-muted/40">
                          {s.table.caption}
                        </caption>
                      )}
                      <thead>
                        <tr className="border-b border-border bg-muted/30">
                          {s.table.headers.map((h) => (
                            <th key={h} scope="col" className="px-4 py-3 font-800 text-foreground">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {s.table.rows.map((row, ri) => (
                          <tr key={ri} className="hover:bg-muted/20">
                            {row.map((cell, ci) => (
                              <td key={ci} className={`px-4 py-3 text-foreground/85 ${ci === 0 ? 'font-700 text-foreground' : ''}`}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            <div className="my-10">
              <QuickQuoteCard
                topic={g.category}
                requirementType={`${gEn.category} — ${gEn.h1}`}
                accent={gEn.category === 'Wind Energy' ? '#2D7A2D' : gEn.category === 'Solar Energy' ? '#B45309' : '#CC0000'}
              />
            </div>

            <nav className="border-t border-border pt-8 mt-4" aria-label={_('Related services')}>
              <h2 className="text-lg font-800 text-foreground mb-4">{_('Related services and products')}</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {gEn.related.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      className="group flex items-center justify-between gap-3 bg-card border border-border rounded-lg px-4 py-3 text-sm text-foreground hover:underline"
                    >
                      {_(r.title)}
                      <Icon name="ArrowRightIcon" size={16} variant="outline" className="flex-shrink-0 text-muted-foreground" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </article>

        <FAQSection locale={locale} heading="Questions about this topic" items={gEn.faqs} className="bg-card border-t border-border" />

        <section className="py-12 bg-background border-t border-border" aria-label={_('More guides')}>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-lg font-800 text-foreground mb-4">{_('More guides')}</h2>
            <ul className="space-y-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={guideHref(o.slug)} className="text-sm text-foreground hover:underline inline-flex items-center gap-2">
                    <Icon name="DocumentTextIcon" size={16} variant="outline" className="text-muted-foreground" />
                    {o.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <HomeCTA locale={locale} />
      </main>
      <Footer locale={locale} />

      <JsonLd
        data={[
          webPageSchema({ path: guideHref(gEn.slug), locale, name: h1, description: seoDesc, image: gEn.image }),
          articleSchema({
            path: guideHref(gEn.slug),
            locale,
            headline: h1,
            description: seoDesc,
            image: gEn.image,
            datePublished: gEn.datePublished,
            dateModified: gEn.dateModified,
            section: g.category,
          }),
        ]}
      />
    </>
  );
}
