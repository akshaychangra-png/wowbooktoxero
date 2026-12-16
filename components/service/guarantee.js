'use client';

import { useEffect, useRef, useState } from 'react';
import { Callout } from '@/components/service/migration-hero';
import { RevealText } from '@/components/motion/reveal';
import { quoteUrl } from '@/lib/site';

// The accuracy guarantee, made the focus of its section: a large 95% that counts up when it comes
// into view, the three reports it is measured against, then the guarantee video with callouts on
// both sides (same pattern as the walkthrough at the top) and the live page's "most complex file" offer.
function useCountUp(target) {
  const ref = useRef(null);
  const [value, setValue] = useState(target);
  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setValue(0);
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = now => {
        const t = Math.min(1, (now - start) / 1400);
        setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: .6 });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [target]);
  return [ref, value];
}

export default function Guarantee({ route, challenge }) {
  const [countRef, value] = useCountUp(95);
  const video = useRef(null);
  useEffect(() => {
    const player = video.current;
    if (!player || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) { player.pause(); return; }
      if (started) return;
      started = true;
      player.muted = true;
      player.play().catch(() => {});
    }, { threshold: .55 });
    observer.observe(player);
    return () => observer.disconnect();
  }, []);
  return <section className="band proof-band guarantee" id="guarantee"><div className="wrap section">
    <div className="g-hero">
      <span className="eyebrow">Our guarantee</span>
      <div className="g-figure" ref={countRef} aria-label="95% accuracy">
        <span className="g-ring" aria-hidden="true" style={{ '--g': value }} />
        <span className="g-num" aria-hidden="true">{value}<small>%</small></span>
      </div>
      <RevealText className="g-title" text="accuracy, or a full refund" />
      <p className="g-lead">We check your figures before handover. If the conversion doesn’t reach 95% accuracy, you get your money back.</p>
      <ul className="g-measures" aria-label="Accuracy is measured against">
        <li><span aria-hidden="true">✓</span>Trial balance</li>
        <li><span aria-hidden="true">✓</span>Balance sheet</li>
        <li><span aria-hidden="true">✓</span>Profit &amp; loss</li>
      </ul>
    </div>
    <div className="walkthrough-layout g-layout">
      <div className="walkthrough-notes">
        <Callout icon="scale" title="Measured on your reports">Accuracy is checked against your trial balance, balance sheet, and P&amp;L.</Callout>
        <Callout icon="check" title="AI validation first">AI compares every account balance between {route.source} and {route.target}.</Callout>
      </div>
      <div className="walkthrough-player g-player">
        <video ref={video} aria-label="How the conversion guarantee works" controls playsInline muted loading="lazy" preload="none" poster="/guarantee-poster.webp" src="/guarantee.mp4" />
        <span className="g-badge" aria-hidden="true"><b>95%</b>or full refund</span>
      </div>
      <div className="walkthrough-notes">
        <Callout icon="review" title="CPA review before handover">An accountant reviews anomalies and applies correcting entries.</Callout>
        <Callout icon="refund" title="Full refund if we miss">Below 95% accuracy, you get your money back.</Callout>
      </div>
    </div>
    <div className="g-challenge">
      <span className="g-challenge-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3 2.5 8 12 13l9.5-5zM2.5 12.5 12 17.5l9.5-5M2.5 16.5 12 21.5l9.5-5" /></svg></span>
      <div><h2>Send us your most complex file.</h2><p>We invite your messiest {challenge}. We’ll convert it to {route.target} with 95%+ accuracy or give you a full refund.</p></div>
      <a className="hx-btn hx-btn-primary" href={quoteUrl}>Get started now <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-5-5 5 5-5 5" /></svg></a>
    </div>
  </div></section>;
}
