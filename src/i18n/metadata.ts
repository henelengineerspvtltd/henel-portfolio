import 'server-only';
import type { Metadata } from 'next';
import { alternatesFor, OG_LOCALE, type Locale } from './config';
import { t } from './translate';
import { withNativeKeywords } from './keywords';
import { getSeoOverride } from './seo';

type Title = Metadata['title'];

function translateTitle(title: Title, locale: Locale): Title {
  if (!title) return title;
  if (typeof title === 'string') return t(locale, title);
  if ('absolute' in title && title.absolute) return { ...title, absolute: t(locale, title.absolute) };
  return title;
}

/**
 * Turns a page's English metadata into the metadata for one locale: applies any
 * hand-crafted SEO override (bilingual title/description for Tamil & Hindi, CTR-optimised
 * copy for English), canonical URL, hreflang alternates, Open Graph locale and keywords.
 */
export function localizeMetadata(meta: Metadata, path: string, locale: Locale): Metadata {
  const alternates = alternatesFor(path, locale);
  const seo = getSeoOverride(path, locale);
  const tx = (s: unknown) => (typeof s === 'string' ? t(locale, s) : s);
  const og = meta.openGraph;
  const tw = meta.twitter;
  const translateImages = (images: unknown) =>
    Array.isArray(images)
      ? images.map((img) => (img && typeof img === 'object' && 'alt' in img ? { ...img, alt: tx((img as { alt: string }).alt) } : img))
      : images;

  const resolvedTitle: Title = seo?.title ?? translateTitle(meta.title, locale);
  const resolvedDesc = seo?.description ?? (tx(meta.description) as string | undefined);
  const socialTitle = seo?.title ? `${seo.title} | Henel Engineers` : undefined;

  return withNativeKeywords({
    ...meta,
    title: resolvedTitle,
    description: resolvedDesc,
    alternates: { ...meta.alternates, ...alternates },
    ...(og
      ? {
          openGraph: {
            ...og,
            title: socialTitle ?? (tx(og.title) as string),
            description: resolvedDesc ?? (tx(og.description) as string),
            url: alternates.canonical,
            locale: OG_LOCALE[locale],
            ...('images' in og ? { images: translateImages(og.images) as typeof og.images } : {}),
          },
        }
      : {}),
    ...(tw
      ? {
          twitter: {
            ...tw,
            title: socialTitle ?? (tx(tw.title) as string),
            description: resolvedDesc ?? (tx(tw.description) as string),
          },
        }
      : {}),
  } as Metadata, path, locale);
}
