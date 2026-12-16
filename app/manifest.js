// Web app manifest with the 192 and 512 icons from the SEO checklist's favicon set.
export default function manifest() {
  return {
    name: 'WOW BookSwitch',
    short_name: 'BookSwitch',
    description: 'AI-validated, CPA-reviewed migrations between QuickBooks and Xero.',
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#1a3297',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
