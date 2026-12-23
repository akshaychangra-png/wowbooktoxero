import { portalUrl } from './lib/site.js';

// The dev "issues" badge is hidden because the only issue in review was a hydration
// warning caused by a browser extension, not by this code. Remove to see dev indicators again.
export default {
  devIndicators: false,
  // The website planner was retired (Dec 2026): old planner links go to the quote form.
  async redirects() {
    // Live wowbookswitch.com redirects, kept so old links and rankings carry over (checked Dec 2026).
    const team = { mark: 'mark-kennedy', vincenzo: 'vincenzo-schembri', amit: 'amit-gupta', jeff: 'jeff-felsinger', deepak: 'deepak-vinayak', akshay: 'akshay-srivastava', akshat: 'akshat-gurani', prakash: 'prakash-chandra' };
    return [
      { source: '/portal/:path*', destination: portalUrl, permanent: true },
      { source: '/quickbooks-desktop-to-xero/plan', destination: '/get-quote', permanent: true },
      { source: '/blog', destination: '/resources/blog', permanent: true },
      { source: '/blog/:slug', destination: '/resources/blog/:slug', permanent: true },
      { source: '/news', destination: '/resources/news', permanent: true },
      { source: '/privacy-policy', destination: '/privacy', permanent: true },
      { source: '/terms-and-conditions', destination: '/terms', permanent: true },
      // Team photos the live About page served from /assets.
      ...Object.entries(team).map(([file, name]) => ({ source: `/assets/${file}.:ext(png|jpe?g)`, destination: `/team/team-${name}.webp`, permanent: true })),
    ];
  },
};
