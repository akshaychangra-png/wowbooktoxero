import '@/styles/globals.css';

export const metadata = {
  title: 'WOW BookSwitch',
  // Each route sets its own robots rule. Review drafts default to noindex.
  robots: { index: false, follow: false },
};

export default function Layout({ children }) {
  return <html lang="en" suppressHydrationWarning>
    <body suppressHydrationWarning>{children}</body>
  </html>;
}
