'use client';

import { useEffect } from 'react';

// Scroll-driven loading for everything below the hero, in the spirit of the reference video:
// 1. each section rises and unmasks as it enters the viewport;
// 2. inside it, the eyebrow, intro text and buttons follow one after another;
// 3. cards in a row then come in one by one (also in sideways swipe rows on mobile);
// 4. big section headings scale up with the scroll position (--v from 0 to 1) while they enter.
// Classes are added here rather than in markup, so without JavaScript nothing is hidden.
const SECTIONS = 'main > section:not(.hx):not(.process-story), main > .guide-dark, .site-footer';
const TEXT = ':is(.eyebrow, h2 + p, .scope-head > p, .walkthrough-copy > p, .closing-note, .faq-contact, .actions, .security-panel h3)';
const ITEMS = [
  '.walkthrough-player', '.calculator', '.exclusion-grid > li', '.security-panel li',
  '.guide-data-grid > article', '.guide-stage-grid > article', '.guide-links > article',
  '.tcard', '.tstory-grid > li', '.video-story', '.faq details',
].join(',');
const SCRUB = '.scope-head h2, .guide-heading h2, .closing-title, main > section h2.big, .walkthrough-copy h2, .faq > h2, .proof-band h2';

// Slow-moving star field behind the dark sections (decorative; skipped for reduced motion).
const STARRY = '.story-stage, .guide-dark, .closing, .g-challenge';

export default function ScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll(STARRY).forEach(node => {
      if (node.querySelector(':scope > .stars')) return;
      const stars = document.createElement('div');
      stars.className = 'stars';
      stars.setAttribute('aria-hidden', 'true');
      stars.innerHTML = '<i></i><i></i><i></i>';
      node.prepend(stars);
    });
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const node = entry.target;
        node.classList.add('sr-in');
        if (node.dataset.srRow) node.querySelectorAll(':scope > .sr-item').forEach(item => item.classList.add('sr-in'));
        observer.unobserve(node);
      }
    }, { threshold: 0.1, rootMargin: '0px 0px -10% 0px' });

    document.querySelectorAll(SECTIONS).forEach(section => {
      section.classList.add('sr');
      section.querySelectorAll(TEXT).forEach((node, index) => {
        node.style.setProperty('--sr-t', Math.min(index, 5));
        node.classList.add('sr-text');
      });
      observer.observe(section);
    });

    // Cards are revealed with the row that holds them, so off-screen cards in swipe rows still load.
    const rows = new Map();
    document.querySelectorAll(ITEMS).forEach(node => {
      const row = node.parentElement;
      const index = rows.get(row) ?? 0;
      rows.set(row, index + 1);
      node.style.setProperty('--sr-i', index % 8);
      node.classList.add('sr-item');
    });
    rows.forEach((_, row) => { row.dataset.srRow = '1'; observer.observe(row); });

    // Scroll-scrubbed headings: --v is 0 when the heading's top meets the viewport bottom and
    // reaches 1 once it is 45% of the way up the screen.
    const scrub = [...document.querySelectorAll(SCRUB)];
    scrub.forEach(node => node.classList.add('sr-scrub'));
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = innerHeight;
      for (const node of scrub) {
        const top = node.getBoundingClientRect().top;
        if (top > vh * 1.2 || top < -vh) continue;
        node.style.setProperty('--v', Math.min(1, Math.max(0, (vh - top) / (vh * .55))).toFixed(3));
      }
    };
    // Video callouts arrive one at a time as the video scrolls through the screen:
    // left 1, right 1, left 2, right 2. Scrolling back up sends them out again.
    const layouts = [...document.querySelectorAll('.walkthrough-layout')].map(layout => {
      const [left, right] = layout.querySelectorAll(':scope > .walkthrough-notes');
      const order = [left?.children[0], right?.children[0], left?.children[1], right?.children[1]].filter(Boolean);
      order.forEach((card, index) => { card.classList.add('co'); card.classList.add(left?.contains(card) ? 'co-l' : 'co-r'); card.dataset.co = index; });
      return { layout, order };
    });
    const updateCallouts = () => {
      const vh = innerHeight;
      for (const { layout, order } of layouts) {
        const rect = layout.getBoundingClientRect();
        const progress = (vh * .9 - rect.top) / (rect.height * .9);
        order.forEach((card, index) => card.classList.toggle('co-in', progress > .12 + index * .17));
      }
    };
    const scrubAndCallouts = update;
    const onScroll = () => { frame ||= requestAnimationFrame(() => { scrubAndCallouts(); updateCallouts(); }); };
    update();
    updateCallouts();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { observer.disconnect(); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, []);
  return null;
}
