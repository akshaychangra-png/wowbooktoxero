'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { phone, callUrl } from '@/lib/site';

const prompts = {
  '/portal': 'Questions before you switch?',
  '/portal/dashboard': 'Ready to move your books?',
  '/portal/checkout': 'Unsure how many files to order?',
};

export default function Assistant() {
  const path = usePathname();
  const seen = useRef(false);
  const position = useRef(null);
  return prompts[path] ? <Launcher key={path} path={path} seen={seen} position={position} prompt={prompts[path]} /> : null;
}

function Launcher({ prompt, path, seen, position }) {
  const [mode, setMode] = useState('idle');
  const launcher = useRef(null);
  const root = useRef(null);

  const drag = useRef(null);
  const moved = useRef(false);

  useEffect(() => {
    if (mode !== 'idle') return;
    const mobile = matchMedia('(max-width:800px)');
    const key = 'bookswitch.mobileHint';
    const show = setTimeout(() => {
      if (mobile.matches) {
        if (path !== '/portal' || seen.current) return;
        try {
          if (sessionStorage.getItem(key)) return;
          sessionStorage.setItem(key, '1');
        } catch { /* The shared layout still remembers this visit. */ }
        seen.current = true;
      }
      setMode('hint');
    }, 2200);
    return () => clearTimeout(show);
  }, [mode, path, seen]);

  function place(x, y) {
    const button = launcher.current;
    const bottom = document.querySelector('.order-dock')?.getBoundingClientRect().top || innerHeight;
    const left = Math.max(8, Math.min(x, document.documentElement.clientWidth - button.offsetWidth - 8));
    const top = Math.max(8, Math.min(y, bottom - button.offsetHeight - 8));
    Object.assign(root.current.style, {left:left+'px', top:top+'px', right:'auto', bottom:'auto'});
    position.current = {left, top};
  }

  useLayoutEffect(() => {
    const panel = root.current.querySelector('section');
    const layout = () => {
      if (position.current) place(position.current.left, position.current.top);
      if (panel.hidden) return;
      const rect = launcher.current.getBoundingClientRect();
      const bottom = document.querySelector('.order-dock')?.getBoundingClientRect().top || innerHeight;
      const above = rect.top - 20;
      const below = bottom - rect.bottom - 20;
      const up = above >= below;
      panel.style.maxHeight = Math.max(80, above, below) + 'px';
      panel.style.left = Math.max(8, Math.min(rect.right - panel.offsetWidth, document.documentElement.clientWidth - panel.offsetWidth - 8)) + 'px';
      panel.style.top = (up ? rect.top - panel.offsetHeight - 12 : rect.bottom + 12) + 'px';
    };
    layout();
    window.addEventListener('resize', layout);
    const observer = new ResizeObserver(layout);
    observer.observe(document.body);
    return () => { observer.disconnect(); window.removeEventListener('resize', layout); };
  }, [mode, position]);

  function start(event) {
    if (!event.isPrimary || event.button !== 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    moved.current = false;
    drag.current = {id:event.pointerId, x:event.clientX, y:event.clientY, left:rect.left, top:rect.top};
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event) {
    const origin = drag.current;
    if (origin?.id !== event.pointerId) return;
    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;
    if (!moved.current && Math.hypot(dx, dy) < 6) return;
    moved.current = true;
    setMode('closed');
    place(origin.left + dx, origin.top + dy);
  }

  useEffect(() => {
    if (mode === 'closed') return;
    const hide = () => {
      if (!root.current?.matches(':hover, :focus-within')) setMode('closed');
    };
    const timer = mode === 'hint' ? setTimeout(hide, 8000) : null;
    const outside = event => {
      if (!root.current?.contains(event.target)) setMode('closed');
    };
    const escape = event => {
      if (event.key === 'Escape' && mode !== 'idle') {
        if (root.current?.contains(document.activeElement)) launcher.current.focus();
        setMode('closed');
      }
    };
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [mode]);

  const open = mode === 'open' || mode === 'hint';
  return <aside ref={root} className="bs-assistant" aria-label="BookSwitch Assistant">
    <button className="bs-chat-launcher" ref={launcher} type="button"
      aria-label={open ? 'Close BookSwitch Assistant' : 'Open BookSwitch Assistant'}
      aria-expanded={open} aria-controls="bs-contact"
      onPointerDown={start} onPointerMove={move}
      onLostPointerCapture={() => { drag.current = null; }}
      onClick={event => {
        if (!event.detail || !moved.current) setMode(open ? 'closed' : 'open');
      }}>
      <span className="bs-chat-mark"><img src="/logo.svg" alt="" width="772" height="254" /></span>
    </button>
    <section id="bs-contact" hidden={!open} aria-label="Conversion help">
      <button aria-label="Dismiss suggestion" onClick={() => {
        launcher.current.focus();
        setMode('closed');
      }}>×</button>
      <p>{prompt}</p>
      <a className="bs-phone" href={phone.href}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2-2-5Z"/>
        </svg>
        <span>Call us<strong>{phone.label}</strong></span>
      </a>
      <a className="bs-book" href={callUrl} target="_blank" rel="noreferrer">Book a meeting <span aria-hidden="true">↗</span></a>
    </section>
  </aside>;
}
