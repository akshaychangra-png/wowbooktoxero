'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

// Lenis smooth scrolling. It moves the real window scroll position, so the page's scroll
// listeners (hero, reveals, callouts, pinned story) keep receiving normal scroll events.
// Leave browser scroll restoration instant. Only deliberate anchor clicks use Lenis easing.
export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const header = document.querySelector('.lh');
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      smoothWheel: true,
      anchors: { offset: -((header?.offsetHeight ?? 108) + 12) },
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
