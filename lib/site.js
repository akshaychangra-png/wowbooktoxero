// @ts-check
// Site-wide facts and settings used by every page. Change them here, once.

export const SITE = 'https://wowbookswitch.com';
export const portalUrl = 'https://app.wowbookswitch.com/';
export const OG_IMAGE = SITE + '/images/wow-og-card.png';

// The one launch switch for search visibility. Off until launch: every page is noindex and sitemap.xml is empty.
// Set WOW_ENABLE_INDEXING=true in the production environment to open the whole site to search engines.
export const INDEXABLE = process.env.WOW_ENABLE_INDEXING === 'true';

// The QuickBooks Desktop → Xero page follows the same switch as every page: unset or false keeps it noindex
// (Dec 2026, so production indexing stays off until the domain cutover).
export const QBD_XERO_INDEXABLE = INDEXABLE;

// REVIEW: the live service page says $399 covers the current fiscal year plus
// three prior years. The live quote calculator says "First 3 years included".
export const pricing = {
  basePerFile: 399,
  extraYearPerFile: 100,
  includedPriorYears: 3,
  maxTotalYears: 10,
  backupMonths: 6,
  // REVIEW: live FAQ says 15% off for 30+ files and a volume agreement for 100+.
  // The live calculator offers 1–500 files and "500+ contact us".
  volumeDiscountFrom: 30,
  volumeDiscount: 0.15,
  volumeAgreementFrom: 100,
};

export const quoteUrl = '/get-quote';
export const callUrl = 'https://meetings.hubspot.com/mark1838';
export const phone = { label: '+1 (866) 252-2604', href: 'tel:+18662522604' };
export const email = 'support@wowzer.tech';
