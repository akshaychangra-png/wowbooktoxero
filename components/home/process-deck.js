'use client';

import { useEffect, useRef, useState } from 'react';

// The four-stage process as a row of overlapping cards in step order. The open card widens in place to show a
// dark content panel; the cards before it stack on the left and the ones after it on the right, so moving from
// one step to the next reads as the next card opening, never a card jumping to the front. Hovering a closed
// card lifts it; clicking opens it. On desktop the section pins and scroll position picks the open step (1 to 4),
// then the page moves on; clicking a card scrolls to its step. On phones (an accordion) it advances on its own
// while in view until someone interacts.
export default function ProcessDeck({ steps }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hold, setHold] = useState(false);
  const [inView, setInView] = useState(false);
  const [swap, setSwap] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setAuto(false); return; }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.45 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  // Desktop: scroll drives the open step while the section is pinned.
  useEffect(() => {
    const wide = matchMedia('(min-width: 961px)');
    const section = ref.current?.closest('.hp-process');
    if (!section) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      // Once played (the section collapses after step 4, see motion.js), the cards are left to the visitor.
      if (!wide.matches || section.dataset.done) { delete section.dataset.scrub; return; }
      section.dataset.scrub = '1';
      setAuto(false);
      const r = section.getBoundingClientRect(), run = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / run));
      const next = Math.min(steps.length - 1, Math.floor(p * steps.length));
      setActive(a => { if (a !== next) setSwap(s => s + 1); return next; });
    };
    const onScroll = () => { raf ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [steps.length]);

  useEffect(() => {
    if (!auto || hold || !inView) return;
    const id = setTimeout(() => { setActive(a => (a + 1) % steps.length); setSwap(s => s + 1); }, 5600);
    return () => clearTimeout(id);
  }, [auto, hold, inView, active, steps.length]);

  // The newly opened card's panel fades in while the card widens (Web Animations, so focus is kept).
  useEffect(() => {
    if (!swap || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ref.current?.querySelector('.hp-card.is-open .hp-card-panel')?.animate([
      { opacity: 0, transform: 'translateX(24px)' }, { opacity: 1, transform: 'none' },
    ], { duration: 520, delay: 260, easing: 'cubic-bezier(.2,.75,.2,1)', fill: 'backwards' });
  }, [swap]);

  const pick = i => {
    setAuto(false);
    const section = ref.current?.closest('.hp-process');
    if (section?.dataset.scrub) {
      // Scroll to the middle of that step's stretch; the scroll handler then opens it.
      const run = section.offsetHeight - window.innerHeight;
      const top = section.getBoundingClientRect().top + window.scrollY + run * (i + 0.5) / steps.length;
      if (window.__lenis) window.__lenis.scrollTo(top, { duration: 0.9 });
      else window.scrollTo({ top, behavior: 'smooth' });
      return;
    }
    if (i !== active) { setActive(i); setSwap(s => s + 1); }
  };

  return <div ref={ref} className="hp-deck" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
    <div className="hp-stack">
      {steps.map((step, i) => {
        const open = i === active;
        return <article key={step.tab} className={'hp-card hp-tone-' + i + (open ? ' is-open' : '')} style={{ '--i': i }} data-side={i < active ? 'before' : i > active ? 'after' : 'open'} data-last={i === steps.length - 1 || undefined}>
          <div className="hp-card-face">
            <button type="button" className="hp-card-head" aria-expanded={open} aria-controls={'hp-step-' + i} onClick={() => pick(i)}>
              <span className="hp-card-num">Step {i + 1}</span>
              <span className="hp-card-title">{step.tab}</span>
              {!open && <span className="hp-card-more" aria-hidden="true">View step <b>→</b></span>}
            </button>
            <div className="hp-card-panel" id={'hp-step-' + i} hidden={!open}>
              <div className="hp-card-art" aria-hidden="true">
                <span className="hp-orbit"><i /><i /><i /></span>
                <img src={'/icons3d/' + step.icon + '.webp'} alt="" width="200" height="200" loading="lazy" decoding="async" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <ul>{step.points.map(point => <li key={point}>{point}</li>)}</ul>
            </div>
          </div>
          {open && auto && <span className="hp-card-timer" key={'t' + active} data-paused={hold || !inView ? '1' : undefined} />}
        </article>;
      })}
    </div>
    <div className="hp-deck-dots" aria-hidden="true">{steps.map((s, i) => <i key={s.tab} className={i === active ? 'is-on' : undefined} />)}</div>
  </div>;
}
