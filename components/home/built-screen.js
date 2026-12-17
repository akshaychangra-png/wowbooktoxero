'use client';

import { useEffect, useRef } from 'react';

// "Built by accountants": just the screen (no laptop, per the 17 Dec 2026 notes), split in two. Both halves show
// the same trial balance after a QuickBooks Desktop to Xero migration: a manual conversion that is still off by
// $4,212.67 because one balance came across wrong, and WOW BookSwitch's, where every row ticks and the difference
// is zero. It plays once, when the screen is mostly in view: it comes forward and grows for a closer look, the
// figures count up and the checks run down both sides, and only when everything has landed does it ease back
// beside the copy, which then comes into focus. Decorative (aria-hidden); the copy carries the message.
const rows = [
  ['Cash at bank', '48,210.55'], ['Accounts receivable', '23,904.10', '19,691.43'], ['Inventory', '15,620.00'],
  ['Accounts payable', '(18,442.30)'], ['Sales revenue', '(162,380.00)'], ['Cost of goods sold', '71,930.42'],
];

// Figures count up over COUNT_MS; the ticks, totals and banners follow (CSS delays, see home.css), and the
// screen eases back after BACK_MS.
const COUNT_MS = 1300, COUNT_AT = 650, BACK_MS = 3900;
const fmt = (v, neg, paren) => { const t = Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); return paren ? `(${t})` : neg ? '−' + t : t; };

export default function BuiltScreen() {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current, section = node?.closest('.hp-built');
    if (!node || !section) return;
    const settle = () => { node.dataset.phase = 'settled'; section.dataset.lap = 'settled'; };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { node.dataset.run = ''; settle(); return; }
    const nums = [...node.querySelectorAll('b')].map(el => {
      const text = el.textContent, paren = text.startsWith('('), neg = text.startsWith('−');
      return { el, text, paren, neg, value: parseFloat(text.replace(/[^0-9.]/g, '')) };
    }).filter(n => !Number.isNaN(n.value));
    let raf = 0;
    const timers = [];
    // The closer look: centre of the section, as large as fits (desktop; phones already show it full width).
    const zoom = () => {
      if (matchMedia('(max-width: 860px)').matches) return;
      const r = node.getBoundingClientRect(), s = section.getBoundingClientRect();
      const scale = Math.min(1.32, (innerWidth * 0.9) / r.width, (s.height * 0.92) / r.height);
      node.style.setProperty('--zx', (s.left + s.width / 2 - (r.left + r.width / 2)).toFixed(1) + 'px');
      node.style.setProperty('--zs', Math.max(1, scale).toFixed(3));
    };
    const play = () => {
      zoom();
      node.dataset.run = '';
      node.dataset.phase = 'open';
      nums.forEach(n => { n.el.textContent = fmt(0, n.neg, n.paren); });
      let t0;
      const step = now => {
        t0 ??= now;
        const t = Math.min(1, Math.max(0, (now - t0 - COUNT_AT) / COUNT_MS)), e = 1 - Math.pow(1 - t, 3);
        nums.forEach(n => { n.el.textContent = t >= 1 ? n.text : fmt(n.value * e, n.neg, n.paren); });
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
      timers.push(setTimeout(settle, BACK_MS));
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); play(); } }, { threshold: 0.6 });
    io.observe(node);
    return () => { io.disconnect(); cancelAnimationFrame(raf); timers.forEach(clearTimeout); };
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
