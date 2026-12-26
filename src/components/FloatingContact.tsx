'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Link from '@/components/LocaleLink';
import Icon from '@/components/ui/AppIcon';
import { localeFromPath, stripLocale, type Locale } from '@/i18n/config';

const TEXT: Record<
  Locale,
  {
    call: string;
    callShort: string;
    chat: string;
    chatTitle: string;
    whatsappShort: string;
    quoteShort: string;
    messageWithTopic: string;
    messageDefault: string;
  }
> = {
  en: {
    call: 'Call Henel Engineers on +91 94432 82312',
    callShort: 'Call Now',
    chat: 'Chat with Henel Engineers on WhatsApp',
    chatTitle: 'Chat on WhatsApp',
    whatsappShort: 'WhatsApp',
    quoteShort: 'Free Quote',
    messageWithTopic: 'Hello Henel Engineers, I would like a quote/details for {topic}.',
    messageDefault: 'Hello Henel Engineers, I would like to enquire about your lightning protection, earthing, solar or windmill services.',
  },
  ta: {
    call: 'ஹெனல் இன்ஜினியர்ஸை +91 94432 82312 இல் அழைக்க',
    callShort: 'அழைக்க',
    chat: 'வாட்ஸ்அப்பில் ஹெனல் இன்ஜினியர்ஸுடன் பேச',
    chatTitle: 'வாட்ஸ்அப்பில் பேச',
    whatsappShort: 'வாட்ஸ்அப்',
    quoteShort: 'விலை கேட்க',
    messageWithTopic: 'வணக்கம் ஹெனல் இன்ஜினியர்ஸ், {topic} குறித்து விலைப்புள்ளி மற்றும் விவரம் தேவை.',
    messageDefault: 'வணக்கம் ஹெனல் இன்ஜினியர்ஸ், இடிதாங்கி, எர்த்திங், சோலார் அல்லது காற்றாலை சேவை குறித்து விசாரிக்க விரும்புகிறேன்.',
  },
  hi: {
    call: 'हेनेल इंजीनियर्स को +91 94432 82312 पर कॉल करें',
    callShort: 'कॉल करें',
    chat: 'व्हाट्सऐप पर हेनेल इंजीनियर्स से बात करें',
    chatTitle: 'व्हाट्सऐप पर बात करें',
    whatsappShort: 'व्हाट्सऐप',
    quoteShort: 'कोटेशन लें',
    messageWithTopic: 'नमस्ते हेनेल इंजीनियर्स, मुझे {topic} के बारे में जानकारी और कोटेशन चाहिए।',
    messageDefault: 'नमस्ते हेनेल इंजीनियर्स, मैं लाइटनिंग प्रोटेक्शन, अर्थिंग, सोलर या पवनचक्की सेवाओं के बारे में जानना चाहता/चाहती हूँ।',
  },
};

function topicFromPathname(pathname: string): string | null {
  const base = stripLocale(pathname).replace(/\/+$/, '') || '/';
  if (base === '/' || base === '/contact' || base === '/about' || base === '/faq' || base === '/guides' || base === '/products-and-services') {
    return null;
  }
  const seg = base.split('/').filter(Boolean).pop() || '';
  if (!seg) return null;
  return seg
    .split('-')
    .map((w) => (/^(ese|spd|gi|frp|wtg|mcr|pcb|cmc|amc|coamc|aomc)$/i.test(w) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(' ');
}

/**
 * Site-wide quick-contact controls:
 * - Desktop/tablet: floating WhatsApp button pre-filled with the current page's topic.
 * - Mobile (<640px): slim sticky bottom action bar (Call | WhatsApp | Free Quote) for
 *   maximum mobile lead conversion.
 */
export default function FloatingContact() {
  const pathname = usePathname() || '/';
  const locale = localeFromPath(pathname);
  const text = TEXT[locale];
  const topic = topicFromPathname(pathname);
  const waText = topic ? text.messageWithTopic.replace('{topic}', topic) : text.messageDefault;
  const waHref = `https://wa.me/919443282312?text=${encodeURIComponent(waText)}`;

  return (
    <>
      {/* Desktop / tablet floating WhatsApp button */}
      <div className="hidden sm:flex fixed bottom-5 right-5 z-40 flex-col items-end gap-3 print:hidden">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:-translate-y-0.5"
          style={{ backgroundColor: '#25D366', color: '#FFFFFF' }}
          aria-label={text.chat}
          title={text.chatTitle}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      </div>

      {/* Mobile sticky bottom action bar */}
      <div
        className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur border-t border-border shadow-[0_-4px_16px_rgba(10,22,40,0.1)] print:hidden"
        role="region"
        aria-label={text.call}
      >
        <div className="grid grid-cols-3 divide-x divide-border">
          <a
            href="tel:+919443282312"
            className="flex items-center justify-center gap-1.5 py-3 text-xs font-700 text-white"
            style={{ backgroundColor: '#CC0000' }}
            aria-label={text.call}
          >
            <Icon name="PhoneIcon" size={16} variant="solid" />
            <span>{text.callShort}</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-3 text-xs font-700 text-white"
            style={{ backgroundColor: '#25D366' }}
            aria-label={text.chat}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span>{text.whatsappShort}</span>
          </a>
          <Link
            href="/contact#enquiry-form"
            className="flex items-center justify-center gap-1.5 py-3 text-xs font-700 bg-primary text-primary-foreground"
          >
            <Icon name="EnvelopeIcon" size={16} variant="solid" />
            <span>{text.quoteShort}</span>
          </Link>
        </div>
      </div>
    </>
  );
}
