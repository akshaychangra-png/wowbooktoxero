// Route content for QuickBooks Desktop → Xero.
// Other migration routes can copy this file and swap the values.
// Items marked REVIEW need business confirmation before the page is published.

export const route = {
  slug: 'quickbooks-desktop-to-xero',
  quoteRoute: 'quickbooks-desktop-to-xero',
  source: 'QuickBooks Desktop',
  target: 'Xero',
  url: 'https://wowbookswitch.com/quickbooks-desktop-to-xero',
  indexable: process.env.WOW_ENABLE_INDEXING === undefined
    ? (process.env.VERCEL_ENV ?? process.env.NODE_ENV) === 'production'
    : process.env.WOW_ENABLE_INDEXING === 'true',
};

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

export const quoteUrl = 'https://wowbookswitch.com/get-quote';
export const callUrl = 'https://meetings.hubspot.com/mark1838';
export const phone = { label: '+1 (866) 252-2604', href: 'tel:+18662522604' };
export const email = 'support@wowzer.tech';

// Matches the live page's "What Doesn't Transfer" list.
export const exclusions = [
  ['Bank feeds', 'Reconnect them in Xero after migration.', 'bank-feeds'],
  ['Payroll history', 'Xero payroll needs a fresh setup. Historical pay stubs do not transfer.', 'payroll-history'],
  ['Attachments', 'Files attached to transactions need to be re-uploaded.', 'attachments'],
  ['Memorised transactions', 'Recreate recurring templates in Xero.', 'memorised-transactions'],
  ['Reconciled status', 'Reconciliation flags reset, so plan a fresh reconciliation.', 'reconciled-status'],
  ['Custom reports', 'Rebuild custom report layouts in Xero reporting.', 'custom-reports'],
];

// Secure upload and data handling, from the live page's Step 3 and FAQ.
export const security = [
  ['Secure portal upload', 'Upload your .QBW backup through the secure portal, or share a cloud link for files larger than 2 GB.', 'secure-upload'],
  ['Encrypted end to end', 'Files and credentials are encrypted in transit (TLS 1.3) and at rest (AES-256), processed in AWS.', 'encryption-lock'],
  ['Credentials deleted', 'Your QuickBooks admin login is used only for extraction and permanently deleted once it is complete.', 'credentials-deleted'],
];

export const faqs = [
  ['How long does a QuickBooks Desktop to Xero migration take?', 'Most conversions complete in 1 to 3 business days from upload. File size and complexity affect timing, and multiple files run in parallel.'],
  ['How much accounting history is included?', 'The standard $399 conversion includes the current fiscal year plus three prior years. Additional years are $100 per year, per file, up to 10 years in total.'],
  ['What doesn’t transfer to Xero?', 'Bank feeds, payroll history, attachments, memorised transactions, reconciled status, and custom reports. Each needs a follow-up step in Xero, which the checklist on this page covers.'],
  ['Do I need to upload a file to ask about pricing?', 'No. Use the estimator on this page, request a formal quote, or book a call to discuss scope before you share any file.'],
  ['Is my data safe during the migration?', 'Data is processed in AWS and encrypted in transit (TLS 1.3) and at rest (AES-256). Your QuickBooks admin credentials are permanently deleted after extraction.'],
  ['What if the conversion is not accurate?', 'Every conversion is backed by a 95% accuracy guarantee. If the conversion misses that threshold, it is refunded in full. Accuracy is measured against three reports: trial balance, balance sheet, and profit and loss.'],
  ['Can I keep working in QuickBooks Desktop during migration?', 'No. Lock the period before you upload. Transactions entered in the Desktop file after submission are not carried over, so record new activity in Xero once your books are handed over.'],
  ['Do classes, locations, and multi-currency transactions transfer?', 'Yes. Classes and location tracking are mapped to Xero, and multi-currency transactions, exchange rates, and foreign-currency balances are validated against your original trial balance.'],
  ['Is there a volume discount for accounting firms?', 'Orders of 30 or more files receive a 15% discount. For portfolios of 100 or more files, contact the team for a volume agreement.'],
];

// Customer story. Quotes are verbatim from the on-screen captions of the
// 44-second "QBD to Xero – Joni" cut (WOWBookSitch-QBD-to-XERO-Jonni.mp4).
// Name spelling (Joni) and permission to quote confirmed by the client team, Dec 2026.
// The full 2.5-minute call has no captions and has not been transcribed yet.
export const customer = {
  name: 'Joni',
  role: 'Enrolled Agent · Repeat customer',
  project: '6 QuickBooks Desktop files moved to Xero',
};

export const testimonials = [
  {
    video: 'testimonial-short', orientation: 'portrait', label: 'Watch Joni’s 45-second story',
    quote: 'I didn’t really have any anxieties about it at all, like I had the first time around.',
  },
  {
    video: 'testimonial', orientation: 'landscape', label: 'Watch the full conversation with Joni',
    quote: 'When I saw all the numbers were the same as what I used for the tax return, I was good.',
  },
  {
    quote: 'You guys have made it really easy to make this kind of a switch for someone like me who doesn’t know too much about computers.',
  },
];

// Text testimonial: pain point, what helped, and the outcome, each backed by a caption quote.
export const story = [
  ['The worry', 'Switching systems had been stressful before.', 'I didn’t really have any anxieties about it at all, like I had the first time around.'],
  ['What helped', 'A done-for-you switch that was easy to check.', 'That was super easy. I had a copy of the financials from doing the tax return, and I just went in and compared it.'],
  ['The check', 'The figures matched the financials from the tax return.', 'When I saw all the numbers were the same as what I used for the tax return, I was good.'],
  ['The result', 'Six files moved, and now a recommendation to clients.', 'I’ve been telling a lot of my clients about it already.'],
];
