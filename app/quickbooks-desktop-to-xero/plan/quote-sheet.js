'use client';

import { useEffect, useState } from 'react';
import { email, pricing } from '../content';
import { plannerEmailKey } from './contact';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export function CountUp({ value, money = false }) {
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setDisplay(value); return; }
    let frame;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, Math.max(0, (now - start) / 850));
      setDisplay(Math.round(value * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <span className="assessment-number" aria-label={money ? usd.format(value) : String(value)}>{money ? usd.format(display) : display.toLocaleString('en-US')}</span>;
}

export default function QuoteSheet({ dialog, domain, files, setFiles, years, setYears, estimate }) {
  const [draft, setDraft] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  useEffect(() => {
    try { setContactEmail(sessionStorage.getItem(plannerEmailKey(domain)) ?? ''); } catch {}
  }, [domain]);
  function prepare(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const body = [
      'QuickBooks Desktop → Xero quote request',
      'Company website: ' + domain,
      'Name: ' + values.get('name'),
      'Email: ' + values.get('email'),
      'Phone: ' + values.get('phone'),
      'Company files: ' + files,
      'Prior fiscal years: ' + years,
      'Estimated total: ' + usd.format(estimate) + ' USD (subject to confirmation)',
    ].join('\n');
    setDraft('mailto:' + email + '?subject=' + encodeURIComponent('QuickBooks Desktop to Xero quote request') + '&body=' + encodeURIComponent(body));
  }
  return <dialog ref={dialog} className="assessment-quote" aria-labelledby="assessment-quote-title" onClose={() => setDraft('')}>
    <div className="quote-sheet-heading"><div><span className="eyebrow">QuickBooks Desktop → Xero</span><h2 id="assessment-quote-title">Get your migration quote</h2><p>Your plan is ready. Review your estimate and add your contact details.</p></div><button type="button" aria-label="Close quote form" onClick={() => dialog.current.close()}>×</button></div>
    <form onSubmit={prepare} onChange={() => setDraft('')}>
      <div className="quote-sheet-grid">
        <div className="quote-sheet-fields">
          <label>Name<input name="name" autoComplete="name" placeholder="Your name" required maxLength={120}/></label>
          <label>Email<input name="email" type="email" value={contactEmail} onChange={event => setContactEmail(event.target.value)} autoComplete="email" placeholder="you@company.com" required maxLength={180}/></label>
          <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="+1 (555) 000-0000" required maxLength={40}/></label>
        </div>
        <div className="quote-sheet-price">
          <span>Estimated total · USD</span><strong><CountUp value={estimate} money /></strong>
          <label>Company files<input type="number" min="1" max="99" required value={files} onChange={e => setFiles(e.target.value === '' ? '' : Math.min(99, Math.max(1, Math.trunc(Number(e.target.value)))))} onBlur={() => { if (files === '') setFiles(1); }}/></label>
          <label>Prior fiscal years<select value={years} onChange={e => setYears(Number(e.target.value))}>{Array.from({length: pricing.maxTotalYears}, (_, i) => <option key={i}>{i}</option>)}</select></label>
          <small>From $399 per file, including the current fiscal year plus three prior years. 30+ files get 15% off. Confirm scope and pricing with the team.</small>
        </div>
      </div>
      <div className="quote-sheet-actions">
        {draft ? <a className="btn primary" href={draft}>Open email draft →</a> : <button className="btn primary" type="submit">Prepare quote request →</button>}
        <button className="btn outline" type="button" onClick={() => dialog.current.close()}>View my plan</button>
      </div>
      <p className="assessment-note" aria-live="polite">{draft ? 'Your request is ready to open in your email app. Review it there before sending.' : 'This preview prepares an email with your estimate and contact details for you to review and send.'}</p>
    </form>
  </dialog>;
}
