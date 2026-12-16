// Route content for QuickBooks Desktop → Xero.
// Other migration routes can copy this file and swap the values.
// Items marked REVIEW need business confirmation before the page is published.
import { QBD_XERO_INDEXABLE } from '@/lib/site';

export const route = {
  slug: 'quickbooks-desktop-to-xero',
  quoteRoute: 'quickbooks-desktop-to-xero',
  source: 'QuickBooks Desktop',
  target: 'Xero',
  url: 'https://wowbookswitch.com/quickbooks-desktop-to-xero',
  brand: { source: 'qb', target: 'xero' },
  indexable: QBD_XERO_INDEXABLE,
};

// Pricing, quote and contact details are shared by every page: see lib/site.js.
export { pricing, quoteUrl, callUrl, phone, email } from '@/lib/site';

// Confirmed by the client team (Dec 2026): attachments and reports DO transfer, so they are not listed here.
// The live page still lists Attachments and Custom Reports as not transferring and needs the same update.
export const exclusions = [
  ['Bank feeds', 'Reconnect them in Xero after migration.', 'bank-feeds'],
  ['Payroll history', 'Xero payroll needs a fresh setup. Historical pay stubs do not transfer.', 'payroll-history'],
  ['Memorised transactions', 'Recreate recurring templates in Xero.', 'memorised-transactions'],
  ['Reconciled status', 'Reconciliation flags reset, so plan a fresh reconciliation.', 'reconciled-status'],
];

// Secure upload and data handling, from the live page's Step 3 and FAQ.
export const security = [
  ['Secure portal upload', 'Upload your .QBW backup through the secure portal, or share a cloud link for files larger than 2 GB.', 'secure-upload'],
  ['Encrypted end to end', 'Files and credentials are encrypted in transit (TLS 1.3) and at rest (AES-256), processed in AWS.', 'encryption-lock'],
  ['Credentials deleted', 'Your QuickBooks admin login is used only for extraction and permanently deleted once it is complete.', 'credentials-deleted'],
];

export const faqs = [
  // Questions and answers 1-10 are word for word from the live page (Dec 2026); the rest are additions.
  ['How long does a QuickBooks Desktop to Xero migration take?', 'Most conversions complete in 1 to 3 business days from upload. File size and complexity affect timing. Multiple files run in parallel — there is no queue.'],
  ['Will my historical data transfer to Xero?', 'Yes. When you move from QuickBooks to Xero with WOW BookSwitch, the standard $399 conversion includes the current fiscal year plus three prior years of historical data. Additional years are available at $100 per year, up to 10 years total.'],
  ['What exactly gets migrated from QuickBooks Desktop?', 'We migrate 22 data types including your Chart of Accounts, Customers, Vendors, Item/Product List, Sales Tax Codes, Invoices, Bills, Bill Payments, Sales Receipts, Credit Memos, Estimates, Purchase Orders, Transfers, Deposits, Journal Entries, Inventory Assemblies, Classes, and more. Items that do not transfer include bank feeds, payroll history, attachments, memorised transactions, reconciled status, and custom reports.'],
  ['Is my data safe during the migration?', 'Data is securely processed in AWS regions. It is encrypted in transit (TLS 1.3) and at rest (AES-256), and heavily protected.'],
  ['What if the conversion is not accurate?', 'Every conversion is backed by a 95% accuracy guarantee. If we miss the threshold, the conversion is refunded in full. Accuracy is measured against three reports: trial balance, balance sheet, and P&L.'],
  ['Can I keep working in QuickBooks Desktop during migration?', 'No. Once submitted, new transactions should be recorded in Xero going forward. We recommend batching files for accounting firms with multiple clients to minimise downtime.'],
  ['Do classes and locations transfer to Xero?', 'Yes. Classes and location tracking are fully mapped and preserved during the conversion. Xero supports both features natively.'],
  ['What is the difference between DIY migration tools and WOW BookSwitch?', 'Free DIY tools run automated scripts with no validation. WOW BookSwitch combines AI validation (matching trial balance, balance sheet, and P&L) with a trained accountant who reviews the output and applies correcting entries before delivery.'],
  ['Will my multi-currency transactions migrate correctly?', 'Yes. Multi-currency transactions, exchange rates, and foreign-currency balances are fully supported. Our AI validates each currency against the original trial balance to ensure nothing is lost in translation.'],
  ['Is there a volume discount for firms with many files?', 'Yes. Orders of 30+ files receive a 15% discount. For portfolios of 100+ files, contact us for a volume agreement with confirmed pricing within two business hours.'],
  ['How much accounting history is included?', 'The standard $399 conversion includes the current fiscal year plus three prior years. Additional years are $100 per year, per file, up to 10 years in total.'],
  ['What doesn’t transfer to Xero?', 'Bank feeds, payroll history, memorised transactions, and reconciled status. Each needs a follow-up step in Xero, which the checklist on this page covers. Transaction attachments and your reports do transfer.'],
  ['Do I need to upload a file to ask about pricing?', 'No. Use the estimator on this page, request a formal quote, or book a call to discuss scope before you share any file.'],
];

// Customer story. Quotes are verbatim from the on-screen captions of the
// 44-second "QBD to Xero – Joni" cut (WOWBookSitch-QBD-to-XERO-Jonni.mp4).
// Name spelling (Joni) and permission to quote confirmed by the client team, Dec 2026.
// The full 2.5-minute call has no captions and has not been transcribed yet.
export const customer = {
  name: 'Joni',
  photo: '/customers/joni.webp',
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

// Route-specific copy used by the shared template (migration-page.js and its components).
export const copy = {
  meta: {
    title: 'QuickBooks Desktop to Xero Migration | WOW BookSwitch',
    description: 'Migrate QuickBooks Desktop to Xero in 1-3 business days. Flat rate with automated AI validation, CPA review, and a 95% accuracy guarantee.',
  },
  // H1 wording matches the live page (Dec 2026).
  heroTitle: [[['QuickBooks', 'qb'], [' to '], ['Xero', 'em-xero']], [['Migration.']]],
  heroSub: 'Convert QuickBooks Desktop to Xero.',
  pricingTitle: ['One flat rate.', 'QuickBooks Desktop to Xero.'],
  // The three guides the live page lists under "Guides for this migration" (Dec 2026).
  guides: ['quickbooks-desktop-to-xero-migration-checklist-2026', 'what-data-doesnt-transfer-when-you-migrate-quickbooks-desktop-to-xero', 'migrate-quickbooks-desktop-xero-without-losing-transactions'],
  turnaroundFrom: 'upload',
  walkthrough: {
    title: 'See how your books move to Xero',
    lead: 'Watch the QuickBooks Desktop to Xero migration walkthrough.',
    videoLabel: 'QuickBooks Desktop to Xero migration walkthrough',
    prepare: 'Prepare your Desktop file',
    map: 'Map your data to Xero',
    review: 'An accountant reviews discrepancies before your books move to Xero.',
  },
  // Section heading word for word from the live page (Dec 2026).
  processIntro: 'Four Steps to a Perfect QuickBooks to Xero Migration',
  steps: [
    { title: 'Prepare your file', lead: 'A clean file migrates cleanly.', body: 'Reconcile bank and card accounts, clear duplicates, save your core reports, and lock the period.', ui: 'prepare' },
    { title: 'Upload and map', lead: 'Secure upload, mapped by AI.', body: 'Upload your .QBW backup, or share a cloud link for files over 2 GB. Accounts, classes, and tax codes are mapped to Xero.', ui: 'upload' },
    { title: 'Validate the figures', lead: 'Checked by AI and a CPA.', body: 'AI compares your trial balance, balance sheet, and P&L. An accountant reviews anomalies and applies correcting entries.', ui: 'validate' },
    { title: 'Go live in Xero', lead: 'Pick up where you left off.', body: 'Log in to your balanced Xero organisation, then reconnect bank feeds and set up payroll and recurring transactions.', ui: 'golive' },
  ],
  screens: {
    prepare: { title: 'QuickBooks Desktop prep', done: ['Bank accounts reconciled', 'Duplicate customers and vendors merged', 'Trial balance and balance sheet saved', 'Desktop version and year end noted'], pending: 'Set the closing date password' },
    upload: { kind: 'file', title: 'Secure upload', badge: '.QBW', label: 'Company file', note: '412 MB · Desktop 2024', status: 'Uploaded' },
    map: [['Customers and vendors', 'Contacts'], ['Credit memos', 'Credit notes'], ['Class: East', 'Tracking: Region']],
    checkTitle: 'QuickBooks vs Xero reports',
    check: 'Foreign currency balances',
    golive: ['Connect bank feeds in Xero', 'Set up Xero payroll', 'Recreate repeating invoices'],
  },
  securityEyebrow: 'Secure upload',
  securityTitle: 'Your file and credentials',
  guide: {
    handling: 'credentials are deleted after extraction.',
    dataWord: 'QuickBooks',
    groups: [
      { name: 'Master lists', icon: 'm12 3 9 5-9 5-9-5z M3 12l9 5 9-5M3 16l9 5 9-5', items: ['Customers', 'Vendors', 'Chart of accounts', 'Items and products', 'Class lists and tracking', 'Sales tax codes'] },
      { name: 'Transactions and payments', icon: 'M3 8h17m-4-4 4 4-4 4M21 16H4m4-4-4 4 4 4', items: ['Invoices', 'Bills', 'Bill payments', 'Sales receipts', 'Credit memos', 'Estimates', 'Purchase orders', 'Transfers', 'Deposits', 'Multi-currency transactions', 'Journal entries', 'Inventory assemblies'] },
      { name: 'Reports and history', icon: 'M4 20h16 M6 16v-4 M12 16V8 M18 16V4', items: ['Historical data', 'Trial balance', 'Profit and loss', 'Balance sheet'] },
    ],
    stages: [
      { title: 'Before migration', image: 'checklist-cutout-before', items: ['Reconcile bank and credit card accounts up to the migration date.', 'Clear duplicate or obsolete contacts, and save your trial balance and balance sheet.', 'Lock the accounting period so no new entries are made during migration.'] },
      { title: 'During migration', image: 'checklist-cutout-during', items: ['Confirm your target organisation, QuickBooks region, Desktop version, fiscal year end, and history.', 'Upload your .QBW backup securely, or share a cloud link for files over 2 GB.', 'Provide admin credentials for extraction. They are encrypted and deleted once extraction is complete.'] },
      { title: 'After migration', image: 'checklist-cutout-after', items: ['Compare your core reports in Xero, reconnect bank feeds, and reconcile.', 'Set up payroll and recurring transactions.', 'Check that attachments came across with their transactions, and save any report views you use often.'] },
    ],
    resources: [
      ['Desktop to Xero checklist', '/resources/blog/quickbooks-desktop-to-xero-migration-checklist-2026'],
      ['What doesn’t transfer', '/resources/blog/what-data-doesnt-transfer-when-you-migrate-quickbooks-desktop-to-xero'],
      ['Guide to preserving transactions', '/resources/blog/migrate-quickbooks-desktop-xero-without-losing-transactions'],
    ],
  },
  challenge: 'QuickBooks Desktop file',
  chat: {
    walkthrough: ['Want to see how the switch works?', 'The walkthrough shows how to prepare your file, transfer your data, and check it in Xero.', 'Watch the walkthrough'],
    scope: ['What won’t transfer to Xero?', 'A few items need follow-up in Xero, such as bank feeds and payroll history. Attachments and reports do transfer.', 'See what needs follow-up'],
    details: ['What data moves to Xero?', 'The standard migration covers 22 data types, including contacts, transactions, and accounting reports.', 'See what transfers'],
  },
};
