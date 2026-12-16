'use client';

import { useEffect, useRef } from 'react';
import { BrandMark } from '@/components/layout/brand';

// Hero from the mockup: route pill and big headline in the middle, feature chips on two faint
// arcs either side, then a laptop that sits straight on the page (no frame), with the QuickBooks
// and Xero panels, data tiles flowing between them, and animated waves along the bottom.
// --s goes from 0 to 1 over the first screen of scrolling: chips drift out, the laptop settles.
const chips = [
  { side: 'l', icon: 'users', tone: 'green', text: ['Customers', '& vendors'], x: '3%', y: '20%' },
  { side: 'l', icon: 'layers', tone: 'blue', text: ['Chart of', 'accounts'], x: '5%', y: '62%' },
  { side: 'r', icon: 'doc', tone: 'teal', text: ['Invoices', '& bills'], x: '3%', y: '24%' },
  { side: 'r', icon: 'sync', tone: 'green', text: ['All key data', 'transferred'], x: '5%', y: '64%' },
];

const paths = {
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .7 3.2 2.4 3.5 5.2',
  layers: 'M12 3 2.5 8 12 13l9.5-5zM2.5 12.5 12 17.5l9.5-5M2.5 16.5 12 21.5l9.5-5',
  bars: 'M4 20V13M9.3 20V9M14.6 20V11M20 20V5M3 20.5h18',
  doc: 'M6 3h8.5L19 7.5V21H6zM14 3v5h5M9 12h7M9 16h7',
  shield: 'M12 2.5 19.5 6v6c0 4.6-3.2 8-7.5 9.5C7.7 20 4.5 16.6 4.5 12V6zM8.5 12l2.5 2.5 4.5-5',
  sync: 'M20 11a8 8 0 0 0-14.6-4.5M4 4v3.5h3.5M4 13a8 8 0 0 0 14.6 4.5M20 20v-3.5h-3.5',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 21c.8-4 3.6-6 7.5-6s6.7 2 7.5 6',
  table: 'M3.5 5h17v14h-17zM3.5 10h17M3.5 14.5h17M9.5 5v14M15 5v14',
  box: 'M12 2.8 20.5 7.5v9L12 21.2l-8.5-4.7v-9zM3.8 7.6 12 12.2l8.2-4.6M12 12.2v9',
  bank: 'M3 9.5 12 4l9 5.5M5 10v8M9.7 10v8M14.3 10v8M19 10v8M3 20h18',
  chart: 'M4 19 9 13l4 3 7-9M15 7h5v5',
  clip: 'M20 11.5 12 19.5a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L9.7 17.2a1.7 1.7 0 0 1-2.4-2.4L15 7',
  repeat: 'M17 2.5 20.5 6 17 9.5M3.5 11V9.5A3.5 3.5 0 0 1 7 6h13.5M7 21.5 3.5 18 7 14.5M20.5 13v1.5A3.5 3.5 0 0 1 17 18H3.5',
  checkCircle: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.3l2.7 2.7L16 9.5',
  wallet: 'M4 6.5h14.5a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2H5.5A2 2 0 0 1 3.5 18V6a2 2 0 0 1 2-2H17M16 13.5h.01',
  report: 'M5 3.5h14v17H5zM8.5 16.5v-3M12 16.5v-6M15.5 16.5V8',
};

export const Icon = ({ name }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;

// --s: 0 to 1 over the first screen of scrolling (the headline block drifts up and the chips part).
// Measure the stationary stage wrapper so the rise does not feed back into its own progress.
function useHeroScroll() {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const stage = node.querySelector('.hx-stage');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { stage?.style.setProperty('--e', '1'); return; }
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = stage?.getBoundingClientRect().top;
      node.style.setProperty('--s', Math.min(1, scrollY / innerHeight).toFixed(4));
      if (top !== undefined) {
        stage.style.setProperty('--e', Math.min(1, Math.max(0, (innerHeight - top) / Math.min(240, innerHeight * .35))).toFixed(4));
      }
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, []);
  return ref;
}

// The laptop is a pre-rendered 3D sequence. When it comes into view it opens on its own timer (not tied to
// scroll speed), stays open, and then the live screen, panels and stream fade in. Everything after the
// first render is driven by refs and CSS, so React does not re-render while it animates.
const FRAMES = 48;
const OPEN_MS = 1700;
const frameSrc = i => `/laptop/l${String(i).padStart(2, '0')}.webp`;
function openingProgress(progress) {
  const eased = progress < .5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
  return .85 * eased + .15 * progress;
}
// Screen center (% of the render) and vertical foreshortening at key lid frames.
const screenPoses = [
  [21, 54, 38, .32], [22, 54, 35, .52], [25, 53, 30, .86],
  [28, 53.5, 31, 1], [31, 51.5, 33.5, 1],
  [34, 52, 36, 1], [38, 51.5, 39, 1], [42, 51, 40, 1], [47, 50, 40.5, 1],
];
// The four migration stages: label, the progress at which each one completes, and the screen status while it runs.
const stagesFor = target => [
  ['Extraction', 25, 'Extracting securely…'],
  ['Conversion', 50, `Converting to ${target}…`],
  ['Validation', 75, 'Validating figures…'],
  ['Migration', 100, `Migrating to ${target}…`],
];
// Stream colours follow the destination brand.
const streamTones = {
  xero: ['#7fe3ff', '#49c6ff', '#2f7cff', '#3d8bff'],
  qb: ['#b6f0a8', '#5cc94a', '#2ca01c', '#2ca01c'],
};
const LOCK = 'M7 10.5V8a5 5 0 0 1 10 0v2.5M5.5 10.5h13v10h-13zM12 14.5v2.5';
const STREAM = 'M445 505C610 600 800 585 980 540S1130 470 1175 455';

function useLaptop(figure, canvas, finalImage, ring, label, status, steps, target) {
  useEffect(() => {
    const STAGES = stagesFor(target);
    const node = figure.current;
    const ctx = canvas.current?.getContext('2d');
    if (!node) return;
    const stage = node.parentElement;
    const poster = finalImage.current;
    const lid = node.querySelector('.l3-lid-trigger');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sprite = new Image();
    const mobile = matchMedia('(max-width: 640px)').matches;
    const width = mobile ? 320 : 576;
    const height = width * 5 / 8;
    if (ctx) {
      ctx.canvas.width = width;
      ctx.canvas.height = height;
    }
    let alive = true, raf = 0, loop = 0, started = false, opened = false, inView = false;
    let finalReady = false, sequenceReady = false, canAnimate = false;
    let previousFrame = 0;

    const draw = index => {
      if (index === previousFrame) return;
      previousFrame = index;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(sprite, index % 7 * width, Math.floor(index / 7) * height, width, height, 0, 0, width, height);
      node.dataset.ready = '1';
      if (index >= screenPoses[0][0]) showScreen(index);
    };

    // the migration loop: ring, percentage and the three steps, written straight to the DOM
    let last = -1;
    const setProgress = p => {
      if (p === last) return;
      last = p;
      ring.current?.style.setProperty('stroke-dashoffset', String(100 - p));
      if (label.current) label.current.textContent = p + '%';
      const stage = STAGES.findIndex(([, until]) => p < until);
      if (status.current) status.current.textContent = p === 100 ? 'Secure migration complete' : STAGES[stage][2];
      steps.current?.querySelectorAll('li').forEach((li, k) => {
        li.classList.toggle('on', p >= STAGES[k][1] || p === 100);
        li.classList.toggle('now', p < 100 && k === stage);
      });
    };
    const runLoop = () => {
      if (reduce) { setProgress(100); return; }
      let t0;
      const tick = now => {
        t0 ??= now;
        setProgress(Math.round(100 * Math.min(1, ((now - t0) % 4200) / 3000)));
        loop = inView ? requestAnimationFrame(tick) : 0;
      };
      if (!loop) loop = requestAnimationFrame(tick);
    };

    function showScreen(index) {
      const nextIndex = screenPoses.findIndex(([frame]) => frame >= index);
      const previous = screenPoses[Math.max(0, nextIndex - 1)];
      const next = screenPoses[nextIndex];
      const blend = previous === next ? 0 : (index - previous[0]) / (next[0] - previous[0]);
      const interpolate = axis => previous[axis] + (next[axis] - previous[axis]) * blend;
      node.style.setProperty('--screen-x', interpolate(1) + '%');
      node.style.setProperty('--screen-y', interpolate(2) + '%');
      node.style.setProperty('--screen-scale', interpolate(3));
      if (!node.dataset.screen) {
        node.dataset.screen = '1';
        if (inView) runLoop();
      }
    }

    const finish = () => {
      if (opened || !finalReady) return;
      opened = true;
      node.dataset.open = '1';
      sprite.removeAttribute('src');
      showScreen(FRAMES - 1);
    };

    const play = () => {
      if (started || !lidInView || !sequenceReady || !finalReady) return;
      started = true;
      if (!canAnimate) { finish(); return; }

      // Restore the uploaded animation's timing. Use elapsed time so slow paints
      // cannot stretch the opening or stall the scroll.
      let start;
      const step = now => {
        start ??= now;
        const progress = Math.min(1, (now - start) / OPEN_MS);
        if (progress === 1) { finish(); return; }
        draw(Math.min(FRAMES - 2, Math.round(openingProgress(progress) * (FRAMES - 1))));
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    let loading = false;
    const beginLoading = async () => {
      if (loading) return;
      loading = true;
      poster.src = mobile ? '/laptop/l47-mobile.webp' : frameSrc(FRAMES - 1);
      const decodeFinal = poster.decode().then(() => {
        finalReady = true;
      }).catch(() => {});

      if (!reduce && ctx) {
        sprite.src = `/laptop/opening-${width}.webp`;
        canAnimate = await sprite.decode().then(() => true, () => false);
        if (alive && canAnimate) {
          // Prepare the canvas before it is shown so the first visible frame can paint sooner.
          ctx.drawImage(sprite, 0, 0, width, height, 0, 0, width, height);
        }
      }
      await decodeFinal;
      if (!alive) return;
      sequenceReady = true;
      play();
    };

    // Load the sprite as visitors approach the illustration. A lid already
    // in view can start on tall viewports or restored visits.
    function watchApproach() { preload.observe(stage); }
    const preload = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      preload.disconnect();
      beginLoading();
    }, { rootMargin: '0px 0px 70% 0px' });
    let lidInView = false;
    const opening = new IntersectionObserver(([entry]) => {
      lidInView = entry.isIntersecting;
      if (lidInView) beginLoading();
      play();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) {
        cancelAnimationFrame(loop);
        loop = 0;
        return;
      }
      if (node.dataset.screen) runLoop();
    });
    if (scrollY === 0) addEventListener('scroll', watchApproach, { once: true, passive: true });
    else watchApproach();
    visibility.observe(stage);
    opening.observe(lid);
    return () => {
      alive = false;
      sprite.removeAttribute('src');
      preload.disconnect();
      removeEventListener('scroll', watchApproach);
      visibility.disconnect();
      opening.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(loop);
    };
  }, [figure, canvas, finalImage, ring, label, status, steps, target]);
}

function Laptop({ route }) {
  const { source, target, brand } = route;
  const STAGES = stagesFor(target);
  const tone = streamTones[brand.target];
  const logo = which => <BrandMark brand={brand[which]} qbClass="l3-qb-logo" xeroClass="l3-xero-logo-img" />;
  const figure = useRef(null);
  const canvas = useRef(null);
  const finalImage = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);
  const status = useRef(null);
  const steps = useRef(null);
  useLaptop(figure, canvas, finalImage, ring, label, status, steps, target);
  return <figure ref={figure} className="l3" aria-label={`Secure migration in four steps: extraction, conversion, validation and migration from ${source} to ${target}`}>
    <div className="l3-stage" aria-hidden="true">
      <span className="l3-shadow" />
      <span className="l3-lid-trigger" />
      <picture>
        <source media="(max-width: 640px)" srcSet="/laptop/l00-mobile.webp" />
        <img className="l3-poster" fetchPriority="high" src={frameSrc(0)} alt="" width="1600" height="1000" />
      </picture>
      <img ref={finalImage} className="l3-final" alt="" width="1600" height="1000" />
      <canvas ref={canvas} className="l3-canvas" width="1600" height="1000" />
      <div className="l3-screen">
        <span className="l3-secure"><svg viewBox="0 0 24 24"><path d={LOCK} /></svg>Encrypted</span>
        <span ref={status} className="l3-status">Extracting securely…</span>
        <svg className="l3-ring" viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" className="l3-ring-bg" /><circle ref={ring} cx="60" cy="60" r="50" className="l3-ring-fg" pathLength="100" style={{ strokeDashoffset: 100 }} /><text ref={label} x="60" y="68" textAnchor="middle">0%</text></svg>
      </div>
      <div className={'l3-panel l3-qb is-' + brand.source}>
        <div className="l3-panel-head">{brand.source === 'qb' ? logo('source') : <span className="l3-xero-logo">{logo('source')}</span>}{source}</div>
        <ul>{['table', 'user', 'box', 'bank', 'wallet'].map(name => <li key={name}><Icon name={name} /><i /><b /></li>)}</ul>
      </div>
      <div className={'l3-panel l3-xero is-' + brand.target}>
        <div className="l3-panel-head">{brand.target === 'qb' ? logo('target') : <span className="l3-xero-logo">{logo('target')}</span>}{target}</div>
        <div className="l3-xero-body">
          <div className="l3-tile l3-bars"><i /><i /><i /><i /><i /></div>
          <div className="l3-tile l3-donut"><span /></div>
          <div className="l3-tile l3-line"><svg viewBox="0 0 200 60" preserveAspectRatio="none"><path d="M4 52 30 44 56 47 82 34 108 38 134 24 160 27 196 6" /></svg></div>
        </div>
      </div>
      <svg className="l3-stream" viewBox="0 0 1600 1000">
        <defs>
          <linearGradient id="l3-g" x1="0" x2="1"><stop offset="0" stopColor={tone[0]} stopOpacity=".2" /><stop offset=".5" stopColor={tone[1]} /><stop offset="1" stopColor={tone[2]} /></linearGradient>
          <marker id="l3-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill={tone[3]} /></marker>
        </defs>
        <path d={STREAM} className="l3-stream-glow" />
        <path d={STREAM} className="l3-stream-line" markerEnd="url(#l3-arrow)" />
        <path d={STREAM} className="l3-stream-dash" />
        {[0, 1, 2].map(i => <g key={i} className="l3-doc">
          <rect x="-26" y="-32" width="52" height="64" rx="9" /><path d="M-13 -14H13M-13 -2H13M-13 10H5" />
          <animateMotion dur="3s" begin={`${i}s`} repeatCount="indefinite" path={STREAM} />
        </g>)}
      </svg>
    </div>
    <ol ref={steps} className="l3-steps">{STAGES.map(([text], index) => <li key={text}><span className="l3-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" /></svg></span><span className="l3-step-num">Step {index + 1}</span><span className="l3-step-name"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={LOCK} /></svg>{text}</span></li>)}</ol>
    <div className="l3-secure-bar"><span className="l3-secure-pill"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={LOCK} /></svg>Secure migration</span><span>Encrypted end to end · TLS 1.3 in transit · AES-256 at rest</span></div>
  </figure>;
}

function Waves() {
  return <div className="hx-waves" aria-hidden="true">
    <svg viewBox="0 0 2880 220" preserveAspectRatio="none" className="hx-wave hx-wave-1"><path d="M0 120C240 40 480 40 720 110S1200 200 1440 120 1920 40 2160 110 2640 200 2880 120V220H0Z" /></svg>
    <svg viewBox="0 0 2880 220" preserveAspectRatio="none" className="hx-wave hx-wave-2"><path d="M0 150C240 90 480 210 720 160S1200 80 1440 150 1920 210 2160 160 2640 80 2880 150V220H0Z" /></svg>
    <svg viewBox="0 0 2880 220" preserveAspectRatio="none" className="hx-wave hx-wave-3"><path d="M0 185C360 150 720 215 1080 190S1800 150 2160 185 2520 210 2880 185V220H0Z" /></svg>
  </div>;
}

export default function HeroStage({ children, route }) {
  const ref = useHeroScroll();
  return <section ref={ref} className="hx" id="migration-hero">
    <div className="hx-top">
      <svg className="hx-arcs" viewBox="0 0 1400 620" preserveAspectRatio="none" aria-hidden="true">
        <path d="M360 40C150 120 90 330 250 600" /><path d="M1040 40C1250 120 1310 330 1150 600" />
      </svg>
      <ul className="hx-chips" aria-label="What the migration covers">{chips.map((chip, index) => <li key={index} className={'hx-chip hx-' + chip.side + ' hx-tone-' + chip.tone} style={{ '--i': index, '--cx': chip.x, '--cy': chip.y }}>
        <span className="hx-chip-card"><span className="hx-chip-icon"><Icon name={chip.icon} /></span><span>{chip.text.map((line, n) => <span key={n} className="hx-chip-line">{line}</span>)}</span></span>
      </li>)}</ul>
      <div className="wrap hx-center">{children}</div>
      <a className="hx-cue" href="#hx-stage"><span className="hx-cue-mouse" aria-hidden="true"><i /></span>See how it works</a>
    </div>
    <div className="hx-stage" id="hx-stage"><Laptop route={route} /></div>
    <Waves />
  </section>;
}
