'use client';

import { useState } from 'react';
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
  return <>
    <div className="sp-chips" role="radiogroup" aria-label="Migration path">
      {routes.map((route, n) => <a key={n} href="#estimate" role="radio" aria-checked={n === index} aria-current={n === index ? 'true' : undefined} onClick={event => { event.preventDefault(); setIndex(n); }}>{route.source} → {route.target}</a>)}
    </div>
    <Estimate key={index} route={routes[index]} pricing={pricing} />
  </>;
}
