'use client';

import { RevealText } from './reveal';

import { useState } from 'react';
import { pricing, quoteUrl, callUrl, route } from './content';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const maxPrior = pricing.maxTotalYears - 1;

function estimateTotal(files, priorYears) {
  const perFile = pricing.basePerFile + Math.max(0, priorYears - pricing.includedPriorYears) * pricing.extraYearPerFile;
  const subtotal = files * perFile;
  const discount = files >= pricing.volumeDiscountFrom ? Math.round(subtotal * pricing.volumeDiscount) : 0;
  return { perFile, subtotal, discount, total: subtotal - discount };
}

export default function Estimate() {
  const [files, setFiles] = useState('1');
  const [years, setYears] = useState(String(pricing.includedPriorYears));
  const count = Number(files);
  const prior = Number(years);
  const valid = files !== '' && Number.isInteger(count) && count >= 1;
  const agreement = valid && count >= pricing.volumeAgreementFrom;
  const { perFile, subtotal, discount, total } = estimateTotal(valid ? count : 0, prior);
  const extra = Math.max(0, prior - pricing.includedPriorYears);
  // The live quote page does not read these parameters yet. They are passed so
  // the calculator can preselect the route, file count, and history once supported.
  const href = quoteUrl + '?' + new URLSearchParams({ route: route.quoteRoute, files: valid ? String(count) : '1', years: String(prior + 1) });

  return <section className="estimate wrap" id="estimate">
    <div className="pricing-overview">
      <span className="eyebrow">Migration pricing</span>
      <RevealText lines={['Know your cost', 'before you move.']} />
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
      <div className="estimate-actions">
        <a className="btn primary" href={href}>Request a formal quote <span aria-hidden="true">↗</span></a>
        <a className="btn outline" href={callUrl}>Talk it through first</a>
      </div>
      <p className="estimate-note">No upload needed to get a quote.</p>
    </div>
  </section>;
}
