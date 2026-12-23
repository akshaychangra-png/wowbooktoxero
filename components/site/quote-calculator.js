'use client';

import { useEffect, useState } from 'react';
import Estimate from '@/components/service/estimate';

// The live "Migration Path" selector in front of the service pages' estimate calculator.
const routes = [
  { source: 'QuickBooks Desktop', target: 'Xero' },
  { source: 'QuickBooks Desktop', target: 'QuickBooks Online' },
  { source: 'QuickBooks Online', target: 'Xero' },
  { source: 'Xero', target: 'QuickBooks Online' },
];

export default function QuoteCalculator({ pricing }) {
  const [index, setIndex] = useState(0);

  // Give the hero a brief introduction, without overriding navigation or user input.
  useEffect(() => {
    if (location.hash || window.scrollY > 0 ||
        performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return;

    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      controller.abort();
      if (location.hash || window.scrollY > 0) return;
      const card = document.querySelector('#estimate .calculator');
      if (!card) return;
      const offset = (document.querySelector('.lh')?.offsetHeight ?? 0) + 16;
      const top = card.getBoundingClientRect().top - offset;
      if (top <= 0) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.scrollTo({ top, behavior: 'instant' });
      } else if (window.__lenis) {
        window.__lenis.scrollTo(top, { duration: 0.65 });
      } else {
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 950);

    const cancel = () => {
      clearTimeout(timer);
      controller.abort();
    };
    for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'pagehide']) {
      window.addEventListener(event, cancel, { passive: true, signal: controller.signal });
    }
    return cancel;
  }, []);
  return <>
    <div className="sp-chips" role="radiogroup" aria-label="Migration path">
      {routes.map((route, n) => <a key={n} href="#estimate" role="radio" aria-checked={n === index} aria-current={n === index ? 'true' : undefined} onClick={event => { event.preventDefault(); setIndex(n); }}>{route.source} → {route.target}</a>)}
    </div>
    <Estimate key={index} route={routes[index]} pricing={pricing} />
  </>;
}
