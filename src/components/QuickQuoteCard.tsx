'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import { trackEvent } from '@/components/LeadTracking';
import { localeFromPath, type Locale } from '@/i18n/config';

const COPY: Record<
  Locale,
  {
    eyebrow: string;
    heading: string;
    sub: string;
    name: string;
    phone: string;
    city: string;
    submit: string;
    sending: string;
    whatsappBtn: string;
    requiredErr: string;
    phoneErr: string;
    failErr: string;
    doneTitle: string;
    doneBody: string;
    another: string;
    whatsappPrefix: string;
  }
> = {
  en: {
    eyebrow: 'Fast Engineering Callback',
    heading: 'Get a Free Quote for {topic}',
    sub: 'Enter your phone number and location — our engineer will call or WhatsApp you with specifications and pricing.',
    name: 'Your Name *',
    phone: 'Phone / WhatsApp *',
    city: 'City / Site Location',
    submit: 'Request Callback',
    sending: 'Sending...',
    whatsappBtn: 'Send via WhatsApp Instead',
    requiredErr: 'Please enter your Name and Phone Number.',
    phoneErr: 'Please enter a valid phone number.',
    failErr: 'Unable to send right now. Please tap WhatsApp below or call +91 94432 82312.',
    doneTitle: 'Callback Request Sent',
    doneBody: 'Thank you! Our team will contact you shortly. For urgent help, call +91 94432 82312.',
    another: 'Send Another Request',
    whatsappPrefix: 'Hello Henel Engineers, I would like a quote for',
  },
  ta: {
    eyebrow: 'விரைவான பொறியாளர் அழைப்பு',
    heading: '{topic} — இலவச விலைப்புள்ளி கேட்க',
    sub: 'உங்கள் தொலைபேசி எண் மற்றும் ஊரை உள்ளிடவும் — எங்கள் பொறியாளர் உங்களை விரைவில் தொடர்பு கொள்வார்.',
    name: 'உங்கள் பெயர் *',
    phone: 'தொலைபேசி / வாட்ஸ்அப் *',
    city: 'நகரம் / தள இடம்',
    submit: 'அழைப்பு கேட்க',
    sending: 'அனுப்புகிறது...',
    whatsappBtn: 'வாட்ஸ்அப்பில் அனுப்ப',
    requiredErr: 'தயவுசெய்து உங்கள் பெயர் மற்றும் தொலைபேசி எண்ணை உள்ளிடவும்.',
    phoneErr: 'சரியான தொலைபேசி எண்ணை உள்ளிடவும்.',
    failErr: 'இப்போது அனுப்ப முடியவில்லை. கீழே உள்ள வாட்ஸ்அப் பொத்தானை அழுத்தவும் அல்லது +91 94432 82312 அழைக்கவும்.',
    doneTitle: 'விசாரணை பெறப்பட்டது',
    doneBody: 'நன்றி! எங்கள் குழு விரைவில் உங்களைத் தொடர்பு கொள்ளும். அவசரத்திற்கு +91 94432 82312 அழைக்கவும்.',
    another: 'மற்றொரு விசாரணை அனுப்ப',
    whatsappPrefix: 'வணக்கம் ஹெனல் இன்ஜினியர்ஸ், எனக்கு இது குறித்து விலைப்புள்ளி தேவை:',
  },
  hi: {
    eyebrow: 'त्वरित इंजीनियर कॉलबैक',
    heading: '{topic} — मुफ़्त कोटेशन प्राप्त करें',
    sub: 'अपना फ़ोन नंबर और शहर दर्ज करें — हमारे इंजीनियर आपको कॉल या व्हाट्सऐप पर पूरी जानकारी और रेट बताएँगे।',
    name: 'आपका नाम *',
    phone: 'फ़ोन / व्हाट्सऐप *',
    city: 'शहर / साइट लोकेशन',
    submit: 'कॉलबैक माँगें',
    sending: 'भेजा जा रहा है...',
    whatsappBtn: 'व्हाट्सऐप पर भेजें',
    requiredErr: 'कृपया अपना नाम और फ़ोन नंबर दर्ज करें।',
    phoneErr: 'कृपया सही फ़ोन नंबर दर्ज करें।',
    failErr: 'अभी अनुरोध नहीं भेजा जा सका। कृपया नीचे व्हाट्सऐप पर भेजें या +91 94432 82312 पर कॉल करें।',
    doneTitle: 'अनुरोध प्राप्त हुआ',
    doneBody: 'धन्यवाद! हमारी टीम जल्द ही आपसे संपर्क करेगी। तुरंत सहायता के लिए +91 94432 82312 पर कॉल करें।',
    another: 'नया अनुरोध भेजें',
    whatsappPrefix: 'नमस्ते हेनेल इंजीनियर्स, मुझे इसके लिए कोटेशन चाहिए:',
  },
};

export interface QuickQuoteCardProps {
  /** Localized display name shown in the heading. */
  topic: string;
  /** English requirement label sent to /api/contact so sales emails stay easy to filter. */
  requirementType: string;
  /** Optional default city/district (used on city pages). */
  defaultLocation?: string;
  /** Accent hex color matching the page's division. */
  accent?: string;
  className?: string;
}

export default function QuickQuoteCard({
  topic,
  requirementType,
  defaultLocation = '',
  accent = '#CC0000',
  className = '',
}: QuickQuoteCardProps) {
  const pathname = usePathname() || '/';
  const locale = localeFromPath(pathname);
  const c = COPY[locale];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(defaultLocation);
  const [hp, setHp] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const [waFallback, setWaFallback] = useState('');

  const buildWa = () => {
    const lines = [
      `${c.whatsappPrefix} ${topic}`,
      name.trim() ? `Name: ${name.trim()}` : '',
      phone.trim() ? `Phone: ${phone.trim()}` : '',
      city.trim() ? `Location: ${city.trim()}` : '',
    ].filter(Boolean);
    return `https://wa.me/919443282312?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setWaFallback('');
    if (!name.trim() || !phone.trim()) {
      setError(c.requiredErr);
      return;
    }
    if (hp) {
      setDone(true);
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setError(c.phoneErr);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          source: 'quick_quote',
          name: name.trim(),
          phone: phone.trim(),
          projectLocation: city.trim(),
          requirementType,
          pagePath: pathname,
          _henel_hp_token: hp,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; whatsappUrl?: string };
      if (!res.ok || json.ok !== true) {
        setWaFallback(json.whatsappUrl || buildWa());
        setError(c.failErr);
        return;
      }
      trackEvent('generate_lead', {
        form_name: 'quick_quote_inline',
        requirement_type: requirementType,
        page_path: pathname,
      });
      setDone(true);
    } catch {
      setWaFallback(buildWa());
      setError(c.failErr);
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className={`bg-card border border-border rounded-xl p-6 text-center ${className}`}>
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
          style={{ backgroundColor: '#2D7A2D' }}
        >
          <Icon name="CheckIcon" size={24} variant="solid" className="text-white" />
        </div>
        <h3 className="text-base font-800 text-foreground mb-1">{c.doneTitle}</h3>
        <p className="text-sm text-muted-foreground mb-4">{c.doneBody}</p>
        <button
          type="button"
          onClick={() => {
            setName('');
            setPhone('');
            setCity(defaultLocation);
            setDone(false);
          }}
          className="btn-outline-dark text-xs"
        >
          {c.another}
        </button>
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-xl p-6 sm:p-7 relative ${className}`}>
      <div className="mb-5">
        <span className="text-[11px] font-800 uppercase tracking-widest" style={{ color: accent }}>
          {c.eyebrow}
        </span>
        <h2 className="text-lg sm:text-xl font-800 text-foreground mt-1">
          {c.heading.replace('{topic}', topic)}
        </h2>
        <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{c.sub}</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div
          aria-hidden="true"
          style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}
        >
          <input
            type="text"
            tabIndex={-1}
            autoComplete="new-password"
            value={hp}
            onChange={(e) => setHp(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder={c.name}
            aria-label={c.name}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-input text-sm"
          />
          <input
            type="tel"
            required
            maxLength={20}
            autoComplete="tel"
            placeholder={c.phone}
            aria-label={c.phone}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="form-input text-sm"
          />
          <input
            type="text"
            maxLength={120}
            placeholder={c.city}
            aria-label={c.city}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="form-input text-sm"
          />
        </div>

        {error && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 space-y-2">
            <p>{error}</p>
            {waFallback && (
              <a href={waFallback} target="_blank" rel="noopener noreferrer" className="whatsapp-btn w-full justify-center text-xs">
                {c.whatsappBtn}
              </a>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="btn-primary text-xs disabled:opacity-60"
            style={{ backgroundColor: accent }}
          >
            <Icon name="PaperAirplaneIcon" size={16} variant="solid" />
            {loading ? c.sending : c.submit}
          </button>
          <a
            href={buildWa()}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn text-xs"
          >
            {c.whatsappBtn}
          </a>
        </div>
      </form>
    </div>
  );
}
