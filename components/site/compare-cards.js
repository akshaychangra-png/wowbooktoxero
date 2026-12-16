'use client';

import { useState } from 'react';

// Solutions page comparison: four straight cards side by side (stacked on mobile), each with a 3D icon and a
// status icon per row. The first rows show by default; "View all" reveals the rest. Every row stays in the HTML,
// so search engines and screen readers get the full comparison either way.
const STATUS = {
  yes: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>,
  no: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg>,
  mixed: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7v6M12 17h.01" /></svg>,
};
const art = name => (['concern', 'recommendation', 'switch', 'verified'].includes(name) ? '/story-icons/' : '/icons3d/') + name + '.webp';
const statusOf = (value, wow) => wow || value === 'Yes' ? 'yes' : value === 'No' ? 'no' : 'mixed';

export default function CompareCards({ features, columns, visible = 4 }) {
  const [open, setOpen] = useState(false);
  const hidden = features.length - visible;
  return <div className={'sp-compare' + (open ? ' is-open' : '')}>
    <div className="sp-fan4" id="compare-cards" data-reveal>{columns.map(([name, values, icon], k) => <article key={name} style={{ '--k': k }}>
      <div className="sp-fan4-head">
        <h3>{k === 0 ? <img src="/logo.svg" alt="WOW BookSwitch" width="120" height="39" loading="lazy" /> : name}</h3>
        <img className="sp-fan4-icon" src={art(icon)} alt="" width="120" height="120" loading="lazy" decoding="async" />
      </div>
      <dl>{features.map((feature, n) => {
        const status = statusOf(values[n], k === 0);
        return <div key={feature} className={n >= visible ? 'sp-fan4-more' : undefined}>
          <dt>{feature}</dt>
          <dd><span className={'sp-status is-' + status}>{STATUS[status]}</span>{values[n]}</dd>
        </div>;
      })}</dl>
    </article>)}</div>
    {hidden > 0 && <div className="sp-compare-toggle">
      <button type="button" aria-expanded={open} aria-controls="compare-cards" onClick={() => setOpen(v => !v)}>
        {open ? 'View less' : `View all ${features.length} features`}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
    </div>}
  </div>;
}
