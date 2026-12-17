'use client';

import { useState } from 'react';
import { sendQuoteRequest } from '@/components/service/estimate';
import { pricing } from '@/lib/site';

// The homepage pricing card's quote form: name, email, route and file count, sent the same way as the quote
// form on the service pages and /get-quote, so the visitor doesn't have to go to another page first.
const routes = ['QuickBooks Desktop to Xero', 'QuickBooks Desktop to QuickBooks Online', 'QuickBooks Online to Xero', 'Xero to QuickBooks Online'];
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function PlanQuote() {
  const [files, setFiles] = useState(1);
  const [state, setState] = useState('idle');
  const [draft, setDraft] = useState('');
  const count = Math.min(500, Math.max(1, Math.round(Number(files) || 1)));
  const subtotal = count * pricing.basePerFile;
  const discount = count >= pricing.volumeDiscountFrom ? Math.round(subtotal * pricing.volumeDiscount) : 0;
  const agreement = count >= pricing.volumeAgreementFrom;
  const estimate = agreement ? 'custom pricing (volume agreement)' : usd.format(subtotal - discount);

  async function submit(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const route = values.get('route');
    const summary = `${route}, ${count} file${count === 1 ? '' : 's'}, current year + ${pricing.includedPriorYears} years of history, estimate ${estimate}`;
    setState('sending');
    const result = await sendQuoteRequest({ name: values.get('name'), email: values.get('email'), summary, subject: `${route} quote request` });
    if (result.draft) setDraft(result.draft);
    setState(result.state);
  }

  if (state === 'sent') return <div className="hp-plan-done" role="status"><strong>Thanks, your request is in.</strong><p>We’ll email a formal quote within 2 business hours.</p></div>;
  return <form className="hp-plan-form" onSubmit={submit}>
    <div className="hp-plan-fields">
      <label>Name<input name="name" autoComplete="name" required maxLength={120} placeholder="Your name" /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={180} placeholder="you@company.com" /></label>
      <label className="hp-plan-wide">Migration path<select name="route" defaultValue={routes[0]}>{routes.map(r => <option key={r}>{r}</option>)}</select></label>
      <label>Company files<input name="files" type="number" inputMode="numeric" min="1" max="500" value={files} onChange={e => setFiles(e.target.value)} /></label>
      <p className="hp-plan-est"><small>Estimate</small><strong>{agreement ? 'Custom' : usd.format(subtotal - discount)}</strong></p>
    </div>
    {state === 'draft'
      ? <a className="hp-btn hp-btn-primary" href={draft}>Open email to send <span aria-hidden="true">↗</span></a>
      : <button className="hp-btn hp-btn-primary" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Get my quote'}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></button>}
    <p className="hp-plan-note" aria-live="polite">{state === 'error' ? 'That didn’t go through. Please try again, or use the full quote page.'
      : state === 'draft' ? 'Your request is ready in your email app. Review it there and send.'
      : <>Formal quote by email within 2 business hours. Need more history? <a href="/get-quote">Full calculator</a></>}</p>
  </form>;
}
