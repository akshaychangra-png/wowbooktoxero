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
    // the screen the page scroll is held and the run plays on a timer to a resting state, following data-autoplay-timeline ("ms progress, ...",
    // a monotone curve through those points that starts and ends at rest; the last point is the resting state).
    // Then the scroll is released, and from there only scrolling moves it on; see below.
    const auto = new Map();
    const glide = new Map();
    // While the timer runs the page scroll is held (wheel, touch and scroll keys; Lenis stopped), then released.
    const block = e => e.preventDefault();
    const blockKeys = e => { if ([' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) e.preventDefault(); };
    let held = false;
    const holdScroll = on => {
      if (held === on) return;
      held = on;
      const fn = on ? 'addEventListener' : 'removeEventListener';
      window[fn]('wheel', block, { passive: false }); window[fn]('touchmove', block, { passive: false }); window[fn]('keydown', blockKeys);
      if (window.__lenis) on ? window.__lenis.stop() : window.__lenis.start();
    };
    const timelines = new Map();
    const timeline = el => {
      if (timelines.has(el)) return timelines.get(el);
      const pts = (el.dataset.autoplayTimeline || '0 0, 6000 1').split(',').map(s => s.trim().split(/\s+/).map(Number));
      const n = pts.length, x = pts.map(q => q[0]), y = pts.map(q => q[1]);
      // Fritsch-Carlson tangents: monotone (never runs backwards), zero speed at both ends.
      const d = x.slice(1).map((_, i) => (y[i + 1] - y[i]) / (x[i + 1] - x[i]));
      const m = x.map((_, i) => i === 0 || i === n - 1 ? 0 : d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2);
      for (let i = 0; i < n - 1; i++) {
        if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; }
        const a = m[i] / d[i], b = m[i + 1] / d[i], h = a * a + b * b;
        if (h > 9) { const k = 3 / Math.sqrt(h); m[i] = k * a * d[i]; m[i + 1] = k * b * d[i]; }
      }
      const f = ms => {
        if (ms >= x[n - 1]) return y[n - 1];
        let i = 0; while (ms > x[i + 1]) i++;
        const w = x[i + 1] - x[i], t = (ms - x[i]) / w, t2 = t * t, t3 = t2 * t;
        return (2 * t3 - 3 * t2 + 1) * y[i] + (t3 - 2 * t2 + t) * w * m[i] + (-2 * t3 + 3 * t2) * y[i + 1] + (t3 - t2) * w * m[i + 1];
      };
      const out = { f, end: x[n - 1] };
      timelines.set(el, out);
      return out;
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
        if (el.dataset.once !== undefined && !el.dataset.done && mode === 'pin' && r.height > vh * 1.5 && r.bottom <= vh + 1
          && !(glide.get(el)?.v < 0.999)) {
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
            // The timer plays up to the timeline's last point (the resting state). Past that, scrolling drives the
            // rest of the run: after a short dead zone (so the swipe that brought the section in doesn't count),
            // the remaining pin maps onto whatever progress is left, so scrolling early carries on smoothly from
            // wherever the timer has got to.
            const { f, end } = timeline(el), ms = performance.now() - auto.get(el);
            const dead = vh * 0.3, run = Math.max(1, r.height - vh - dead);
            const s = Math.min(1, Math.max(0, (-r.top - dead) / run));
            const base = f(ms), target = Math.min(1, base + s * (1 - base));
            // Once the scroll drives it, the run glides toward where the scroll says it should be (time-based
            // damping, about a third of a second to catch up) instead of jumping with each wheel step.
            const now = performance.now(), prev = glide.get(el);
            let cur = target;
            if (ms >= end && prev) cur = prev.v + (target - prev.v) * (1 - Math.exp(-Math.min(now - prev.t, 34) / 110));
            if (Math.abs(target - cur) < 0.0004) cur = target;
            glide.set(el, { v: cur, t: now });
            const v = cur.toFixed(4);
            if (last.get(el) !== v) { last.set(el, v); el.style.setProperty('--p', v); }
            if (ms < end) {
              if (window.__lenis && !window.__lenis.isStopped) window.__lenis.stop();
              if (!raf) raf = requestAnimationFrame(update);
            } else {
              holdScroll(false);
              if (cur !== target && !raf) raf = requestAnimationFrame(update);
            }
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
      io.disconnect(); cancelAnimationFrame(raf); holdScroll(false);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      root.classList.remove('hp-js');
    };
  }, []);
  return null;
}
