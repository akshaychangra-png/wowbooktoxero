'use client';

import { useEffect, useRef } from 'react';
import { useInView } from '@/components/motion/reveal';
import { BrandMark } from '@/components/layout/brand';

// Scroll story: a large centred headline settles into place, then a row of tall
// coloured cards rises in and, on wide screens, slides sideways while the stage is pinned.
// Mobile and reduced-motion users get a normal swipe row without pinning.

const tick = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" /></svg>;

// Each route supplies its own screens (content.js → copy.screens): the source system's prep checklist,
// a file upload or an OAuth connection, field mappings in that direction, a route-specific check and go-live list.
function Screen({ kind, route, screens }) {
  const mark = which => <BrandMark brand={route.brand[which]} qbClass="guide-qb-mark story-qb" xeroClass="story-xero" />;
  if (kind === 'prepare') return <div className="story-ui">
    <header>{mark('source')}{screens.prepare.title}</header>
    {screens.prepare.done.map(item => <p key={item} className="story-row done">{tick}{item}</p>)}
    <p className="story-row pending"><i />{screens.prepare.pending}</p>
  </div>;
  if (kind === 'upload') {
    const { upload } = screens;
    return <div className="story-ui">
      <header>{mark('source')}{upload.title}</header>
      <p className={'story-file story-' + upload.kind}><b>{upload.kind === 'oauth' ? mark('source') : upload.badge}</b><span>{upload.label}<small>{upload.note}</small></span><i>{upload.status}</i></p>
      <div className="story-map">
        <p className="story-map-head"><span>{route.source}</span><em aria-hidden="true" /><span>{route.target}</span></p>
        {screens.map.map(([from, to]) => <p key={from}><span>{from}</span><em>→</em><span>{to}</span></p>)}
      </div>
    </div>;
  }
  if (kind === 'validate') return <div className="story-ui">
    <header>{tick}{screens.checkTitle}</header>
    {['Trial balance', 'Balance sheet', 'Profit and loss', screens.check].map(item => <p key={item} className="story-report"><span>{item}</span><b>Matched</b></p>)}
    <p className="story-cpa"><span>CPA</span>Accountant review complete</p>
  </div>;
  return <div className="story-ui">
    <header>{mark('target')}Ready in {route.target}</header>
    <p className={'story-ready is-' + route.brand.target}><strong>Books handed over</strong><small>Migration report included</small></p>
    {screens.golive.map(item => <p key={item} className="story-row todo"><i />{item}</p>)}
  </div>;
}

export default function ProcessStory({ steps, route, screens, intro }) {
  const section = useRef(null);
  const track = useRef(null);
  const [headRef, headIn] = useInView({ threshold: 0.6 });
  const [rowRef, rowIn] = useInView({ threshold: 0.15 });

  useEffect(() => {
    const root = section.current;
    const row = track.current;
    const wide = matchMedia('(min-width: 851px) and (min-height: 800px) and (prefers-reduced-motion: no-preference)');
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
        <p className="story-title" aria-hidden="true">Migrate<span>.</span></p>
        <h2 id="process-title" className="story-intro">{intro}</h2>
      </div>
      <div className="story-viewport">
        <ol ref={node => { track.current = node; rowRef.current = node; }} className={'story-track' + (rowIn ? ' is-in' : '')}>
          {steps.map(({ title, lead, body, ui }, index) => <li key={title} className={'story-card story-card-' + index} style={{ '--i': index }}>
            <span className="story-step">0{index + 1}</span>
            <h3>{title}</h3>
            <p className="story-lead">{lead}</p>
            <p>{body}</p>
            <div className="story-device" aria-hidden="true"><Screen kind={ui} route={route} screens={screens} /></div>
          </li>)}
        </ol>
      </div>
    </div>
  </section>;
}
