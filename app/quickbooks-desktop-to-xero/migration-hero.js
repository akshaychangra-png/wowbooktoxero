'use client';

import { RevealText, useScrollProgress } from './reveal';

import { useEffect, useRef, useState } from 'react';

const stages = ['Connect QuickBooks', 'Validate & transfer', 'Ready in Xero'];

export function MigrationHero() {
  const [progress, setProgress] = useState(100);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame;
    let start;
    function tick(now) {
      start ??= now;
      const elapsed = Math.min(1, ((now - start) % 4000) / 2800);
      setProgress(Math.round(100 * elapsed));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  const active = progress === 100 ? 2 : progress >= 33 ? 1 : 0;
  return <figure className="migration-demo" aria-label="Illustration of data moving from QuickBooks Desktop to Xero">
    <div className="demo-device" aria-hidden="true">
      <div className="demo-screen">
        <div className="demo-status"><span>{progress === 100 ? 'Transfer complete' : 'Migrating your data'}</span><div className="demo-ring" style={{ '--progress': progress + '%' }}><strong>{progress}%</strong></div></div>
        <div className="demo-stream"><span>≡</span><span>▤</span><span>▥</span></div>
      </div>

    </div>
    <ol className="demo-steps">{stages.map((stage, index) => <li key={stage} data-reached={index <= active}><span>{index < active || progress === 100 ? '✓' : index + 1}</span>{stage}</li>)}</ol>
    <figcaption>Illustrative migration preview</figcaption>
  </figure>;
}

export function MigrationWalkthrough() {
  const video = useRef(null);
  const entered = useRef(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const player = video.current;
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        player.pause();
        return;
      }
      if (entered.current) return;
      entered.current = true;
      player.play().catch(() => {});
    }, { threshold: .5 });
    observer.observe(player);
    return () => observer.disconnect();
  }, []);



  const stage = useScrollProgress();
  return <section ref={stage} className="walkthrough wrap" id="walkthrough">
    <div className="walkthrough-copy">
      <RevealText text="See how your books move to Xero" />
      <p>Watch the QuickBooks Desktop to Xero migration walkthrough.</p>

    </div>
    <div className="walkthrough-layout">
      <div className="walkthrough-notes">
        <Callout icon="file" title="Prepare your Desktop file">Reconcile accounts and agree on a cutover date.</Callout>
        <Callout icon="transfer" title="Map your data to Xero">Carry supported accounts and transaction history across.</Callout>
      </div>
      <div className="walkthrough-player">
      <video ref={video} aria-label="QuickBooks Desktop to Xero migration walkthrough" controls muted playsInline loading="lazy" preload="none" poster="/migration-poster.webp" src="/migration.mp4" onTimeUpdate={event => {
        const { currentTime, duration } = event.currentTarget;
        if (Number.isFinite(duration) && duration > 0) setProgress(currentTime / duration);
      }} />
      <div className="walkthrough-progress" role="progressbar" aria-label="Walkthrough playback" aria-valuenow={Math.round(progress * 100)}><span style={{ width: progress * 100 + '%' }} /></div>
      </div>
      <div className="walkthrough-notes">
        <Callout icon="check" title="Cross-check the reports">AI compares your trial balance, balance sheet, and P&amp;L.</Callout>
        <Callout icon="review" title="CPA review before handover">An accountant reviews discrepancies before your books move to Xero.</Callout>
      </div>
    </div>
  </section>;
}

const icons = {
  file: 'M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6',
  transfer: 'M3 8h17m-4-4 4 4-4 4M21 16H4m4-4-4 4 4 4',
  check: 'M12 2l8 4v6c0 5-8 10-8 10S4 17 4 12V6z M8 12l3 3 5-6',
  review: 'M9 6h11M9 12h11M9 18h11M3 6l1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2',
  scale: 'M12 3v18M7 21h10M4 7h16M4 7l-2.5 6a3 3 0 0 0 5 0zM20 7l-2.5 6a3 3 0 0 0 5 0z',
  refund: 'M3 12a9 9 0 1 0 3-6.7M3 4v4h4M12 7.5v9M14.5 9.5c-.4-.9-1.3-1.4-2.5-1.4-1.5 0-2.5.8-2.5 1.9 0 2.6 5 1.4 5 4 0 1.1-1 1.9-2.5 1.9-1.3 0-2.2-.5-2.6-1.4',
  stack: 'M12 3 2.5 8 12 13l9.5-5zM2.5 12.5 12 17.5l9.5-5M2.5 16.5 12 21.5l9.5-5',
};

export function Callout({ icon, title, children }) {
  return <article className="walkthrough-callout">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[icon]} /></svg>
    <h3>{title}</h3><p>{children}</p>
  </article>;
}
