import { preload } from 'react-dom';
import '@/styles/globals.css';

export const metadata = {
  title: 'WOW BookSwitch',
  // Each route sets its own robots rule. Review drafts default to noindex.
  robots: { index: false, follow: false },
};

export default function Layout({ children }) {
  // The text face is needed for the first screen on every page; fetch it with the HTML instead of after the CSS.
  preload('/fonts/plus-jakarta-sans.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return <html lang="en" suppressHydrationWarning>
    <body suppressHydrationWarning>{children}</body>
  </html>;
}
