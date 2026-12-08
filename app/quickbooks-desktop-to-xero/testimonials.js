'use client';

import { useEffect, useRef, useState } from 'react';
import { customer, testimonials, story } from './content';
import { RevealText } from './reveal';

const storyIconPaths = [
  'M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M12 8v4m0 2h.01',
  'M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4',
  'M6 3h8l4 4v14H6z M14 3v5h4 M9 14l2 2 4-4',
  'M4 5h16v11H9l-5 4z M9 10l2 2 4-4',
];

// Customer story carousel: video on the left, route, quote and name on the right.
// Each card's player is standalone: muted autoplay is attempted in view and paused out of view.
function CardVideo({ file, orientation, label }) {
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
    }, { threshold: 0.4 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return <div className={'tcard-media tcard-media-' + orientation}>
    <video ref={ref} aria-label={label} controls playsInline preload="none" poster={'/' + file + '-poster.jpg'} src={'/' + file + '.mp4'} />
  </div>;
}

export default function Testimonials() {
  const track = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const row = track.current;
    const cards = [...row.children];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(cards.indexOf(entry.target)); });
    }, { root: row, threshold: 0.6 });
    cards.forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, []);
  function go(index) {
    const row = track.current;
    const target = row.children[(index + testimonials.length) % testimonials.length];
    row.scrollTo({ left: target.offsetLeft - row.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  return <section className="testimonials" id="stories" aria-labelledby="stories-title">
    <div className="wrap tstories-head">
      <div><span className="eyebrow">Customer stories</span><RevealText id="stories-title" lines={['What our customers', 'say about the switch.']} /></div>
      <div className="tbadge"><span className="tbadge-route" aria-hidden="true"><span className="guide-qb-mark"><img src="/quickbooks-brand.svg" alt="" /></span><b>→</b><img src="/xero-brand.svg" alt="" /></span><div><strong>{customer.project}</strong><small>{customer.role}</small></div></div>
    </div>
    <div className="tcarousel">
      <ol ref={track} className="ttrack" aria-label="Customer testimonials">
        {testimonials.map((item, index) => <li key={index} className={'tcard' + (item.video ? '' : ' tcard-text')} aria-label={`Testimonial ${index + 1} of ${testimonials.length}`}>
          {item.video ? <CardVideo file={item.video} orientation={item.orientation} label={item.label} /> : <div className="tcard-media tcard-figure" aria-hidden="true"><strong>6</strong><span>QuickBooks Desktop files<br />moved to Xero</span></div>}
          <figure className="tcard-body">
            <div className="tcard-route"><span className="guide-qb-mark"><img src="/quickbooks-brand.svg" alt="" /></span>QuickBooks Desktop<span aria-hidden="true">→</span><img src="/xero-brand.svg" alt="" />Xero</div>
            <p className="tcard-project">Project: {customer.project}</p>
            <blockquote><p>“{item.quote}”</p></blockquote>
            <figcaption><strong>{customer.name}</strong><span>{customer.role}</span></figcaption>
          </figure>
        </li>)}
      </ol>
      <div className="wrap tcontrols">
        <div className="tdots">{testimonials.map((_, index) => <button key={index} type="button" aria-label={`Show testimonial ${index + 1}`} aria-current={active === index} onClick={() => go(index)} />)}</div>
        <div className="tarrows"><button type="button" aria-label="Previous testimonial" onClick={() => go(active - 1)}>←</button><button type="button" aria-label="Next testimonial" onClick={() => go(active + 1)}>→</button></div>
      </div>
    </div>
    <div className="wrap tstory">
      <h3>Joni’s story, in Joni’s own words</h3>
      <ol className="tstory-grid mobile-swipe" role="region" aria-label="Joni’s story in four steps" tabIndex={0}>{story.map(([label, summary, quote], index) => <li key={label}>
        <div className="tstory-label"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={storyIconPaths[index]} /></svg><span>{label}</span></div><h4>{summary}</h4><p>“{quote}”</p>
      </li>)}</ol>
    </div>
  </section>;
}
