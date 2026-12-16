'use client';

import { useEffect } from 'react';

// One scroll driver for the homepage.
// [data-track="pin"]  sets --p from 0 to 1 while a tall section's sticky child is pinned.
// [data-track="pass"] sets --p from 0 (section top enters at the bottom) to 1 (section bottom leaves at the top).
// [data-reveal] gets .is-in once it enters the viewport; CSS does the blur-to-sharp entrance.
// With reduced motion, everything is revealed at once and --p is fixed at its resting value.
export default function HomeMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add('hp-js');
    const reveals = [...document.querySelectorAll('[data-reveal]')];
    const tracks = [...document.querySelectorAll('[data-track]')];
    if (reduce) {
      reveals.forEach(el => el.classList.add('is-in'));
      tracks.forEach(el => el.style.setProperty('--p', el.dataset.rest ?? '0.5'));
      return () => root.classList.remove('hp-js');
    }

    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    }), { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });
    reveals.forEach(el => io.observe(el));

    let raf = 0;
    const last = new Map();
    // Autoplay pins (data-autoplay="<media query>"): where the query matches, once the section reaches the top of
    // the screen the page scroll is held and the run plays to its end on a timer (AUTOPLAY_MS); then the section
    // collapses to one screen at its end state and scrolling resumes.
    const AUTOPLAY_MS = 11000;
    const auto = new Map();
    const ease = t => t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
    const block = e => e.preventDefault();
    const blockKeys = e => { if ([' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) e.preventDefault(); };
    const holdScroll = on => {
      const fn = on ? 'addEventListener' : 'removeEventListener';
      window[fn]('wheel', block, { passive: false }); window[fn]('touchmove', block, { passive: false }); window[fn]('keydown', blockKeys);
      if (window.__lenis) on ? window.__lenis.stop() : window.__lenis.start();
    };
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of tracks) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const mode = el.dataset.track;
        // Play-once pins (data-once): when the pinned run ends, the section collapses to one screen at its end
        // state, with the scroll position moved by the same amount so nothing jumps. Scrolling back up then goes
        // straight past it instead of replaying the animation in reverse.
        if (el.dataset.once !== undefined && !el.dataset.done && mode === 'pin' && r.height > vh * 1.5 && r.bottom <= vh + 1) {
          const before = el.offsetHeight;
          el.dataset.done = '1';
          const delta = before - el.offsetHeight, target = window.scrollY - delta;
          if (window.__lenis) window.__lenis.scrollTo(target, { immediate: true, force: true });
          else window.scrollTo({ top: target, behavior: 'instant' });
          el.style.setProperty('--p', '1'); last.set(el, '1.0000');
          continue;
        }
        if (el.dataset.done) continue;
        if (el.dataset.autoplay && mode === 'pin' && matchMedia(el.dataset.autoplay).matches) {
          if (!auto.has(el) && r.top <= 0 && r.bottom > vh) {
            const top = window.scrollY + r.top;
            if (window.__lenis) window.__lenis.scrollTo(top, { immediate: true, force: true }); else window.scrollTo({ top, behavior: 'instant' });
            auto.set(el, performance.now()); el.dataset.autoplaying = ''; holdScroll(true);
          }
          if (auto.has(el)) {
            const t = Math.min(1, (performance.now() - auto.get(el)) / AUTOPLAY_MS);
            const v = ease(t).toFixed(4);
            if (last.get(el) !== v) { last.set(el, v); el.style.setProperty('--p', v); }
            if (t < 1) { if (window.__lenis && !window.__lenis.isStopped) window.__lenis.stop(); if (!raf) raf = requestAnimationFrame(update); }
            else { el.dataset.done = '1'; delete el.dataset.autoplaying; holdScroll(false); }
            continue;
          }
        }
        const p = mode === 'pin' ? -r.top / Math.max(1, r.height - vh)
          : mode === 'exit' ? window.scrollY / Math.max(1, r.height)
          : (vh - r.top) / (vh + r.height);
        const v = Math.min(1, Math.max(0, p)).toFixed(4);
        if (last.get(el) !== v) { last.set(el, v); el.style.setProperty('--p', v); }
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      io.disconnect(); cancelAnimationFrame(raf); if (auto.size) holdScroll(false);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      root.classList.remove('hp-js');
    };
  }, []);
  return null;
}
