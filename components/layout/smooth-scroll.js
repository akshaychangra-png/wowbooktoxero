'use client';

import { useEffect } from 'react';

// Lenis smooth scrolling. It moves the real window scroll position, so the page's scroll
// listeners (hero, reveals, callouts, pinned story) keep receiving normal scroll events.
// Leave browser scroll restoration instant. Only deliberate anchor clicks use Lenis easing.
export default function SmoothScroll() {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let disposed = false;
    let lenis;
    import('lenis').then(({ default: Lenis }) => {
      if (disposed) return;
      const header = document.querySelector('.lh');
      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.09,
        smoothWheel: true,
        anchors: { offset: -((header?.offsetHeight ?? 108) + 12) },
      });
      window.__lenis = lenis;   // lets a page move the scroll position instantly without Lenis pulling it back
    }).catch(() => {});
    return () => {
      disposed = true;
      lenis?.destroy();
    };
  }, []);
  return null;
}
