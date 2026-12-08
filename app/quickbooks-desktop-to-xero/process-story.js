'use client';

import { useEffect, useRef } from 'react';
import { useInView } from './reveal';

// Scroll story: a large centred headline settles into place, then a row of tall
// coloured cards rises in and, on wide screens, slides sideways while the stage is pinned.
// Mobile and reduced-motion users get a normal swipe row without pinning.

const tick = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" /></svg>;

function Screen({ kind }) {
  if (kind === 'prepare') return <div className="story-ui">
    <header><span className="guide-qb-mark story-qb"><img src="/quickbooks-brand.svg" alt="" /></span>Pre-migration checklist</header>
    {['Bank accounts reconciled', 'Duplicate contacts cleared', 'Trial balance saved', 'Balance sheet saved'].map(item => <p key={item} className="story-row done">{tick}{item}</p>)}
    <p className="story-row pending"><i />Lock the accounting period</p>
  </div>;
  if (kind === 'upload') return <div className="story-ui">
    <header><span className="guide-qb-mark story-qb"><img src="/quickbooks-brand.svg" alt="" /></span>Secure upload</header>
    <p className="story-file"><b>.QBW</b><span>Company file<small>Encrypted · AES-256</small></span></p>
    <div className="story-map">
      {[['Accounts receivable', 'Accounts receivable'], ['Class: East', 'Tracking: Region'], ['Sales tax codes', 'Tax rates']].map(([from, to]) => <p key={from}><span>{from}</span><em>→</em><span>{to}</span></p>)}
    </div>
  </div>;
  if (kind === 'validate') return <div className="story-ui">
    <header>{tick}Report checks</header>
    {['Trial balance', 'Balance sheet', 'Profit and loss'].map(item => <p key={item} className="story-report"><span>{item}</span><b>Matched</b></p>)}
    <p className="story-cpa"><span>CPA</span>Accountant review complete</p>
  </div>;
  return <div className="story-ui">
    <header><img className="story-xero" src="/xero-brand.svg" alt="" />Ready in Xero</header>
    <p className="story-ready"><strong>Books handed over</strong><small>Next steps in Xero</small></p>
    {['Reconnect bank feeds', 'Set up payroll', 'Recreate recurring transactions'].map(item => <p key={item} className="story-row todo"><i />{item}</p>)}
  </div>;
}

export default function ProcessStory({ steps }) {
  const section = useRef(null);
  const track = useRef(null);
  const [headRef, headIn] = useInView({ threshold: 0.6 });
  const [rowRef, rowIn] = useInView({ threshold: 0.15 });

  useEffect(() => {
    const root = section.current;
    const row = track.current;
    const wide = matchMedia('(min-width: 851px) and (prefers-reduced-motion: no-preference)');
    let distance = 0;
    let frame = 0;
    function measure() {
      distance = wide.matches ? Math.max(0, row.scrollWidth - row.parentElement.clientWidth) : 0;
      root.style.setProperty('--story-distance', distance + 'px');
      root.classList.toggle('is-pinned', distance > 0);
      update();
    }
    function update() {
      frame = 0;
      if (!distance) { row.style.transform = ''; return; }
      const rect = root.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / (rect.height - innerHeight)));
      row.style.transform = `translate3d(${-progress * distance}px,0,0)`;
      root.style.setProperty('--story-progress', progress.toFixed(3));
    }
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    measure();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', measure);
    wide.addEventListener('change', measure);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', measure);
      wide.removeEventListener('change', measure);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <section ref={section} className="process-story" id="process" aria-labelledby="process-title">
    <div className="story-stage">
      <div ref={headRef} className={'story-head wrap' + (headIn ? ' is-in' : '')}>
        <span className="eyebrow">The migration process</span>
        <h2 id="process-title" className="story-title">Migrate<span aria-hidden="true">.</span></h2>
        <p>Four steps from your QuickBooks Desktop file to balanced books in Xero.</p>
      </div>
      <div className="story-viewport">
        <ol ref={node => { track.current = node; rowRef.current = node; }} className={'story-track' + (rowIn ? ' is-in' : '')}>
          {steps.map(({ title, lead, body, ui }, index) => <li key={title} className={'story-card story-card-' + index} style={{ '--i': index }}>
            <span className="story-step">0{index + 1}</span>
            <h3>{title}</h3>
            <p className="story-lead">{lead}</p>
            <p>{body}</p>
            <div className="story-device" aria-hidden="true"><Screen kind={ui} /></div>
          </li>)}
        </ol>
      </div>
      <p className="story-caption wrap">Illustrative screens</p>
    </div>
  </section>;
}
