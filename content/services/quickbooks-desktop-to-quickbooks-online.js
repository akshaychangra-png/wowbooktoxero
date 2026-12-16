// Route content for QuickBooks Desktop → QuickBooks Online, on the shared template.
// Facts are from the live page (wowbookswitch.com/quickbooks-desktop-to-quickbooks-online, checked 16 Dec 2026).
// Items marked REVIEW need business confirmation before the page is published.
import { journeyStages } from '@/content/services/journey';
import { security as uploadSecurity } from '@/content/services/quickbooks-desktop-to-xero';
import { INDEXABLE, pricing as sharedPricing } from '@/lib/site';

export const route = {
  slug: 'quickbooks-desktop-to-quickbooks-online',
  quoteRoute: 'quickbooks-desktop-to-quickbooks-online',
  source: 'QuickBooks Desktop',
  target: 'QuickBooks Online',
  url: 'https://wowbookswitch.com/quickbooks-desktop-to-quickbooks-online',
  brand: { source: 'qb', target: 'qb' },
  // New review page: kept out of search until it replaces the live page.
  indexable: INDEXABLE,
};

// Same flat rate as the other routes: $399 per file, current year plus 3 prior years, $100 per extra year, up to 10 years.
export const pricing = sharedPricing;

// The live page lists six items, including Attachments and Custom Reports. Per the client team (Dec 2026),
// attachments and reports DO transfer, so only these four are listed. REVIEW: the live page needs the same update.
export const exclusions = [
  ['Bank feeds', 'Reconnect them in QuickBooks Online after migration.', 'bank-feeds'],
  ['Payroll history', 'QuickBooks Online payroll needs a fresh setup. Historical pay stubs do not transfer.', 'payroll-history'],
  ['Memorised transactions', 'Recreate recurring templates in QuickBooks Online.', 'memorised-transactions'],
  ['Reconciled status', 'Reconciliation flags reset, so plan a fresh reconciliation.', 'reconciled-status'],
];

// Upload route, same handling as Desktop to Xero (live page Step 3).
export const security = uploadSecurity;

export const faqs = [
  // Questions and answers 1-10 are word for word from the live page (Dec 2026); the rest are additions.
  ['How long does a QuickBooks Desktop to QuickBooks Online migration take?', 'Most conversions complete in 1 to 3 business days from upload. File size and complexity affect timing. Multiple files run in parallel — there is no queue.'],
  ['Will my historical data transfer to QuickBooks Online?', 'Yes. The standard $399 conversion includes the current fiscal year plus three prior years of historical data. Additional years are available at $100 per year, up to 10 years total.'],
  ['What exactly gets migrated from QuickBooks Desktop?', 'We migrate 24 data types including your Chart of Accounts, Customers, Vendors, Employees, Invoices, Bills, Bill Payments, Sales Receipts, Estimates, Purchase Orders, Journal Entries, Checks, Credit Memos, Vendor Credits, Classes, and more. Items that do not transfer include bank feeds, payroll history, attachments, memorised transactions, reconciled status, and custom reports.'],
  ['Is my data safe during the migration?', 'Data is securely processed in AWS regions. It is encrypted in transit (TLS 1.3) and at rest (AES-256), and heavily protected.'],
  ['What if the conversion is not accurate?', 'Every conversion is backed by a 95% accuracy guarantee. If we miss the threshold, the conversion is refunded in full. Accuracy is measured against three reports: trial balance, balance sheet, and P&L.'],
  ['Can I keep working in QuickBooks Desktop during migration?', 'No. Once submitted, new transactions should be recorded in QuickBooks Online going forward. We recommend batching files for accounting firms with multiple clients to minimise downtime.'],
  ['Do classes and locations transfer to QuickBooks Online?', 'Yes. Classes and location tracking are fully mapped and preserved during the conversion. QuickBooks Online Advanced supports both features natively.'],
  ['What is the difference between DIY migration tools and WOW BookSwitch?', 'Free DIY tools run automated scripts with no validation. WOW BookSwitch combines AI validation (matching trial balance, balance sheet, and P&L) with a trained accountant who reviews the output and applies correcting entries before delivery.'],
  ['Will my multi-currency transactions migrate correctly?', 'Yes. Multi-currency transactions, exchange rates, and foreign-currency balances are fully supported. Our AI validates each currency against the original trial balance to ensure nothing is lost in translation.'],
  ['Is there a volume discount for firms with many files?', 'Yes. Orders of 30+ files receive a 15% discount. For portfolios of 100+ files, contact us for a volume agreement with confirmed pricing within two business hours.'],
  ['How much accounting history is included?', 'The standard $399 conversion includes the current fiscal year plus three prior years. Additional years are $100 per year, per file, up to 10 years in total.'],
  ['What doesn’t transfer to QuickBooks Online?', 'Bank feeds, payroll history, memorised transactions, and reconciled status. Each needs a follow-up step in QuickBooks Online, which the checklist on this page covers. Transaction attachments and your reports do transfer.'],
  ['Do I need to upload a file to ask about pricing?', 'No. Use the estimator on this page, request a formal quote, or book a call to discuss scope before you share any file.'],
];

export const copy = {
  meta: {
    title: 'QuickBooks Desktop to Online Migration | WOW BookSwitch',
    description: 'Convert QuickBooks Desktop to QuickBooks Online in 1-3 business days. CPA-reviewed and AI-validated for per file with full data integrity.',
  },
  // H1 wording matches the live page (Dec 2026).
  heroTitle: [[['QuickBooks', 'qb'], [' Desktop']], [['to '], ['Online', 'em-qb'], [' Migration.']]],
  heroSub: 'Done Right.',
  pricingTitle: ['One flat rate.', 'Desktop to Online.'],
  // The three guides the live page lists under "Guides for this migration" (Dec 2026).
  guides: ['should-you-switch-from-quickbooks-desktop-to-online-a-decision-guide', 'how-to-convert-quickbooks-desktop-to-online-without-losing-data', 'what-doesnt-transfer-when-you-move-quickbooks-desktop-to-online'],
  turnaroundFrom: 'upload',
  walkthrough: {
    title: 'See how your books move to QuickBooks Online',
    // REVIEW: the walkthrough video shows the Desktop to Xero route. Replace it when a route video exists.
    lead: 'The video shows a QuickBooks Desktop to Xero switch. Your QuickBooks Desktop to QuickBooks Online migration follows the same prepare, map, validate, and review steps.',
    videoLabel: 'WOW BookSwitch migration walkthrough',
    prepare: 'Prepare your Desktop file',
    map: 'Map your data to QuickBooks Online',
    review: 'An accountant reviews discrepancies before your books move to QuickBooks Online.',
  },
  // Section heading word for word from the live page (Dec 2026).
  processIntro: 'Four Steps to Migrate QuickBooks Desktop to Online',
  steps: [
    { title: 'Prepare your file', lead: 'A clean file migrates cleanly.', body: 'Reconcile bank and card accounts, clear duplicates, save your core reports, and lock the period.', ui: 'prepare' },
    { title: 'Upload and map', lead: 'Secure upload, mapped by AI.', body: 'Upload your .QBW backup, or share a cloud link for files over 2 GB. Accounts, classes, and tax codes are mapped to QuickBooks Online.', ui: 'upload' },
    { title: 'Validate the figures', lead: 'Checked by AI and a CPA.', body: 'AI compares your trial balance, balance sheet, and P&L. An accountant reviews anomalies and applies correcting entries.', ui: 'validate' },
    { title: 'Go live in QuickBooks Online', lead: 'Pick up where you left off.', body: 'Log in to your balanced QuickBooks Online company, then reconnect bank feeds and set up payroll and recurring transactions.', ui: 'golive' },
  ],
  screens: {
    prepare: { title: 'QuickBooks Desktop prep', done: ['Bank accounts reconciled', 'Inactive items and accounts cleaned up', 'Trial balance and balance sheet saved', 'Desktop version and year end noted'], pending: 'Set the closing date password' },
    upload: { kind: 'file', title: 'Secure upload', badge: '.QBW', label: 'Company file', note: '412 MB · Desktop Enterprise', status: 'Uploaded' },
    map: [['Item list', 'Products and services'], ['Class: East', 'Class: East'], ['Sales tax items', 'Sales tax rates']],
    checkTitle: 'Desktop vs Online reports',
    check: 'Totals by class',
    golive: ['Connect bank feeds in QuickBooks Online', 'Set up QuickBooks Online Payroll', 'Recreate memorised transactions as recurring'],
  },
  securityEyebrow: 'Secure upload',
  securityTitle: 'Your file and credentials',
  guide: {
    handling: 'credentials are deleted after extraction.',
    dataWord: 'QuickBooks Desktop',
    groups: [
      { name: 'Master lists', icon: 'm12 3 9 5-9 5-9-5z M3 12l9 5 9-5M3 16l9 5 9-5', items: ['Customers', 'Vendors', 'Employees', 'Chart of accounts', 'Items and products', 'Class lists and tracking', 'Sales tax codes and rates'] },
      { name: 'Transactions and payments', icon: 'M3 8h17m-4-4 4 4-4 4M21 16H4m4-4-4 4 4 4', items: ['Invoices', 'Bills', 'Bill payments', 'Sales receipts', 'Credit memos', 'Vendor credits', 'Estimates', 'Purchase orders', 'Checks and card charges', 'Deposits', 'Payments', 'Multi-currency transactions', 'Journal entries'] },
      { name: 'Reports and history', icon: 'M4 20h16 M6 16v-4 M12 16V8 M18 16V4', items: ['Historical data', 'Trial balance', 'Profit and loss', 'Balance sheet'] },
    ],
    // Full live journey (Steps 1 to 5) in three cards; see journey.js.
    stages: journeyStages({ brand: route.brand, connect: { title: 'Step 3 · Upload your file and details', items: [
        'Provide your target organisation name and QuickBooks region.',
        'Select your QuickBooks Desktop version, fiscal year end, and migration history.',
        'Securely upload your .QBW backup file, or share a cloud link for files larger than 2 GB.',
        'Enter your QuickBooks admin username and password so the system can extract the data.',
      ], note: 'Your file and credentials are encrypted at rest and in transit. Credentials are permanently deleted after extraction.' } }),
    resources: [
      ['Should you switch to Online?', '/resources/blog/should-you-switch-from-quickbooks-desktop-to-online-a-decision-guide'],
      ['Convert without losing data', '/resources/blog/how-to-convert-quickbooks-desktop-to-online-without-losing-data'],
      ['What doesn’t transfer', '/resources/blog/what-doesnt-transfer-when-you-move-quickbooks-desktop-to-online'],
    ],
  },
  challenge: 'QuickBooks Desktop file',
  chat: {
    walkthrough: ['Want to see how the switch works?', 'The walkthrough shows how to prepare your file, transfer your data, and check the figures.', 'Watch the walkthrough'],
    scope: ['What won’t transfer to QuickBooks Online?', 'A few items need follow-up in QuickBooks Online, such as bank feeds and payroll history. Attachments and reports do transfer.', 'See what needs follow-up'],
    details: ['What data moves to QuickBooks Online?', 'The standard migration covers 24 data types, including contacts, transactions, and accounting reports.', 'See what transfers'],
  },
};
