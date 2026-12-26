import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const DEFAULT_TO_EMAIL = 'henelkkla@gmail.com';
const DEFAULT_FROM_EMAIL = 'Henel Engineers Website <onboarding@resend.dev>';
const WHATSAPP_NUMBER = '919443282312';

// Simple per-IP in-memory sliding window rate limit (max 5 enquiries per 10 minutes)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (prev.length >= RATE_MAX) {
    ipHits.set(ip, prev);
    return true;
  }
  prev.push(now);
  ipHits.set(ip, prev);
  if (ipHits.size > 500) {
    for (const [key, times] of ipHits.entries()) {
      const fresh = times.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length === 0) ipHits.delete(key);
      else ipHits.set(key, fresh);
    }
  }
  return false;
}

function cleanLine(val: unknown, maxLen: number): string {
  return String(val ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function cleanMultiline(val: unknown, maxLen: number): string {
  return String(val ?? '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, maxLen);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  company: string;
  requirementType: string;
  projectLocation: string;
  buildingType: string;
  message: string;
  pagePath: string;
}

function buildWhatsAppUrl(data: EnquiryPayload): string {
  const lines = [
    `Hello Henel Engineers, I have a quote enquiry:`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.email ? `Email: ${data.email}` : '',
    data.company ? `Company: ${data.company}` : '',
    data.requirementType ? `Requirement: ${data.requirementType}` : '',
    data.projectLocation ? `Location: ${data.projectLocation}` : '',
    data.buildingType ? `Building/Project: ${data.buildingType}` : '',
    data.message ? `Details: ${data.message}` : '',
  ].filter(Boolean);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function buildEmailContent(data: EnquiryPayload) {
  const istTime = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date());

  const phoneDigits = data.phone.replace(/\D/g, '');
  const waCustomerDigits =
    phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;

  const subject = `New Quote Request: ${data.requirementType || 'General Enquiry'} — ${data.name}`;

  const rows: Array<[string, string]> = [
    ['Full Name', data.name],
    ['Phone Number', data.phone],
    ['Email Address', data.email || '—'],
    ['Company Name', data.company || '—'],
    ['Requirement Type', data.requirementType || '—'],
    ['Project Location', data.projectLocation || '—'],
    ['Building / Project Type', data.buildingType || '—'],
    ['Page Submitted From', data.pagePath || '/contact'],
    ['Submitted At (IST)', istTime],
  ];

  const htmlRows = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;color:#334155;width:190px;vertical-align:top;font-size:13px;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-size:14px;">
            ${escapeHtml(val)}
          </td>
        </tr>`
    )
    .join('');

  const html = `
<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #cbd5e1;">
      <tr>
        <td style="background:#0A1628;padding:20px 24px;color:#ffffff;">
          <div style="font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#f59e0b;font-weight:700;">
            Henel Engineers Pvt. Ltd. · Website Lead
          </div>
          <h1 style="margin:6px 0 0;font-size:20px;line-height:1.3;">
            New Quote Request from ${escapeHtml(data.name)}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 24px;">
          <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">
            ${htmlRows}
          </table>
          ${
            data.message
              ? `<div style="margin-top:18px;padding:14px 16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">
                  <div style="font-size:12px;font-weight:700;color:#475569;text-transform:uppercase;margin-bottom:6px;">Additional Requirements</div>
                  <div style="font-size:14px;line-height:1.6;color:#0f172a;white-space:pre-wrap;">${escapeHtml(data.message)}</div>
                </div>`
              : ''
          }
          <div style="margin-top:22px;">
            <a href="tel:${escapeHtml(data.phone.replace(/\s+/g, ''))}" style="display:inline-block;background:#CC0000;color:#ffffff;text-decoration:none;padding:10px 16px;border-radius:6px;font-weight:700;font-size:13px;margin-right:8px;">
              Call Customer
            </a>
            ${
              waCustomerDigits.length >= 10
                ? `<a href="https://wa.me/${escapeHtml(waCustomerDigits)}" style="display:inline-block;background:#16a34a;color:#ffffff;text-decoration:none;padding:10px 16px;border-radius:6px;font-weight:700;font-size:13px;margin-right:8px;">
                    WhatsApp Customer
                  </a>`
                : ''
            }
            ${
              data.email
                ? `<a href="mailto:${escapeHtml(data.email)}" style="display:inline-block;background:#0A1628;color:#ffffff;text-decoration:none;padding:10px 16px;border-radius:6px;font-weight:700;font-size:13px;">
              Reply by Email
            </a>`
                : ''
            }
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`.trim();

  const text = [
    'HENEL ENGINEERS PVT. LTD. — NEW WEBSITE QUOTE ENQUIRY',
    '======================================================',
    ...rows.map(([k, v]) => `${k}: ${v}`),
    '',
    'Additional Requirements:',
    data.message || '—',
  ].join('\n');

  return { subject, html, text };
}

async function sendViaResend(
  apiKey: string,
  toEmails: string[],
  fromEmail: string,
  data: EnquiryPayload
): Promise<{ ok: boolean; error?: string }> {
  const { subject, html, text } = buildEmailContent(data);
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: toEmails,
      ...(data.email ? { reply_to: data.email } : {}),
      subject,
      html,
      text,
    }),
    signal: AbortSignal.timeout(10000),
  });

  const json = (await res.json().catch(() => ({}))) as { id?: string; message?: string; error?: string };
  if (!res.ok || !json.id) {
    return { ok: false, error: json.message || json.error || `Resend HTTP ${res.status}` };
  }
  return { ok: true };
}

async function sendViaWeb3Forms(
  accessKey: string,
  data: EnquiryPayload
): Promise<{ ok: boolean; error?: string }> {
  const { subject } = buildEmailContent(data);
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject,
      from_name: 'Henel Engineers Website',
      ...(data.email ? { replyto: data.email } : {}),
      'Full Name': data.name,
      'Phone Number': data.phone,
      'Email Address': data.email || '—',
      Company: data.company || '—',
      'Requirement Type': data.requirementType || '—',
      'Project Location': data.projectLocation || '—',
      'Building / Project Type': data.buildingType || '—',
      'Additional Requirements': data.message || '—',
      'Page Submitted From': data.pagePath || '/contact',
    }),
    signal: AbortSignal.timeout(10000),
  });

  const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
  if (!res.ok || json.success !== true) {
    return { ok: false, error: json.message || `Web3Forms HTTP ${res.status}` };
  }
  return { ok: true };
}

async function sendViaFormSubmitBackup(
  toEmail: string,
  data: EnquiryPayload
): Promise<{ ok: boolean; error?: string }> {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.henelengineers.com').replace(/\/$/, '');
  const endpoint = process.env.FORMSUBMIT_ENDPOINT || `https://formsubmit.co/ajax/${encodeURIComponent(toEmail)}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Referer: `${siteUrl}/contact`,
      Origin: siteUrl,
    },
    body: JSON.stringify({
      _subject: `New Quote Request from ${data.name}`,
      _captcha: 'false',
      _template: 'table',
      ...(data.email ? { _replyto: data.email } : {}),
      'Full Name': data.name,
      'Phone Number': data.phone,
      'Email Address': data.email || '—',
      Company: data.company || '—',
      'Requirement Type': data.requirementType || '—',
      'Project Location': data.projectLocation || '—',
      'Building / Project Type': data.buildingType || '—',
      'Additional Requirements': data.message || '—',
      'Page Submitted From': data.pagePath || '/contact',
    }),
    signal: AbortSignal.timeout(10000),
  });

  const json = (await res.json().catch(() => ({}))) as { success?: boolean | string; message?: string };
  const isSuccess = json.success === true || json.success === 'true';
  if (!res.ok || !isSuccess) {
    return { ok: false, error: json.message || `FormSubmit HTTP ${res.status}` };
  }
  return { ok: true };
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Too many requests. Please wait a few minutes or call +91 94432 82312.',
        },
        { status: 429 }
      );
    }

    const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
    }

    // Silent honeypot trap (dedicated non-autofilled field name)
    if (cleanLine(body._henel_hp_token, 50).length > 0) {
      return NextResponse.json({ ok: true, provider: 'filtered' });
    }

    const data: EnquiryPayload = {
      name: cleanLine(body.name, 100),
      email: cleanLine(body.email, 150),
      phone: cleanLine(body.phone, 25),
      company: cleanLine(body.company, 120),
      requirementType: cleanLine(body.requirementType, 100),
      projectLocation: cleanLine(body.projectLocation, 150),
      buildingType: cleanLine(body.buildingType, 120),
      message: cleanMultiline(body.message, 3000),
      pagePath: cleanLine(body.pagePath, 120) || '/contact',
    };

    const isQuickQuote = cleanLine(body.source, 30) === 'quick_quote';

    if (!data.name || !data.phone || (!isQuickQuote && !data.email)) {
      return NextResponse.json(
        {
          ok: false,
          error: isQuickQuote
            ? 'Please enter your Name and Phone Number.'
            : 'Please enter your Full Name, Phone Number, and Email Address.',
        },
        { status: 400 }
      );
    }

    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const phoneDigits = data.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid phone number.' },
        { status: 400 }
      );
    }

    const toEmails = (process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL)
      .split(',')
      .map((e) => e.trim())
      .filter(Boolean);
    const primaryToEmail = toEmails[0] || DEFAULT_TO_EMAIL;
    const fromEmail = (process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL).trim();
    const resendKey = process.env.RESEND_API_KEY?.trim();
    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
    const whatsappUrl = buildWhatsAppUrl(data);

    const errors: string[] = [];

    // 1. Primary: Resend API (Free 3,000 emails/mo)
    if (resendKey) {
      const r = await sendViaResend(resendKey, toEmails, fromEmail, data).catch((err) => ({
        ok: false,
        error: err instanceof Error ? err.message : 'Resend network error',
      }));
      if (r.ok) {
        return NextResponse.json({ ok: true, provider: 'resend' });
      }
      errors.push(`resend: ${r.error}`);
    }

    // 2. Secondary: Web3Forms API (Free unlimited)
    if (web3FormsKey) {
      const w = await sendViaWeb3Forms(web3FormsKey, data).catch((err) => ({
        ok: false,
        error: err instanceof Error ? err.message : 'Web3Forms network error',
      }));
      if (w.ok) {
        return NextResponse.json({ ok: true, provider: 'web3forms' });
      }
      errors.push(`web3forms: ${w.error}`);
    }

    // 3. Backup fallback: FormSubmit server-side (strict boolean/"true" verification)
    const fsRes = await sendViaFormSubmitBackup(primaryToEmail, data).catch((err) => ({
      ok: false,
      error: err instanceof Error ? err.message : 'FormSubmit network error',
    }));
    if (fsRes.ok) {
      return NextResponse.json({ ok: true, provider: 'formsubmit' });
    }
    errors.push(`formsubmit: ${fsRes.error}`);

    console.error('[api/contact] All email providers failed:', errors.join(' | '));
    return NextResponse.json(
      {
        ok: false,
        error:
          'Unable to send your request right now. Please tap WhatsApp below or call +91 94432 82312.',
        whatsappUrl,
      },
      { status: 502 }
    );
  } catch (err) {
    console.error('[api/contact] Unexpected error:', err);
    return NextResponse.json(
      {
        ok: false,
        error: 'Unable to send your request. Please try again.',
      },
      { status: 500 }
    );
  }
}
