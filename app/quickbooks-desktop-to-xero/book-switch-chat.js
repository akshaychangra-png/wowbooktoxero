'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { websiteDomain } from './plan/website';
import { plannerEmailKey } from './plan/contact';
import './book-switch-chat.css';

const positionKey = 'wow:assistant-position';
const launcherSize = 64;
const gap = 10;
const dragThreshold = 6;
const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

const migrationTopics = {
  'migration-plan-entry': ['Need a migration plan?', 'Start with your company website to build a QuickBooks Desktop to Xero migration plan.', 'Go to the planner'],
  walkthrough: ['Want to see how the switch works?', 'The walkthrough shows how to prepare your file, transfer your data, and check it in Xero.', 'Watch the walkthrough'],
  estimate: ['How much will your move cost?', 'Pricing starts at $399 USD per company file. The estimator accounts for extra years and volume discounts.', 'Use the estimator'],
  compare: ['Weighing your migration options?', 'Compare what’s included before you decide how to move your books.', 'Compare options'],
  process: ['What happens after you upload?', 'We map your records, validate the figures, and review them before handover.', 'Explore the process'],
  scope: ['What won’t transfer to Xero?', 'Some items need follow-up in Xero, including bank feeds, payroll history, and attachments.', 'See what needs follow-up'],
  details: ['What data moves to Xero?', 'The standard migration covers 22 data types, including contacts, transactions, and accounting reports.', 'See what transfers'],
  stories: ['How did the switch go for other customers?', 'Hear how Joni moved six QuickBooks Desktop files to Xero.', 'Watch customer stories'],
  guarantee: ['How does the accuracy guarantee work?', 'The conversion is backed by a 95% accuracy guarantee. Accuracy is checked against three core reports.', 'See the guarantee'],
  faq: ['Still have a migration question?', 'Find answers about timing, data coverage, security, and pricing.', 'Browse common questions'],
};

function TypedText({ text }) {
  return <span aria-hidden="true">{Array.from(text, (letter, index) => (
    <span className="bs-chat-type-letter" key={index} style={{ '--letter': index }}>{letter}</span>
  ))}</span>;
}

function clamp(value, max) {
  return Math.max(0, Math.min(value, max));
}

function panelLayout(anchor, bounds, contentHeight, widthLimit = 344) {
  const width = Math.min(widthLimit, bounds.width);
  const height = Math.min(contentHeight, bounds.height);
  const space = {
    above: anchor.y - gap,
    below: bounds.height - anchor.y - launcherSize - gap,
    left: anchor.x - gap,
    right: bounds.width - anchor.x - launcherSize - gap,
  };

  for (const side of ['above', 'below', 'left', 'right']) {
    const vertical = side === 'above' || side === 'below';
    if (space[side] < (vertical ? height : width)) continue;
    return {
      width, maxHeight: height,
      left: vertical ? clamp(anchor.x + launcherSize / 2 - width / 2, bounds.width - width)
        : side === 'left' ? anchor.x - gap - width : anchor.x + launcherSize + gap,
      top: vertical ? side === 'above' ? anchor.y - gap - height : anchor.y + launcherSize + gap
        : clamp(anchor.y + launcherSize / 2 - height / 2, bounds.height - height),
    };
  }

  const below = space.below > space.above;
  // If neither side fits, tuck the launcher behind the panel and keep the
  // assistant's header and active form controls within the visual viewport.
  const available = Math.max(space.above, space.below);
  const maxHeight = available >= 180 ? available : height;
  return {
    width, maxHeight,
    left: clamp(anchor.x + launcherSize / 2 - width / 2, bounds.width - width),
    top: clamp(below ? anchor.y + launcherSize + gap : anchor.y - gap - maxHeight, bounds.height - maxHeight),
  };
}

export default function BookSwitchChat() {
  const viewport = useRef(null);
  const safeArea = useRef(null);
  const launcher = useRef(null);
  const heading = useRef(null);
  const content = useRef(null);
  const field = useRef(null);
  const gesture = useRef(null);
  const suppressClick = useRef(false);
  const [bounds, setBounds] = useState(null);
  const [position, setPosition] = useState(null);
  const [panelHeight, setPanelHeight] = useState(210);
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(null);
  const [openTopic, setOpenTopic] = useState(null);
  const [readTopics, setReadTopics] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [website, setWebsite] = useState('');
  const [domain, setDomain] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  useLayoutEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(positionKey));
      if (Number.isFinite(saved?.x) && Number.isFinite(saved?.y)) {
        setPosition(saved);
      }
    } catch {}

    const visual = window.visualViewport;
    function measure() {
      const layer = viewport.current;
      Object.assign(layer.style, {
        left: (visual?.offsetLeft ?? 0) + 'px',
        top: (visual?.offsetTop ?? 0) + 'px',
        width: (visual?.width ?? document.documentElement.clientWidth) + 'px',
        height: (visual?.height ?? window.innerHeight) + 'px',
      });
      const { width, height } = safeArea.current.getBoundingClientRect();
      setBounds(previous => previous?.width === width && previous?.height === height ? previous : { width, height });
    }

    measure();
    window.addEventListener('resize', measure);
    visual?.addEventListener('resize', measure);
    visual?.addEventListener('scroll', measure);
    return () => {
      window.removeEventListener('resize', measure);
      visual?.removeEventListener('resize', measure);
      visual?.removeEventListener('scroll', measure);
    };
  }, []);

  useEffect(() => {
    const hero = document.getElementById('migration-hero');
    if (!hero) return;
    let frame = 0;
    let pastHero = false;
    function update() {
      frame = 0;
      const nextPastHero = hero.getBoundingClientRect().bottom <= 0;
      if (nextPastHero === pastHero) return;
      pastHero = nextPastHero;
      if (!pastHero) {
        setTopic(null);
        return;
      }
      setTopic('migration-plan-entry');
    }
    function schedule() {
      frame ||= requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!topic || open || dragging) return;
    const topics = Object.keys(migrationTopics);
    const start = topics.indexOf(topic);
    const upcoming = [...topics.slice(start + 1), ...topics.slice(0, start)];
    const next = upcoming.find(id => !readTopics.includes(id));
    if (!next) return;

    const timer = setInterval(() => {
      if (document.hidden || viewport.current?.querySelector('.bs-chat-hint:is(:hover, :focus)')) return;
      setTopic(next);
    }, 8000);
    return () => clearInterval(timer);
  }, [topic, open, dragging, readTopics]);

  useLayoutEffect(() => {
    if (!open) return;
    const body = content.current;
    const header = heading.current.parentElement;
    const measure = () => setPanelHeight(Math.ceil(body.getBoundingClientRect().height + header.getBoundingClientRect().height + 2));
    const observer = new ResizeObserver(measure);
    observer.observe(body);
    observer.observe(header);
    measure();
    return () => observer.disconnect();
  }, [open]);

  const maxX = Math.max(0, (bounds?.width ?? 0) - launcherSize);
  const maxY = Math.max(0, (bounds?.height ?? 0) - launcherSize);
  const anchor = { x: clamp(position?.x ?? maxX, maxX), y: clamp(position?.y ?? maxY, maxY) };

  function save(next) {
    setPosition(next);
    try {
      if (next) localStorage.setItem(positionKey, JSON.stringify(next));
      else localStorage.removeItem(positionKey);
    } catch {}
  }

  function beginDrag(event) {
    if (gesture.current || !event.isPrimary || event.button !== 0) return;
    if (event.currentTarget !== launcher.current && event.target.closest('button, input, a, select, textarea')) return;
    suppressClick.current = false;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, anchor, last: anchor, moved: false };
    // Capture on the pressed element so a touch tap keeps the same click target.
    event.target.setPointerCapture(event.pointerId);
  }

  function moveDrag(event) {
    const drag = gesture.current;
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < dragThreshold) return;
      drag.moved = true;
      setDragging(true);
    }
    suppressClick.current = true;
    drag.last = { x: clamp(drag.anchor.x + dx, maxX), y: clamp(drag.anchor.y + dy, maxY) };
    setPosition(drag.last);
  }

  function endDrag(event) {
    const drag = gesture.current;
    if (drag?.id !== event.pointerId) return;
    gesture.current = null;
    if (drag.moved) {
      save(drag.last);
      setDragging(false);
    }
  }

  function close() {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  }

  function toggle() {
    if (open) {
      close();
    } else {
      setOpen(true);
      setOpenTopic(topic);
      if (topic) setReadTopics(previous => previous.includes(topic) ? previous : [...previous, topic]);
      requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
    }
  }

  function finishPointer(event) {
    const drag = gesture.current;
    const tap = drag?.id === event.pointerId && !drag.moved
      && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < dragThreshold;
    endDrag(event);
    // Touch browsers may withhold a synthetic click after a captured drag.
    // Handle a stationary tap here and ignore its synthetic click if one follows.
    if (tap && event.pointerType === 'touch' && event.currentTarget === launcher.current) {
      suppressClick.current = true;
      toggle();
    }
  }

  function moveWithKeyboard(event) {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Home') {
      event.preventDefault();
      save(null);
      return;
    }
    const vector = arrows[event.key];
    if (!vector) return;
    event.preventDefault();
    const distance = event.shiftKey ? 48 : 12;
    save({ x: clamp(anchor.x + vector[0] * distance, maxX), y: clamp(anchor.y + vector[1] * distance, maxY) });
  }

  function submit(event) {
    event.preventDefault();
    if (!domain) {
      const next = websiteDomain(website);
      if (!next) {
        setError('Enter a company website such as example.com.');
        return;
      }
      setError('');
      setDomain(next);
      requestAnimationFrame(() => field.current?.focus());
      return;
    }
    try { sessionStorage.setItem(plannerEmailKey(domain), email.trim()); } catch {}
    window.location.assign('/quickbooks-desktop-to-xero/plan?' + new URLSearchParams({ website: domain }));
  }

  const dragHandlers = {
    onPointerDown: beginDrag, onPointerMove: moveDrag, onPointerUp: finishPointer,
    onPointerCancel: endDrag, onLostPointerCapture: endDrag,
  };
  const panel = bounds && panelLayout(anchor, bounds, panelHeight);
  const unread = topic && !readTopics.includes(topic);
  const suggestion = migrationTopics[openTopic];
  const hint = bounds && panelLayout(anchor, bounds, 78, 205);

  return <div ref={viewport} className="bs-chat-viewport" onKeyDown={event => {
    if (open && event.key === 'Escape') {
      event.preventDefault();
      close();
    }
  }}>
    <div ref={safeArea} className="bs-chat-safe">
      <span className="bs-chat-sr" id="bs-chat-move-help">Use arrow keys to move the assistant, Shift and an arrow for larger moves, or Home to return it to the bottom-right corner.</span>
      {!open && unread && !dragging && hint && (
        <button type="button" className="bs-chat-hint" key={topic} style={hint} onClick={toggle} aria-label={migrationTopics[topic][0]}><TypedText text={migrationTopics[topic][0]} /></button>
      )}
      {open && panel && <section className="bs-chat-panel" id="bs-chat-panel" role="region" aria-labelledby="bs-chat-title" style={panel}>
        <div className="bs-chat-header" {...dragHandlers}>
          <h2 ref={heading} id="bs-chat-title" tabIndex={0} aria-describedby="bs-chat-move-help" onKeyDown={moveWithKeyboard}>BookSwitch Assistant</h2>
          <button type="button" aria-label="Minimize chat" onClick={close}>−</button>
        </div>
        <div className="bs-chat-body" data-lenis-prevent>
          <div ref={content} className="bs-chat-content">
            {suggestion && !domain && <div className="bs-chat-message">
              <strong>{suggestion[0]}</strong>
              <p>{suggestion[1]}</p>
              <a href={'#' + openTopic} onClick={close}>{suggestion[2]} <span aria-hidden="true">→</span></a>
            </div>}
            <p className="bs-chat-message" aria-live="polite">{domain
              ? 'What’s your work email? We’ll use it to prefill your quote form.'
              : 'What’s your company website? I’ll help you start your migration plan.'}</p>
            <form onSubmit={submit}>
              <input key={domain ? 'email' : 'website'} ref={field} type={domain ? 'email' : 'text'}
                inputMode={domain ? 'email' : 'url'} autoComplete={domain ? 'email' : 'url'}
                aria-label={domain ? 'Work email' : 'Company website URL'} aria-invalid={!!error}
                aria-describedby={error ? 'bs-chat-error' : undefined}
                placeholder={domain ? 'you@company.com' : 'yourcompany.com'} required maxLength={domain ? 180 : 300}
                value={domain ? email : website} onChange={event => {
                  if (domain) setEmail(event.target.value);
                  else setWebsite(event.target.value);
                  setError('');
                }} />
              <button type="submit" aria-label={domain ? 'Build my migration plan' : 'Continue with website'}>
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="m3 4 18 8-18 8 4-8zM7 12h14" /></svg>
              </button>
            </form>
            {error && <p id="bs-chat-error" role="alert">{error}</p>}
            {domain && <div className="bs-chat-actions">
              <button type="button" onClick={() => { setDomain(''); requestAnimationFrame(() => field.current?.focus()); }}>Change website</button>
            </div>}
          </div>
        </div>
      </section>}
      {bounds && <button ref={launcher} className="bs-chat-launcher" type="button" style={{ left: anchor.x, top: anchor.y }}
        aria-label={open ? 'Minimize BookSwitch Assistant' : unread
          ? 'Open BookSwitch Assistant, 1 unread message' : 'Open BookSwitch Assistant'} aria-expanded={open}
        aria-controls={open ? 'bs-chat-panel' : undefined} aria-describedby="bs-chat-move-help"
        {...dragHandlers} onKeyDown={moveWithKeyboard} onClick={event => {
          if (event.detail !== 0 && suppressClick.current) return;
          toggle();
        }}>
        <span className="bs-chat-mark" aria-hidden="true"><img src="/logo.svg" alt="" draggable={false} /></span>
        {unread && <span className="bs-chat-badge" aria-hidden="true">1</span>}
      </button>}
    </div>
  </div>;
}
