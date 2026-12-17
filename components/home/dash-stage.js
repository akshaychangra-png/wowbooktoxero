'use client';

import { useEffect, useRef } from 'react';

// The proof section's app window (17 Dec 2026: a dashboard instead of a phone, so it doesn't read as a mobile
// app). It follows the section's scroll progress --p (or the timed run, see home-motion.js): it rises in, the
// migration ring fills and the four steps tick, it rests at 100% with the four stat cards on its corners, then
// it zooms to fill the view while a light sheet rises inside it carrying the testimonial ([data-screen]).
// Decorative (aria-hidden); every word here is also in the page's own text.

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const nav = [
  ['Migration', 'M4 11.5 12 5l8 6.5V20h-5v-5h-6v5H4z'],
  ['Secure Extraction', 'M12 3 3 7.5 12 12l9-4.5zM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5'],
  ['AI Validation', 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18'],
  ['Migrate Data', 'M4 8h13l-3-3M20 16H7l3 3'],
  ['CPA Review', 'M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6zM9 12l2 2 4-4'],
  ['Delivery', 'M4 8.5 12 4l8 4.5v7L12 20l-8-4.5zM4 8.5l8 4.5 8-4.5M12 13v7'],
];
const steps = ['Secure Data Extraction', 'AI Validation & Mapping', 'Migrate Data', 'CPA Review & Delivery'];
const Icon = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
const tick = 'm6.5 12.5 3.5 3.5 7.5-8';

function trackProgress(el) {
  if (el.dataset.done) return 1;
  if (el.dataset.autoplaying !== undefined) return clamp(parseFloat(el.style.getPropertyValue('--p')) || 0);
  const r = el.getBoundingClientRect();
  return clamp(-r.top / Math.max(1, r.height - window.innerHeight));
}

export default function DashStage() {
  const ref = useRef(null);

  useEffect(() => {
    const host = ref.current, track = host?.closest('[data-phone-track]');
    if (!host || !track) return;
    if (track.dataset.phoneSkip && matchMedia(track.dataset.phoneSkip).matches) return;
    const win = host.querySelector('.hp-dash'), pct = host.querySelector('.hp-dash-pct'), state = host.querySelector('.hp-dash-state');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const overlay = reduce ? null : track.querySelector('[data-screen]');
    let raf = 0, visible = false, last = '';

    const paint = time => {
      const p = reduce ? 0.45 : trackProgress(track);
      const rise = easeOut(clamp(p / 0.25));
      const zoom = easeInOut(clamp((p - 0.45) / 0.17));
      const sheet = easeInOut(clamp((p - 0.47) / 0.13));
      const progress = clamp((p - 0.16) / 0.285);
      // Fill the view by the end of the zoom (a little past the edges, so no border shows).
      const w = win.offsetWidth, h = win.offsetHeight, vw = innerWidth, vh = innerHeight;
      const full = Math.max(vw * 1.08 / w, vh * 1.08 / h);
      const s = lerp(lerp(0.86, 1, rise), full, zoom);
      const bob = reduce ? 0 : Math.sin(time / 1100) * 5 * (1 - clamp(zoom * 3));
      const y = lerp(lerp(vh * 0.7, 0, rise), -vh * 0.06, zoom) + bob;
      const rx = lerp(22, 0, rise);
      win.style.transform = `translate3d(0,${y.toFixed(1)}px,0) perspective(1600px) rotateX(${rx.toFixed(2)}deg) scale(${s.toFixed(4)})`;
      win.style.opacity = clamp(rise * 1.6).toFixed(3);
      const key = Math.round(progress * 100);
      if (key + '' !== last) {
        last = key + '';
        pct.textContent = key + '%';
        win.style.setProperty('--dp', progress.toFixed(3));
        win.dataset.step = key >= 100 ? 4 : Math.floor(progress * 4);
        state.textContent = key >= 100 ? 'Balanced' : 'AI-Validated';
      }
      if (overlay) {
        // The clip is in the overlay's own box (it moves with the sticky stage once the section scrolls away),
        // so measure the window relative to it, not to the viewport.
        const r = win.getBoundingClientRect(), o = overlay.getBoundingClientRect();
        const l = r.left - o.left, t = r.top - o.top, b = r.bottom - o.top, rt = r.right - o.left;
        const top = b - (b - t) * sheet, rad = 22 * s;
        overlay.style.clipPath = sheet <= 0 ? 'inset(50% 50% 50% 50%)'
          : sheet >= 1 && t <= 0 && l <= 0 && rt >= o.width && b >= o.height ? 'none'
          : `inset(${Math.max(0, top).toFixed(1)}px ${Math.max(0, o.width - rt).toFixed(1)}px ${Math.max(0, o.height - b).toFixed(1)}px ${Math.max(0, l).toFixed(1)}px round ${rad.toFixed(1)}px)`;
        overlay.inert = sheet < 0.98;
        // Fully under the sheet: hide the window so nothing of it can show at the edges.
        win.style.visibility = sheet >= 1 ? 'hidden' : '';
      }
    };
    const frame = time => { raf = 0; paint(time); if (visible && !reduce) raf = requestAnimationFrame(frame); };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }, { rootMargin: '40% 0px 40% 0px' });
    io.observe(track);
    if (overlay) track.dataset.screen = 'clip';
    host.dataset.state = 'ready';
    kick();
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return <div ref={ref} className="hp-phone hp-dash-stage" aria-hidden="true">
    <div className="hp-dash" data-step="0">
      <div className="hp-dash-bar">
        <span className="hp-dash-logo">W</span><b>WOW BookSwitch</b>
        <span className="hp-dash-tools"><i className="is-bell" /><i>?</i><i className="is-user" /></span>
      </div>
      <div className="hp-dash-body">
        <ul className="hp-dash-nav">{nav.map(([label, d], i) => <li key={label} className={i === 0 ? 'is-on' : undefined}><Icon d={d} />{label}</li>)}</ul>
        <div className="hp-dash-main">
          <div className="hp-dash-route">
            <span className="hp-qb"><img src="/quickbooks-brand.svg" alt="" width="777" height="205" /></span>
            <span>QuickBooks<br />Desktop</span>
            <i className="hp-dash-arrow" />
            <img className="hp-xero" src="/xero-brand.svg" alt="" width="62" height="62" />
            <span>Xero</span>
          </div>
          <div className="hp-dash-run">
            <div className="hp-dash-ring">
              <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" pathLength="100" /><circle className="is-fill" cx="60" cy="60" r="52" pathLength="100" /></svg>
              <span className="hp-dash-done"><Icon d={tick} /></span>
              <strong className="hp-dash-pct">0%</strong>
              <small className="hp-dash-state">AI-Validated</small>
            </div>
            <ol className="hp-dash-steps">{steps.map((s, i) => <li key={s} style={{ '--i': i }}><span><Icon d={tick} /></span>{s}</li>)}</ol>
          </div>
          <p className="hp-dash-pill"><Icon d="M5 6h14v14H5zM5 10h14M9 3v5M15 3v5" />1–3 Business Days Delivery</p>
        </div>
      </div>
    </div>
  </div>;
}
