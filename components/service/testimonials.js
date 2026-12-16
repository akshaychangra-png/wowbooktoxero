'use client';

import { useEffect, useRef, useState } from 'react';
import { customer, testimonials, story } from '@/content/services/quickbooks-desktop-to-xero';
import { RevealText } from '@/components/motion/reveal';

const storyIcons = ['concern', 'switch', 'verified', 'recommendation'];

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
    <video ref={ref} aria-label={label} controls playsInline loading="lazy" preload="none" poster={'/' + file + '-poster.webp'} src={'/' + file + '.mp4'} />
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
            <figcaption className="tcard-person"><img className="tcard-avatar" src={customer.photo} alt="" width="160" height="160" loading="lazy" decoding="async" /><span><strong>{customer.name}</strong><span>{customer.role}</span></span></figcaption>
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
        <div className="tstory-label"><img src={'/story-icons/' + storyIcons[index] + '.webp'} width="52" height="52" alt="" loading="lazy" /><span>{label}</span></div><h4>{summary}</h4><p>“{quote}”</p>
      </li>)}</ol>
    </div>
  </section>;
}
