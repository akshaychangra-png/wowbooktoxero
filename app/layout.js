import Script from 'next/script';
import { preload } from 'react-dom';
import '@/styles/globals.css';
import TawkChat from '@/components/layout/tawk-chat';

export const metadata = {
  title: 'WOW BookSwitch',
  // Each route sets its own robots rule. Review drafts default to noindex.
  robots: { index: false, follow: false },
};

// Some browser extensions (e.g. Bitdefender's, which adds bis_skin_checked) write attributes into
// every element before React hydrates, which React reports as a hydration mismatch. This runs
// before any page code and removes those attributes as they appear, for the first 15 seconds.
const stripExtensionAttributes = `(function(){var a=['bis_skin_checked','bis_register','__processed_'];function clean(n){if(n.nodeType!==1)return;for(var i=0;i<a.length;i++){if(n.hasAttribute&&n.hasAttribute(a[i]))n.removeAttribute(a[i]);}}function sweep(){var all=document.querySelectorAll('[bis_skin_checked],[bis_register]');for(var i=0;i<all.length;i++)clean(all[i]);}var o=new MutationObserver(function(list){for(var i=0;i<list.length;i++){var m=list[i];if(m.type==='attributes')clean(m.target);else for(var j=0;j<m.addedNodes.length;j++){var n=m.addedNodes[j];clean(n);if(n.querySelectorAll){var k=n.querySelectorAll('[bis_skin_checked],[bis_register]');for(var x=0;x<k.length;x++)clean(k[x]);}}}});o.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:a});sweep();document.addEventListener('DOMContentLoaded',sweep);setTimeout(function(){sweep();o.disconnect();},15000);})();`;

export default function Layout({ children }) {
  // The text face is needed for the first screen on every page; fetch it with the HTML instead of after the CSS.
  preload('/fonts/plus-jakarta-sans.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return <html lang="en" suppressHydrationWarning>
    <body suppressHydrationWarning>
      <Script id="strip-extension-attributes" strategy="beforeInteractive">{stripExtensionAttributes}</Script>
      {children}
      <TawkChat />
    </body>
  </html>;
}
