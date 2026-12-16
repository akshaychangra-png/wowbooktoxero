'use client';

import { useEffect, useRef } from 'react';

// The "Built by accountants" laptop: the same pre-rendered opening sequence as the service pages
// (public/laptop). It waits closed and large in the middle of the section. Once ~80% of the section is on
// screen it opens on its own timer and shows a split screen: a manual import that won't balance on one
// half and the matched Trial Balance on the other, whose rows tick in turn. It then moves back beside the
// copy, which comes into focus. It plays once per page load and is not tied to scroll position.
// The screen is decorative (aria-hidden); the section's own text carries the message.

// The service pages' laptop sequence and timing, played exactly as there (hero-stage.js).
// Phones (max-width 760px) open faster, start sooner and settle under the copy after a short beat.
const FRAMES = 48, COLS = 7, OPEN_MS = 1700, OPEN_MS_PHONE = 1100;
const frameSrc = i => `/laptop/l${String(i).padStart(2, '0')}.webp`;
const openingProgress = p => 0.85 * (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2) + 0.15 * p;

const issues = [
  ['Opening balances don’t tie', '12'],
  ['Duplicate journal entries', '38'],
  ['Missing sales tax codes', '9'],
  ['Unmapped accounts', '21'],
  ['Bank reconciliation off', '3'],
];
const rows = [
  ['Cash at bank', '48,210.55'], ['Accounts receivable', '23,904.10'], ['Inventory', '15,620.00'],
  ['Accounts payable', '(18,442.30)'], ['Sales revenue', '(162,380.00)'], ['Cost of goods sold', '71,930.42'],
];

export default function BuiltLaptop() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    const section = node?.closest('.hp-built');
    if (!node || !section) return;
    const canvas = node.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const finalImg = node.querySelector('.hp-lap-final');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const phone = matchMedia('(max-width: 760px)').matches;
    const mobileQuery = matchMedia('(max-width: 860px)');
    // Desktop plays the full-size frames so the opening stays sharp at its large starting size; phones use
    // the 576px sprite sheet (still above their display size).
    const sharp = !matchMedia('(max-width: 860px)').matches;
    const cell = sharp ? 1600 : 576;
    canvas.width = cell; canvas.height = cell * 5 / 8;
    let alive = true, raf = 0, started = false, ready = false;
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const setPhase = phase => { node.dataset.phase = phase; section.dataset.lap = phase; };

    // Start (big, centred) and rest (beside the copy) transforms, measured in px from the viewport centre.
    const layout = () => {
      const vw = window.innerWidth, vh = window.innerHeight, mobile = mobileQuery.matches;
      const wrap = Math.min(1180, vw - 48);
      // The element is laid out at its centred start size by CSS (so it never resizes or animates on load)
      // and only scales down to its rest size beside the copy once the sequence is over.
      const start = node.offsetWidth;
      const rest = mobile ? Math.min(vw * 1.18, 720) : Math.min(vw * 0.62, 920);
      node.style.setProperty('--s1', Math.min(1, rest / start).toFixed(4));
      node.style.setProperty('--y0', (mobile ? vh * 0.02 : vh * 0.03).toFixed(1) + 'px');
      node.style.setProperty('--x1', (mobile ? 0 : wrap * 0.29).toFixed(1) + 'px');
      // Phones: rest in the slot under the copy (offset from the section centre, where the laptop is placed).
      const slot = section.querySelector('.hp-lap-slot'), box = node.parentElement.getBoundingClientRect();
      const s = slot.getBoundingClientRect();
      const y1 = mobile ? s.top + s.height * 0.52 - (box.top + box.height / 2) : vh * 0.02;
      node.style.setProperty('--y1', y1.toFixed(1) + 'px');
    };
    layout();
    addEventListener('resize', layout);

    if (reduce) { finalImg.src = frameSrc(FRAMES - 1); setPhase('settled'); return () => removeEventListener('resize', layout); }

    const sprite = new Image();
    const frames = [];
    const load = async () => {
      finalImg.src = frameSrc(FRAMES - 1);
      const jobs = [finalImg.decode()];
      if (sharp) for (let i = 0; i < FRAMES - 1; i++) { const im = new Image(); im.src = frameSrc(i); frames.push(im); jobs.push(im.decode()); }
      else { sprite.src = '/laptop/opening-576.webp'; jobs.push(sprite.decode()); }
      await Promise.all(jobs).catch(() => {});
      ready = true;
      check();
    };
    const draw = i => {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      if (sharp) ctx.drawImage(frames[i], 0, 0, W, H);
      else ctx.drawImage(sprite, (i % COLS) * cell, Math.floor(i / COLS) * H, cell, H, 0, 0, W, H);
    };
    const play = () => {
      started = true;
      setPhase('opening');
      let t0;
      const step = now => {
        if (!alive) return;
        t0 ??= now;
        const p = Math.min(1, (now - t0) / (phone ? OPEN_MS_PHONE : OPEN_MS));
        if (p < 1) { draw(Math.min(FRAMES - 2, Math.round(openingProgress(p) * (FRAMES - 1)))); raf = requestAnimationFrame(step); return; }
        // Open: after a short beat the screens fade in, the ticks run, the total and banner land; only then
        // does the laptop move beside the copy.
        setPhase('open');
        later(() => setPhase('settled'), phone ? 500 : 2000);
      };
      raf = requestAnimationFrame(step);
    };
    const check = () => {
      if (started || !ready) return;
      if (section.getBoundingClientRect().top <= window.innerHeight * (phone ? 0.45 : 0.2)) play();
    };

    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); load(); } }, { rootMargin: '0px 0px 120% 0px' });
    near.observe(section);
    const onScroll = () => { if (!started) check(); else removeEventListener('scroll', onScroll); };
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      alive = false;
      near.disconnect();
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', layout);
    };
  }, []);

  return <div ref={ref} className="hp-lap" data-phase="closed" aria-hidden="true">
    <span className="hp-lap-shadow" />
    <picture>
      <source media="(max-width: 640px)" srcSet="/laptop/l00-mobile.webp" />
      <img className="hp-lap-poster" src={frameSrc(0)} alt="" width="1600" height="1000" />
    </picture>
    <canvas className="hp-lap-canvas" />
    <img className="hp-lap-final" alt="" width="1600" height="1000" />
    <div className="hp-lap-screen"><div className="hp-lap-split">
      <div className="hp-lap-pane hp-lap-before">
        <p className="hp-lap-route">QuickBooks Desktop → Xero</p>
        <p className="hp-lap-title">Manual Import</p>
        <span className="hp-lap-pill">Week 3 · Still not balanced</span>
        <div className="hp-lap-diff"><b>−4,212.67</b><span>Difference after import</span></div>
        <ul className="hp-lap-issues">{issues.map(([name, n]) => <li key={name}><i>!</i><span>{name}</span><b>{n}</b></li>)}</ul>
      </div>
      <div className="hp-lap-pane hp-lap-after">
        <p className="hp-lap-route">QuickBooks Desktop → Xero</p>
        <p className="hp-lap-title">Trial Balance</p>
        <ul className="hp-lap-rows">{rows.map(([name, amt], i) => <li key={name} style={{ '--i': i }}><span>{name}</span><b>{amt}</b><i className="hp-lap-tick" /></li>)}</ul>
        <div className="hp-lap-total"><span>Difference</span><b>0.00</b></div>
        <div className="hp-lap-match"><i className="hp-lap-tick" />Trial balance matched to the penny</div>
      </div>
    </div></div>
  </div>;
}
