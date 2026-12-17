'use client';

import { RevealText } from '@/components/motion/reveal';

import { useState } from 'react';
import { callUrl, email as supportEmail } from '@/lib/site';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

function estimateTotal(pricing, files, priorYears) {
  const perFile = pricing.basePerFile + Math.max(0, priorYears - pricing.includedPriorYears) * pricing.extraYearPerFile;
  const subtotal = files * perFile;
  const discount = files >= pricing.volumeDiscountFrom ? Math.round(subtotal * pricing.volumeDiscount) : 0;
  return { perFile, subtotal, discount, total: subtotal - discount };
}

// Quote requests go to a HubSpot form when these are set (Vercel env vars), otherwise to a prepared email.
const hubspotPortal = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID;
const hubspotForm = process.env.NEXT_PUBLIC_HUBSPOT_QUOTE_FORM_ID;

// Sends a quote request the same way everywhere on the site: to the HubSpot form when it is configured, otherwise
// it prepares an email to support. Returns { state: 'sent' | 'error' | 'draft', draft? }.
export async function sendQuoteRequest({ name, email, phone, summary, subject }) {
  if (hubspotPortal && hubspotForm) {
    const fields = [['firstname', name], ['email', email], ['phone', phone], ['message', summary]]
      .filter(([, value]) => value).map(([field, value]) => ({ name: field, value: String(value) }));
    try {
      const response = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${hubspotPortal}/${hubspotForm}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields, context: { pageUri: location.href, pageName: document.title } }),
      });
      return { state: response.ok ? 'sent' : 'error' };
    } catch { return { state: 'error' }; }
  }
  const body = ['Name: ' + name, 'Email: ' + email, 'Phone: ' + (phone || '—'), '', summary].join('\n');
  return { state: 'draft', draft: 'mailto:' + supportEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body) };
}

function QuoteForm({ route, files, years, total }) {
  const [state, setState] = useState('idle');
  const [draft, setDraft] = useState('');
  async function submit(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const summary = `${route.source} → ${route.target}, ${files} file${files === 1 ? '' : 's'}, ${years} year${years === 1 ? '' : 's'} of history, estimate ${total}`;
    if (hubspotPortal && hubspotForm) setState('sending');
    const result = await sendQuoteRequest({ name: values.get('name'), email: values.get('email'), phone: values.get('phone'), summary, subject: `${route.source} to ${route.target} quote request` });
    if (result.draft) setDraft(result.draft);
    setState(result.state);
  }
  if (state === 'sent') return <div className="quote-form quote-done" role="status"><strong>Thanks, your request is in.</strong><p>We’ll email a formal quote within 2 business hours.</p></div>;
  return <form className="quote-form" onSubmit={submit}>
    <div className="quote-fields">
      <label>Name<input name="name" autoComplete="name" required maxLength={120} placeholder="Your name" /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={180} placeholder="you@company.com" /></label>
      <label><span className="quote-label">Phone <small>(optional)</small></span><input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="+1 555 000 0000" /></label>
    </div>
    <div className="estimate-actions">
      {state === 'draft' ? <a className="btn primary" href={draft}>Open email to send <span aria-hidden="true">↗</span></a>
        : <button className="btn primary" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Get my quote'}</button>}
      <a className="btn outline" href={callUrl}>Talk it through first</a>
    </div>
    <p className="estimate-note" aria-live="polite">{state === 'error' ? 'That didn’t go through. Please try again, or email ' + supportEmail + '.'
      : state === 'draft' ? 'Your request is ready in your email app. Review it there and send.'
      : 'We’ll email a formal quote within 2 business hours. No spam, ever. No upload needed.'}</p>
  </form>;
}

export default function Estimate({ route, pricing, title = ['Know your cost', 'before you move.'] }) {
  const maxPrior = pricing.maxTotalYears - 1;
  const [files, setFiles] = useState('1');
  const [years, setYears] = useState(String(pricing.includedPriorYears));
  const count = Number(files);
  const prior = Number(years);
  const valid = files !== '' && Number.isInteger(count) && count >= 1;
  const agreement = valid && count >= pricing.volumeAgreementFrom;
  const { perFile, subtotal, discount, total } = estimateTotal(pricing, valid ? count : 0, prior);
  const extra = Math.max(0, prior - pricing.includedPriorYears);

  return <section className="estimate wrap" id="estimate">
    <div className="pricing-overview">
      <span className="eyebrow">Migration pricing</span>
      <RevealText lines={title} />
      <div className="base-price"><strong>{usd.format(pricing.basePerFile)}</strong><span>USD per company file</span></div>
      <ul className="pricing-inclusions">
        <li>AI data validation and CPA review</li>
        <li>Six months of WOW Backup</li>
        <li>Current fiscal year plus {pricing.includedPriorYears} prior years of history</li>
        <li>95% accuracy guarantee or a full refund</li>
      </ul>
      <p>Extra history is {usd.format(pricing.extraYearPerFile)} per prior year, per file, up to {pricing.maxTotalYears} years in total. Orders of {pricing.volumeDiscountFrom} or more files receive a 15% discount. For {pricing.volumeAgreementFrom} or more files, <a href={callUrl}>talk to the team</a> about a volume agreement.</p>
    </div>
    <div className="calculator"><h3>Build your estimate</h3>
      <div className="fields">
        <label>Company files<input type="number" inputMode="numeric" min="1" step="1" value={files} onChange={event => setFiles(event.target.value)} /></label>
        <label>Prior fiscal years<select value={years} onChange={event => setYears(event.target.value)}>
          {Array.from({ length: maxPrior + 1 }, (_, year) => <option key={year} value={year}>{year}{year === pricing.includedPriorYears ? ' (included)' : ''}</option>)}
        </select></label>
      </div>
      <dl className="estimate-lines">
        {valid && !agreement && <>
          <div><dt>{count} × {usd.format(pricing.basePerFile)} base</dt><dd>{usd.format(count * pricing.basePerFile)}</dd></div>
          {extra > 0 && <div><dt>{extra} extra year{extra > 1 ? 's' : ''} × {count} file{count > 1 ? 's' : ''}</dt><dd>{usd.format(subtotal - count * pricing.basePerFile)}</dd></div>}
          {discount > 0 && <div><dt>Volume discount (15%)</dt><dd>−{usd.format(discount)}</dd></div>}
        </>}
      </dl>
      <div className="total" aria-live="polite">
        <span>{!valid ? 'Enter at least 1 company file' : agreement ? 'Volume agreement' : 'Estimated total · USD'}</span>
        <strong>{!valid ? '—' : agreement ? 'Custom pricing' : usd.format(total)}</strong>
      </div>
      <p>{agreement ? `For ${pricing.volumeAgreementFrom} or more files, the team confirms pricing within two business hours.` : valid ? `${usd.format(perFile)} per file before any volume discount. Your formal quote confirms the final scope.` : 'Estimates cover the migration fee only.'}</p>
      <QuoteForm route={route} files={valid ? count : 1} years={prior + 1} total={!valid ? '—' : agreement ? 'custom pricing (volume agreement)' : usd.format(total)} />
    </div>
  </section>;
}
