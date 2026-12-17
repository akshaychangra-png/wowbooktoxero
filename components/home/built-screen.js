'use client';

import { useEffect, useRef } from 'react';

// "Built by accountants": just the screen (no laptop, per the 17 Dec 2026 notes), split in two. Both halves show
// the same trial balance after a QuickBooks Desktop to Xero migration: a manual conversion that is still off by
// $4,212.67 because one balance came across wrong, and WOW BookSwitch's, where every row ticks and the difference
// is zero. It plays once, when the screen is mostly in view. Decorative (aria-hidden); the copy carries the message.
const rows = [
  ['Cash at bank', '48,210.55'], ['Accounts receivable', '23,904.10', '19,691.43'], ['Inventory', '15,620.00'],
  ['Accounts payable', '(18,442.30)'], ['Sales revenue', '(162,380.00)'], ['Cost of goods sold', '71,930.42'],
];

export default function BuiltScreen() {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current, section = node?.closest('.hp-built');
    if (!node || !section) return;
    const show = () => { node.dataset.phase = 'open'; section.dataset.lap = 'settled'; };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { show(); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); show(); } }, { threshold: 0.45 });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return <div ref={ref} className="hp-lap hp-lap-bare" data-phase="closed" aria-hidden="true">
    <div className="hp-lap-screen"><div className="hp-lap-split">
      <div className="hp-lap-pane hp-lap-before">
        <p className="hp-lap-route">QuickBooks Desktop → Xero</p>
        <p className="hp-lap-title">Manual Conversion</p>
        <span className="hp-lap-pill">Week 3 · Still not balanced</span>
        <ul className="hp-lap-rows">{rows.map(([name, amt, wrong]) => <li key={name} className={wrong ? 'is-off' : undefined}><span>{name}</span><b>{wrong ?? amt}</b>{wrong ? <i className="hp-lap-flag">!</i> : <i className="hp-lap-dot" />}</li>)}</ul>
        <div className="hp-lap-total is-off"><span>Difference</span><b>−4,212.67</b></div>
        <div className="hp-lap-miss"><i className="hp-lap-flag">!</i>Trial balance doesn’t match the source</div>
      </div>
      <div className="hp-lap-pane hp-lap-after">
        <p className="hp-lap-route">QuickBooks Desktop → Xero</p>
        <p className="hp-lap-title">WOW BookSwitch</p>
        <span className="hp-lap-pill is-ok">1–3 business days · Balanced</span>
        <ul className="hp-lap-rows">{rows.map(([name, amt], i) => <li key={name} style={{ '--i': i }}><span>{name}</span><b>{amt}</b><i className="hp-lap-tick" /></li>)}</ul>
        <div className="hp-lap-total"><span>Difference</span><b>0.00</b></div>
        <div className="hp-lap-match"><i className="hp-lap-tick" />Trial balance matched to the penny</div>
      </div>
    </div></div>
  </div>;
}
