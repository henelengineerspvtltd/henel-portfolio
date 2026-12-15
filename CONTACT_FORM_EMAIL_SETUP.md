# Contact Form Email Setup (Option A — Server-Side `/api/contact`)

All quote requests from `/contact`, `/ta/contact`, and `/hi/contact` submit directly to your own Next.js backend route:

`POST /api/contact` (`src/app/api/contact/route.ts`)

This eliminates browser CORS failures, ad-blocker blocking, and FormSubmit's silent `"success": "false"` failure bug.

---

## 2-Minute Free Production Setup (Resend — 3,000 Emails/Month, ₹0 Forever)

1. Go to [https://resend.com](https://resend.com) and sign up using **`henelkkla@gmail.com`** (Free Tier, no credit card needed).
2. In Resend Dashboard → **API Keys** → click **Create API Key** → name it `henel-website` → copy the key (`re_...`).
3. Open your **Vercel Project → Settings → Environment Variables** and add:
   - `RESEND_API_KEY` = `re_...` *(the key you copied)*
   - `CONTACT_TO_EMAIL` = `henelkkla@gmail.com`
4. Click **Deployments → Redeploy** on Vercel.

> **Important Resend Free Tier note:** Because Resend's default sender (`onboarding@resend.dev`) only delivers to the email address that owns your Resend account, signing up on Resend with **`henelkkla@gmail.com`** makes emails arrive in `henelkkla@gmail.com` immediately with zero DNS setup! Later, if you also want emails sent from `noreply@henelengineers.com`, verify `henelengineers.com` under **Resend → Domains** and set `CONTACT_FROM_EMAIL=Henel Engineers <noreply@henelengineers.com>`.

---

## Alternative Free Provider (Web3Forms — Unlimited Free)

If you prefer not to create a Resend account, go to [https://web3forms.com](https://web3forms.com), enter `henelkkla@gmail.com`, copy the free Access Key emailed to you, and set `WEB3FORMS_ACCESS_KEY` in Vercel Environment Variables.

---

## Built-in Lead Safety Net

- **Rate limiting:** Max 5 enquiries per 10 minutes per IP.
- **Anti-spam honeypot:** Uses `_henel_hp_token` with `autoComplete="new-password"` so browser autofill never blocks real customers.
- **WhatsApp Instant Fallback:** If email delivery ever fails or the user is offline, the form displays a one-click **Send Enquiry via WhatsApp Instead** button pre-filled with every field the visitor entered so zero leads are ever lost.
