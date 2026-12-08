'use client';

import CalendarIcon from '../calendar-icon';
import { useEffect, useRef, useState } from 'react';
import { callUrl, pricing } from '../content';
import QuoteSheet, { CountUp } from './quote-sheet';
import './planner.css';

const stages = [
  ['What transfers', 'See the standard data coverage for a QuickBooks Desktop to Xero migration.', [['6', 'Master lists'], ['12', 'Transactions and payments'], ['4', 'Reports and history']]],
  ['Prepare for the move', 'Set a cutover date and plan what needs follow-up in Xero.', [['Prepare', 'Confirm region, Desktop version and history. Reconcile accounts and save baseline reports.'], ['Upload securely', 'Back up your QBW file and confirm the secure transfer method with the team.'], ['Plan follow-up', 'Reconnect bank feeds and review payroll, attachments, recurring templates and custom reports.']]],
  ['Verify your books', 'Check the figures before you start working in Xero.', [['Map', 'Review the account and transaction mappings.'], ['Cross-check', 'Compare the trial balance, balance sheet and P&L.'], ['Approve', 'Review discrepancies with a CPA and sign off in Xero.']]],
  ['Estimate your cost', 'Review the price before sharing your accounting file.', []],
];

const STAGE_MS = 3200;
const icons = [
  'm3 7 9-4 9 4-9 4z M3 12l9 4 9-4M3 17l9 4 9-4',
  'M6 3h8l4 4v14H6z M14 3v5h4M9 13h6m-6 4h6',
  'M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z M8 12l3 3 5-6',
  'M4 5h16v14H4z M4 9h16M8 14h4',
];
const findings = ['22 supported data types', 'Preparation and cutover', 'Report checks and CPA review', 'Migration estimate'];

function PlanIcon({ index }) {
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[index]}/></svg>;
}

export default function Planner({ domain }) {
  const [active, setActive] = useState(0);
  const [review, setReview] = useState(null);
  const [stageProgress, setStageProgress] = useState(0);
  const [complete, setComplete] = useState(false);

  const [files, setFiles] = useState(1);
  const [years, setYears] = useState(pricing.includedPriorYears);
  const quoteDialog = useRef(null);
  const estimate = (Number(files) || 1) * (pricing.basePerFile + Math.max(0, years - pricing.includedPriorYears) * pricing.extraYearPerFile);
  const code = JSON.stringify({
    companyWebsite: domain, source: 'QuickBooks Desktop', destination: 'Xero',
    companyFiles: files, priorFiscalYears: years, estimatedUSD: estimate,
    verificationReports: ['Trial balance', 'Balance sheet', 'Profit and loss'],
    steps: stages.map(([label]) => label),
    status: 'Planning preview. Confirm scope and pricing with WOW BookSwitch.',
  }, null, 2);

  useEffect(() => {
    const lastStage = active === stages.length - 1;
    const duration = STAGE_MS;
    let frame;
    const start = performance.now();
    function advance(now) {
      const elapsed = Math.min(duration, now - start);
      setStageProgress(elapsed / duration);
      if (elapsed >= duration) {
        if (lastStage) { setComplete(true); return; }
        setStageProgress(0);
        setActive(active + 1);
      } else frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  function exportReport() {
    const url = URL.createObjectURL(new Blob([code], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'quickbooks-to-xero-plan.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  useEffect(() => {
    if (complete && !quoteDialog.current?.open) quoteDialog.current?.showModal();
  }, [complete]);

  const finishing = stageProgress >= .88;
  const overall = complete ? 100 : Math.round((active + stageProgress) / stages.length * 100);

  const displayed = complete ? review ?? active : active;
  const completedCount = complete ? stages.length : active + Number(finishing);

  return <div className="gtm-plan assessment">
    <header><a href="/quickbooks-desktop-to-xero"><img src="/logo.svg" width="145" alt="WOW BookSwitch" /></a><div className="assessment-header-actions"><span><i data-running={!complete}/>{complete ? 'Plan ready' : 'Building your plan'}</span><a href="/quickbooks-desktop-to-xero#migration-plan-entry">Change website</a></div></header>
    <main className="gtm-experience assessment-layout">
      <aside className="assessment-rail">
        <h2>Migration Assessment</h2><p>Plan your move from QuickBooks Desktop to Xero.</p>
        <div className="gtm-progress" role="progressbar" aria-label="Plan progress" aria-valuenow={overall}><span style={{width: overall + '%'}}/></div>
        <small>{completedCount} of {stages.length} steps · {overall}%</small>
        <ol aria-label="Migration stages">{stages.map(([label], i) => <li key={label} data-done={i < completedCount} data-active={i === displayed}>
          <button type="button" disabled={!complete} aria-current={i === displayed ? 'step' : undefined} onClick={() => setReview(i)}><b>{i < completedCount ? '✓' : i + 1}</b><span>{i + 1}. {label}</span></button>
        </li>)}</ol>
        <div className="assessment-route"><img src="/quickbooks-brand.svg" alt="QuickBooks"/><span aria-hidden="true">→</span><img src="/xero-brand.svg" alt="Xero"/></div>
      </aside>
      <div className="assessment-main">
        <section className="assessment-card assessment-identity">
          <div><PlanIcon index={0}/><div><small>QuickBooks Desktop → Xero</small><h1>{domain}</h1></div></div>
          <div><PlanIcon index={1}/><div><small>Supported data types</small><strong><CountUp value={22} /></strong></div></div>
          <div><PlanIcon index={3}/><div><small>Assessment type</small><strong>Planning preview</strong></div></div>
        </section>
        <section className="assessment-card assessment-findings">
          <div><h2>Included in your plan</h2><small>{completedCount} of {stages.length} topics ready</small></div>
          <ul>{findings.slice(0, Math.min(stages.length, completedCount + 1)).map((finding,i) => <li key={finding} data-pending={i === completedCount}><PlanIcon index={i}/>{finding}</li>)}</ul>
        </section>
        <section className="assessment-card assessment-stage" id="assessment-stage" key={displayed} data-running={!complete} data-handoff={!complete && finishing}>
          <div className="assessment-stage-head"><span className="assessment-stage-icon">{complete || finishing ? '✓' : <PlanIcon index={displayed}/>}</span><div><h2>{displayed + 1}. {stages[displayed][0]}</h2><p>{stages[displayed][1]}</p></div><small>Step {displayed + 1} of {stages.length}</small></div>
          {!complete && <div className="assessment-scan"><span style={{width: stageProgress * 100 + '%'}} /></div>}
          {displayed === stages.length - 1 ? <>
            <div className="assessment-estimate">
              <div className="assessment-metric"><small>Estimated migration cost</small><strong><CountUp value={estimate} money /></strong><span>USD · based on the inputs shown</span></div>
              <div className="assessment-inputs">
                <label>Company files<input type="number" min="1" max="29" value={files} disabled={!complete} onChange={e => setFiles(Math.min(29, Math.max(1, Math.trunc(Number(e.target.value)))))}/></label>
                <label>Prior fiscal years<select value={years} disabled={!complete} onChange={e => setYears(Number(e.target.value))}>{Array.from({length:10},(_,i)=><option key={i}>{i}</option>)}</select></label>
              </div>
            </div>
            <p className="assessment-note">Estimate only. Assumes $399 per file, current year plus three prior years included, and $100 per additional year per file.</p>
            {complete && <details className="assessment-code"><summary>View migration plan JSON</summary><pre><code>{code}</code></pre></details>}
          </> : <div className="assessment-evidence">{stages[displayed][2].map(([value,label],i) => <article key={value} style={{'--item-delay': i * 190 + 'ms'}}><PlanIcon index={displayed}/><strong>{/^\d+$/.test(value) ? <CountUp value={Number(value)} /> : value}</strong><p>{label}</p></article>)}</div>}
          <p className="assessment-note">The plan uses standard WOW BookSwitch service scope. No website or accounting file was scanned.</p>
        </section>
        {complete && <div className="assessment-card assessment-actions"><button className="btn primary" type="button" onClick={() => quoteDialog.current.showModal()}>Get a migration quote →</button><button className="btn outline" onClick={exportReport}>Download plan JSON</button><a className="btn outline" href={callUrl}><CalendarIcon />Book a strategy call</a></div>}
      </div>
    </main>
    {complete && <QuoteSheet dialog={quoteDialog} domain={domain} files={files} setFiles={setFiles} years={years} setYears={setYears} estimate={estimate} />}
  </div>;
}
