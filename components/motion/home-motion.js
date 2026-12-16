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
    // Autoplay pins (data-autoplay="<media query>"): where the query matches, the run plays to its end on a timer
    // once the section reaches the top of the screen, so one swipe is enough; scrolling further only speeds it up.
    const AUTOPLAY_MS = 2600;
    const autoStart = new Map();
    const ease = t => t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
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
        const p = mode === 'pin' ? -r.top / Math.max(1, r.height - vh)
          : mode === 'exit' ? window.scrollY / Math.max(1, r.height)
          : (vh - r.top) / (vh + r.height);
        let q = p;
        if (el.dataset.autoplay && matchMedia(el.dataset.autoplay).matches) {
          if (!autoStart.has(el) && r.top <= vh * 0.05) { autoStart.set(el, performance.now()); el.dataset.autoplaying = ''; }
          if (autoStart.has(el)) {
            const t = Math.min(1, (performance.now() - autoStart.get(el)) / AUTOPLAY_MS);
            q = Math.max(p, ease(t));
            if (t < 1 && !raf) raf = requestAnimationFrame(update);
          }
        }
        const v = Math.min(1, Math.max(0, q)).toFixed(4);
        if (last.get(el) !== v) { last.set(el, v); el.style.setProperty('--p', v); }
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      io.disconnect(); cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      root.classList.remove('hp-js');
    };
  }, []);
  return null;
}
