'use client';

import { Fragment, createElement, useEffect, useRef, useState } from 'react';

// Shared in-view hook. Fires once; reduced-motion users see the end state at once.
export function useInView(options = { threshold: 0.35 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, options);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
}

// Word-by-word headline reveal: each word rises out of a mask and sharpens from a blur.
// `lines` lets a headline split over offset lines, like the reference's staggered titles.
// Words that get the looping highlight wherever they appear in a revealed heading.
const KEY_WORDS = /^(Xero|accuracy|protected|refund|guarantee|complex)[?.,!]?$/i;

export function RevealText({ as = 'h2', text, lines, className = '', ...props }) {
  const [ref, inView] = useInView({ threshold: 0.4, rootMargin: '0px 0px -8% 0px' });
  const rows = lines ?? [text];
  let index = 0;
  return createElement(as, {
    ref,
    className: ['reveal-text', lines ? 'reveal-text-offset' : '', inView ? 'is-in' : '', className].filter(Boolean).join(' '),
    'aria-label': rows.join(' '),
    ...props,
  }, rows.map((row, rowIndex) => <span className="reveal-row" key={rowIndex} aria-hidden="true">
    {row.split(' ').map((word, wordIndex) => <Fragment key={wordIndex}>{wordIndex > 0 && ' '}<span className={'reveal-word' + (KEY_WORDS.test(word) ? ' kw' : '')}><span style={{ '--i': index++ }}>{word}</span></span></Fragment>)}
  </span>));
}

// Scroll-linked progress for one element: sets --p from 0 (its top meets the viewport bottom)
// to 1 (its bottom meets the viewport top), and --q from 0 to 1 while its top travels from the
// viewport bottom to the viewport top. Reduced-motion users get the settled state (--p .5, --q 1).
export function useScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.style.setProperty('--p', '0.5');
      node.style.setProperty('--q', '1');
      return;
    }
    let frame = 0;
    function update() {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const vh = innerHeight;
      const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const q = Math.min(1, Math.max(0, (vh - rect.top) / vh));
      node.style.setProperty('--p', p.toFixed(4));
      node.style.setProperty('--q', q.toFixed(4));
    }
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, []);
  return ref;
}
