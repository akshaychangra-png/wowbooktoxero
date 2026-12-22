'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Tawk.to live chat, the same property and widget as the live site's embed. Its script is heavy, so it loads only
// after the visitor first scrolls, taps, moves the pointer or presses a key, or after 6 s, whichever comes first;
// nothing of it is in the first paint.
const SRC = 'https://embed.tawk.to/6992ca2f677d821c37f2975e/1jhimbivk';
const EVENTS = ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart', 'wheel'];

export default function TawkChat() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname.startsWith('/portal')) return;
    if (window.Tawk_API) return;
    let timer;
    const load = () => {
      EVENTS.forEach(e => window.removeEventListener(e, load));
      clearTimeout(timer);
      if (document.getElementById('tawk-chat')) return;
      window.Tawk_API = window.Tawk_API || {};
      window.Tawk_LoadStart = new Date();
      const s = document.createElement('script');
      s.id = 'tawk-chat';
      s.async = true;
      s.src = SRC;
      s.charset = 'UTF-8';
      s.setAttribute('crossorigin', '*');
      document.body.appendChild(s);
    };
    EVENTS.forEach(e => window.addEventListener(e, load, { once: true, passive: true }));
    timer = setTimeout(load, 6000);
    return () => { EVENTS.forEach(e => window.removeEventListener(e, load)); clearTimeout(timer); };
  }, [pathname]);
  return null;
}
