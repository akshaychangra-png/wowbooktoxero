'use client';

import CalendarIcon from '../calendar-icon';
import { useEffect, useMemo, useRef, useState } from 'react';
import { callUrl, exclusions, pricing } from '../content';
import QuoteSheet, { CountUp } from './quote-sheet';
import './planner.css';

// Four automatic steps, each built from what the website tells us plus the standard service scope:
// 1 read the public homepage (name, region, business type), 2 map the books to Xero for that region and
// business, 3 set a cutover with real dates, 4 price it. Cards show as "Scanning…" placeholders first and
// resolve one by one, so every step reads as work being done rather than a slideshow.
const steps = [
  { title: 'Read your website', text: 'We read your public homepage to tailor the plan to your business.', ms: 3600 },
  { title: 'Map your books to Xero', text: 'How your QuickBooks Desktop data lands in Xero, and what needs a follow-up.', ms: 4200 },
  { title: 'Plan your cutover', text: 'A suggested timeline, from locking QuickBooks to going live in Xero.', ms: 4000 },
  { title: 'Estimate your cost', text: 'Your price, based on company files and years of history.', ms: 2600 },
];

const groups = [
  { name: 'Master lists', items: ['Customers', 'Vendors', 'Chart of accounts', 'Items and products', 'Class lists and tracking', 'Sales tax codes'] },
  { name: 'Transactions and payments', items: ['Invoices', 'Bills', 'Bill payments', 'Sales receipts', 'Credit memos', 'Estimates', 'Purchase orders', 'Transfers', 'Deposits', 'Multi-currency transactions', 'Journal entries', 'Inventory assemblies'] },
  { name: 'Reports and history', items: ['Historical data', 'Trial balance', 'Profit and loss', 'Balance sheet'] },
];

const icons = {
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3.5 9h17M3.5 15h17M12 3c2.5 2.6 3.6 5.6 3.6 9s-1.1 6.4-3.6 9c-2.5-2.6-3.6-5.6-3.6-9S9.5 5.6 12 3z',
  map: 'm3 7 9-4 9 4-9 4z M3 12l9 4 9-4M3 17l9 4 9-4',
  calendar: 'M4 5h16v15H4z M4 10h16M9 3v4m6-4v4',
  price: 'M4 5h16v14H4z M4 9h16M8 14h4',
  pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  briefcase: 'M4 8h16v11H4z M9 8V5h6v3M4 13h16',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6',
  check: 'm6 12.5 4 4 8-9',
  alert: 'M12 4 2.5 20h19zM12 10v4.5M12 17.5h.01',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
};
const stepIcons = ['globe', 'map', 'calendar', 'price'];

function Icon({ name, size = 22 }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>;
}

// A card that shows a shimmering "Scanning…" placeholder until its turn, then resolves.
function Reveal({ on, delay = 0, className = '', label, children }) {
  return <article className={'pl-card ' + className} data-on={on} style={{ '--d': delay + 'ms' }}>
    {on ? <div className="pl-card-body">{children}</div> : <div className="pl-skeleton" aria-hidden="true"><span className="pl-scan-pill">Scanning…</span><i /><i /><i /></div>}
    {!on && label && <span className="sr-only">{label} pending</span>}
  </article>;
}

const holiday = d => (d.getMonth() === 0 && d.getDate() === 1) || (d.getMonth() === 11 && (d.getDate() === 25 || d.getDate() === 26));
const businessDays = (from, count) => { const d = new Date(from); let n = 0; while (n < count) { d.setDate(d.getDate() + 1); if (d.getDay() % 6 && !holiday(d)) n++; } return d; };
const fmt = d => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

function cutoverPlan(today) {
  // Lock at the end of the current month (or next month if fewer than 5 days remain), so the move
  // starts on a clean period boundary.
  const lock = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  if ((lock - today) / 864e5 < 5) lock.setMonth(lock.getMonth() + 2, 0);
  const upload = businessDays(lock, 1);
  const fast = businessDays(upload, 1), slow = businessDays(upload, 3);
  const live = businessDays(slow, 1);
  return [
    { when: 'Now → ' + fmt(lock), title: 'Prepare QuickBooks Desktop', text: 'Reconcile bank and card accounts, tidy contacts, and save your trial balance and balance sheet.' },
    { when: fmt(lock), title: 'Lock the period', text: 'Close ' + lock.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) + ' in QuickBooks so no new entries land during the move.' },
    { when: fmt(upload), title: 'Upload securely', text: 'Send your .QBW backup through the encrypted portal. Credentials are deleted after extraction.' },
    { when: fmt(fast) + ' – ' + fmt(slow), title: 'Convert and validate', text: '1–3 business days. Every conversion is checked against the trial balance, balance sheet and P&L.' },
    { when: fmt(live), title: 'Go live in Xero', text: 'Sign off the figures, reconnect bank feeds and start working in Xero.' },
  ];
}

const profileLabel = { firm: 'Accounting or bookkeeping firm', commerce: 'Product or online store', nonprofit: 'Nonprofit organisation', software: 'Software or subscription business', business: 'Service business' };

export default function Planner({ domain }) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [complete, setComplete] = useState(false);
  const [review, setReview] = useState(null);
  const [site, setSite] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [files, setFiles] = useState(1);
  const [years, setYears] = useState(pricing.includedPriorYears);
  const quoteDialog = useRef(null);
  const started = useRef(0);
  const siteLoaded = useRef(false);
  const plan = useMemo(() => cutoverPlan(new Date()), []);

  // Fetch once per domain and leave the step clock running when the result arrives.
  useEffect(() => {
    const controller = new AbortController();
    siteLoaded.current = false;
    fetch('/api/site-profile?domain=' + encodeURIComponent(domain), { signal: controller.signal })
      .then(response => response.json())
      .catch(() => ({ ok: false, reason: 'The website could not be reached.' }))
      .then(data => {
        if (controller.signal.aborted) return;
        siteLoaded.current = true;
        setSite(data);
      });
    return () => controller.abort();
  }, [domain]);

  // Step clock. Step 1 also waits for the website read (up to 9 s) before it hands over.
  useEffect(() => {
    if (complete) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ms = reduce ? 600 : steps[active].ms;
    let frame;
    const start = performance.now();
    started.current ||= start;
    const tick = now => {
      setElapsed(Math.round((now - started.current) / 1000));
      const waitingForSite = active === 0 && !siteLoaded.current && now - start < 9000;
      const p = Math.min(waitingForSite ? .92 : 1, (now - start) / ms);
      setProgress(p);
      if (p >= 1) {
        if (active === steps.length - 1) { setComplete(true); return; }
        setActive(active + 1); setProgress(0); return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, complete]);

  useEffect(() => {
    if (!complete) return;
    const t = setTimeout(() => { if (!quoteDialog.current?.open) quoteDialog.current?.showModal(); }, 900);
    return () => clearTimeout(t);
  }, [complete]);

  const profile = site?.ok ? site.profile : null;
  const region = site?.ok ? site.region : null;
  const isFirm = profile?.type === 'firm';
  const count = Number(files) || 1;
  const discount = count >= pricing.volumeDiscountFrom ? pricing.volumeDiscount : 0;
  const subtotal = count * (pricing.basePerFile + Math.max(0, years - pricing.includedPriorYears) * pricing.extraYearPerFile);
  const estimate = subtotal - Math.round(subtotal * discount);

  const shown = complete ? review ?? active : active;
  const doneCount = complete ? steps.length : active;
  const overall = complete ? 100 : Math.round((active + progress) / steps.length * 100);
  const on = at => complete || shown < active || progress >= at; // reveal a card once the step clock passes `at`

  // Data types this business is most likely to care about.
  const focus = new Set(['Chart of accounts', 'Sales tax codes', 'Trial balance']);
  if (profile?.type === 'commerce') ['Items and products', 'Inventory assemblies', 'Sales receipts', 'Purchase orders'].forEach(i => focus.add(i));
  if (isFirm || profile?.type === 'nonprofit') ['Class lists and tracking', 'Journal entries'].forEach(i => focus.add(i));
  if (profile?.multiCurrency) focus.add('Multi-currency transactions');
  if (profile?.type === 'software') ['Invoices', 'Deposits', 'Credit memos'].forEach(i => focus.add(i));
  if (profile?.type === 'business' || !profile) ['Invoices', 'Bills'].forEach(i => focus.add(i));
  const note = item => item === 'Sales tax codes' ? (region ? 'Mapped to ' + region.tax + ' rates in Xero' : 'Mapped to your Xero tax rates')
    : item === 'Class lists and tracking' ? 'Become tracking categories' : item === 'Items and products' ? 'Become Xero inventory items' : null;

  const code = JSON.stringify({
    companyWebsite: domain, company: site?.name ?? domain, region: region?.name ?? 'To confirm', taxSetup: region?.tax ?? 'To confirm',
    businessType: profile ? profileLabel[profile.type] : 'To confirm', source: 'QuickBooks Desktop', destination: 'Xero',
    cutover: plan.map(({ when, title }) => when + ': ' + title), companyFiles: count, priorFiscalYears: years, estimatedUSD: estimate,
    status: 'Planning preview. Confirm scope and pricing with WOW BookSwitch.',
  }, null, 2);

  function exportReport() {
    const url = URL.createObjectURL(new Blob([code], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url; link.download = 'quickbooks-to-xero-plan.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const findings = [
    site ? (site.ok ? (region ? region.name + ' · ' + region.tax : site.name) : 'Standard scope') : null,
    doneCount > 1 || (active === 1 && progress > .5) ? '22 data types mapped' : null,
    doneCount > 2 || (active === 2 && progress > .5) ? 'Go live ' + plan.at(-1).when : null,
    complete ? 'Estimate ' + new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(estimate) : null,
  ].filter(Boolean);

  return <div className="gtm-plan assessment">
    <header><a href="/quickbooks-desktop-to-xero"><img src="/logo.svg" width="145" alt="WOW BookSwitch" /></a><div className="assessment-header-actions"><span><i data-running={!complete} />{complete ? 'Plan ready' : 'Building your plan'}</span><a href="/quickbooks-desktop-to-xero#migration-plan-entry">Change website</a></div></header>
    <main className="gtm-experience assessment-layout">
      <aside className="assessment-rail">
        <h2>Migration Plan</h2><p>QuickBooks Desktop to Xero, tailored to {site?.ok ? site.name : domain}.</p>
        <div className="gtm-progress" role="progressbar" aria-label="Plan progress" aria-valuenow={overall}><span style={{ width: overall + '%' }} /></div>
        <small>{doneCount} of {steps.length} steps · {overall}%</small>
        <ol aria-label="Plan steps">{steps.map(({ title }, i) => <li key={title} data-done={i < doneCount} data-active={i === shown} data-running={!complete && i === active}>
          <button type="button" disabled={!complete} aria-current={i === shown ? 'step' : undefined} onClick={() => setReview(i)}><b>{i < doneCount ? <Icon name="check" size={15} /> : i + 1}</b><span>{i + 1}. {title}</span></button>
        </li>)}</ol>
        <div className="assessment-route"><img src="/quickbooks-brand.svg" alt="QuickBooks" /><span className="pl-route-dots" data-running={!complete} aria-hidden="true"><i /><i /><i /></span><img src="/xero-brand.svg" alt="Xero" /></div>
      </aside>

      <div className="assessment-main">
        <section className="assessment-card pl-identity">
          <div className="pl-company">
            <span className="pl-logo">{site?.icon ? <img src={site.icon} alt="" width="40" height="40" onError={e => { e.currentTarget.hidden = true; }} /> : null}<b>{(site?.name || domain)[0].toUpperCase()}</b></span>
            <div><small>QuickBooks Desktop → Xero</small><h1>{domain}</h1></div>
          </div>
          <div><Icon name="pin" /><div><small>Region</small><strong>{site ? (region ? region.name : 'To confirm') : <span className="pl-dots">Reading</span>}</strong></div></div>
          <div><Icon name="briefcase" /><div><small>Business</small><strong>{site ? (profile ? profileLabel[profile.type] : 'To confirm') : <span className="pl-dots">Reading</span>}</strong></div></div>
          <div><Icon name="clock" /><div><small>Elapsed</small><strong>~ {elapsed} sec</strong></div></div>
        </section>

        <section className="assessment-card assessment-findings">
          <div><h2>Your plan so far</h2><small>{findings.length} of {steps.length} ready</small></div>
          <ul>{findings.map((finding, i) => <li key={i}><Icon name={stepIcons[i]} size={16} />{finding}</li>)}{!complete && <li data-pending="true"><span className="pl-spinner" />Working…</li>}</ul>
        </section>

        <section className="assessment-card assessment-stage pl-stage" key={shown} data-running={!complete && shown === active}>
          <div className="assessment-stage-head">
            <span className="assessment-stage-icon" data-done={complete || shown < active}>{complete || shown < active ? <Icon name="check" /> : <Icon name={stepIcons[shown]} />}</span>
            <div><h2>{shown + 1}. {steps[shown].title}</h2><p>{steps[shown].text}</p></div>
            <small>Step {shown + 1} of {steps.length}</small>
          </div>
          {!complete && shown === active && <div className="assessment-scan"><span style={{ width: progress * 100 + '%' }} /></div>}

          {shown === 0 && <div className="pl-grid pl-grid-site">
            <Reveal on={on(.18) && !!site} className="pl-wide" label="Homepage">
              {site?.ok ? <>
                <div className="pl-site-head"><div><h3>{site.name}</h3><small>{site.finalUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</small></div><span className="pl-badge pl-ok"><Icon name="check" size={14} />Found</span></div>
                <p>{site.description || 'No meta description is published on the homepage.'}</p>
                <div className="pl-chips"><span>HTTP {site.status}</span><span>{site.ms} ms response</span><span>{site.pages} pages linked</span>{site.lang && <span>Language {site.lang}</span>}</div>
              </> : <>
                <div className="pl-site-head"><div><h3>{domain}</h3><small>Public homepage</small></div><span className="pl-badge pl-warn"><Icon name="alert" size={14} />Not read</span></div>
                <p>{site?.reason} Your plan uses the standard WOW BookSwitch scope instead, and the team confirms the details with you.</p>
              </>}
            </Reveal>
            <Reveal on={on(.42) && !!site} label="Region">
              <h4><Icon name="pin" size={18} />Region and tax</h4>
              {region ? <><strong>{region.name}</strong><p>Xero is set up with <b>{region.tax}</b> rates in {region.currency}.</p><small>From: {region.source}</small></> : <><strong>To confirm</strong><p>We could not tell your region from the website. It decides your Xero tax setup, so we confirm it before the move.</p></>}
            </Reveal>
            <Reveal on={on(.62) && !!site} label="Business">
              <h4><Icon name="briefcase" size={18} />Business profile</h4>
              <strong>{profile ? profileLabel[profile.type] : 'To confirm'}</strong>
              <p>{isFirm ? 'Firms usually move several client files. Each file is converted in parallel, and 30 or more get 15% off.' : profile?.type === 'commerce' ? 'Items, inventory and sales receipts get extra attention so stock values match in Xero.' : profile?.type === 'nonprofit' ? 'Classes become Xero tracking categories, so fund and program reporting carries over.' : profile?.type === 'software' ? 'Subscription invoices, deposits and payment-app income carry over; recurring invoice templates are rebuilt in Xero.' : 'Invoices, bills and payments carry over with your customer and vendor history.'}</p>
              {profile?.evidence?.length > 0 && <small>Seen on site: {profile.evidence.join(', ')}</small>}
            </Reveal>
            <Reveal on={on(.8) && !!site} label="Signals">
              <h4><Icon name="spark" size={18} />Worth knowing</h4>
              <ul className="pl-list">
                {profile?.platforms?.length > 0 && <li>Uses {profile.platforms.join(', ')}: reconnect {profile.platforms.length > 1 ? 'these apps' : 'this app'} to Xero after go-live.</li>}
                {profile?.multiCurrency && <li>Mentions international trade: multi-currency transactions are included.</li>}
                {profile?.mentionsXero && <li>Xero is already mentioned on your site.</li>}
                <li>No accounting file is needed to build this plan.</li>
              </ul>
            </Reveal>
          </div>}

          {shown === 1 && <div className="pl-grid pl-grid-map">
            {groups.map((group, g) => <Reveal key={group.name} on={on(.08 + g * .18)} label={group.name}>
              <h4><span className="pl-count">{group.items.length}</span>{group.name}</h4>
              <ul className="pl-map">{group.items.map((item, i) => <li key={item} data-focus={focus.has(item)} style={{ '--d': i * 60 + 'ms' }}><Icon name="check" size={14} /><span>{item}{note(item) && <small>{note(item)}</small>}</span></li>)}</ul>
            </Reveal>)}
            <Reveal on={on(.68)} className="pl-wide pl-follow" label="Follow-up">
              <h4><Icon name="alert" size={18} />Needs a follow-up in Xero</h4>
              <ul className="pl-follow-list">{exclusions.map(([title, text]) => <li key={title}><b>{title}</b><span>{title === 'Bank feeds' && profile?.platforms?.length ? 'Reconnect bank feeds and ' + profile.platforms.join(', ') + '.' : text}</span></li>)}</ul>
            </Reveal>
          </div>}

          {shown === 2 && <ol className="pl-timeline">{plan.map((item, i) => <li key={item.title} data-on={on(.1 + i * .16)} style={{ '--d': i * 80 + 'ms' }}>
            <span className="pl-node">{on(.1 + i * .16) ? <Icon name="check" size={14} /> : i + 1}</span>
            <div><small>{item.when}</small><h4>{item.title}</h4><p>{item.text}</p></div>
          </li>)}</ol>}
          {shown === 2 && <p className="assessment-note">Suggested dates. Any month end works; the team confirms the schedule with you.</p>}

          {shown === 3 && <>
            <div className="assessment-estimate">
              <div className="assessment-metric"><small>Estimated migration cost</small><strong>{on(.3) ? <CountUp value={estimate} money /> : <span className="pl-dots">Calculating</span>}</strong><span>USD{discount ? ' · 15% volume discount applied' : ' · based on the inputs shown'}</span></div>
              <div className="assessment-inputs">
                <label>{isFirm ? 'Client company files' : 'Company files'}<input type="number" min="1" max="99" value={files} disabled={!complete} onChange={e => setFiles(e.target.value === '' ? '' : Math.min(99, Math.max(1, Math.trunc(Number(e.target.value)))))} onBlur={() => { if (files === '') setFiles(1); }} /></label>
                <label>Prior fiscal years<select value={years} disabled={!complete} onChange={e => setYears(Number(e.target.value))}>{Array.from({ length: pricing.maxTotalYears }, (_, i) => <option key={i}>{i}</option>)}</select></label>
              </div>
            </div>
            <p className="assessment-note">$399 per file covers the current fiscal year plus three prior years; each extra year is $100 per file. 30+ files get 15% off.</p>
            {complete && <details className="assessment-code"><summary>View plan JSON</summary><pre><code>{code}</code></pre></details>}
          </>}
          <p className="assessment-note pl-source">{site?.ok ? 'Read from ' + domain + '’s public homepage only. No accounting file was accessed.' : 'Standard WOW BookSwitch scope. No accounting file was accessed.'}</p>
        </section>
        {complete && <div className="assessment-card assessment-actions"><button className="btn primary" type="button" onClick={() => quoteDialog.current.showModal()}>Get my migration quote →</button><button className="btn outline" onClick={exportReport}>Download plan</button><a className="btn outline" href={callUrl}><CalendarIcon />Book a strategy call</a></div>}
      </div>
    </main>
    {complete && <QuoteSheet dialog={quoteDialog} domain={domain} files={files} setFiles={setFiles} years={years} setYears={setYears} estimate={estimate} />}
  </div>;
}
