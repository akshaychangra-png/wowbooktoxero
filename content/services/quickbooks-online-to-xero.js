// Route content for QuickBooks Online → Xero, on the shared template.
// Facts are from the live page (wowbookswitch.com/quickbooks-online-to-xero, checked 16 Dec 2026).
// Items marked REVIEW need business confirmation before the page is published.
import { journeyStages } from '@/content/services/journey';
import { INDEXABLE, pricing as sharedPricing } from '@/lib/site';

export const route = {
  slug: 'quickbooks-online-to-xero',
  quoteRoute: 'quickbooks-online-to-xero',
  source: 'QuickBooks Online',
  target: 'Xero',
  url: 'https://wowbookswitch.com/quickbooks-online-to-xero',
  brand: { source: 'qb', target: 'xero' },
  // New review page: kept out of search until it replaces the live page.
  indexable: INDEXABLE,
};

export const pricing = sharedPricing;

// The live page lists six items, including Attachments and Custom Reports. Per the client team (Dec 2026),
// attachments and reports DO transfer, so only these four are listed. REVIEW: the live page needs the same update.
export const exclusions = [
  ['Bank feeds', 'Reconnect them in Xero after migration.', 'bank-feeds'],
  ['Payroll history', 'Xero payroll needs a fresh setup. Historical pay stubs do not transfer.', 'payroll-history'],
  ['Recurring transactions', 'Recreate recurring templates as repeating transactions in Xero.', 'memorised-transactions'],
  ['Reconciled status', 'Reconciliation flags reset, so plan a fresh reconciliation.', 'reconciled-status'],
];

// Connection route: Intuit OAuth plus a support user, from the live page's Step 3.
export const security = [
  ['Secure QuickBooks connection', 'Connect through Intuit’s secure OAuth in the portal. Your QuickBooks password is never shared or stored.', 'oauth-connect'],
  ['Encrypted end to end', 'Your data is encrypted in transit (TLS 1.3) and at rest (AES-256), processed in AWS.', 'encryption-lock'],
  ['Access removed afterwards', 'You are told when extraction is complete, so you can disconnect the app and remove our access.', 'access-removed'],
];

export const faqs = [
  // Questions and answers 1-10 are word for word from the live page (Dec 2026); the rest are additions.
  ['How long does a QuickBooks Online to Xero migration take?', 'Most conversions complete in 1 to 3 business days from upload. File size and complexity affect timing. Multiple files run in parallel — there is no queue.'],
  ['Will my historical data transfer to Xero?', 'Yes. The standard $399 conversion includes the current fiscal year plus three prior years of historical data. Additional years are available at $100 per year, up to 10 years total.'],
  ['What exactly gets migrated from QuickBooks Online?', 'We migrate 20 data types including your Chart of Accounts, Customers & Vendors, Item/Product List, Sales Tax Rates, Invoices, Bills, Credit Notes, Estimates/Quotes, Purchase Orders, Spend/Receive Money, Payments, Transfers, Manual Journals, Inventory Journals, Classes, and more. Items that do not transfer include bank feeds, payroll history, attachments, memorised transactions, reconciled status, and custom reports.'],
  ['Is my data safe during the migration?', 'Data is securely processed in AWS regions. It is encrypted in transit (TLS 1.3) and at rest (AES-256), and heavily protected.'],
  ['What if the conversion is not accurate?', 'Every conversion is backed by a 95% accuracy guarantee. If we miss the threshold, the conversion is refunded in full. Accuracy is measured against three reports: trial balance, balance sheet, and P&L.'],
  ['Can I keep working in QuickBooks Online during migration?', 'No. Once submitted, new transactions should be recorded in Xero going forward. We recommend batching files for accounting firms with multiple clients to minimise downtime.'],
  ['Do classes and locations transfer to Xero?', 'Yes. Classes and location tracking are fully mapped and preserved during the conversion. Xero supports both features natively.'],
  ['What is the difference between DIY migration tools and WOW BookSwitch?', 'Free DIY tools run automated scripts with no validation. WOW BookSwitch combines AI validation (matching trial balance, balance sheet, and P&L) with a trained accountant who reviews the output and applies correcting entries before delivery.'],
  ['Will my multi-currency transactions migrate correctly?', 'Yes. Multi-currency transactions, exchange rates, and foreign-currency balances are fully supported. Our AI validates each currency against the original trial balance to ensure nothing is lost in translation.'],
  ['Is there a volume discount for firms with many files?', 'Yes. Orders of 30+ files receive a 15% discount. For portfolios of 100+ files, contact us for a volume agreement with confirmed pricing within two business hours.'],
  ['How much accounting history is included?', 'The standard $399 conversion includes the current fiscal year plus three prior years. Additional years are $100 per year, per file, up to 10 years in total.'],
  ['What doesn’t transfer to Xero?', 'Bank feeds, payroll history, recurring transactions, and reconciled status. Each needs a follow-up step in Xero, which the checklist on this page covers. Transaction attachments and your reports do transfer.'],
];

export const copy = {
  meta: {
    title: 'QuickBooks Online to Xero Migration | WOW BookSwitch',
    description: 'Convert QuickBooks Online to Xero in 1-3 business days. AI-validated, CPA-reviewed migration. $399 per file. 95% accuracy guarantee.',
  },
  // H1 wording matches the live page (Dec 2026).
  heroTitle: [[['QuickBooks', 'qb'], [' Online']], [['to '], ['Xero', 'em-xero'], [' Migration.']]],
  pricingTitle: ['One flat rate.', 'Cloud to Cloud.'],
  // The three guides the live page lists under "Guides for this migration" (Dec 2026).
  guides: ['how-to-migrate-from-quickbooks-online-to-xero-step-by-step', 'quickbooks-online-to-xero-conversion-what-transfers-and-what-doesnt', 'free-vs-paid-quickbooks-to-xero-migration-what-you-get-and-what-you-risk'],
  turnaroundFrom: 'connection',
  walkthrough: {
    title: 'See how your books move to Xero',
    // Route video from the client's Drive (WOWBookSitch-QBO-to-XERO.mp4), 720x1280 H.264, already web-ready.
    lead: 'Watch the QuickBooks Online to Xero migration walkthrough.',
    videoLabel: 'QuickBooks Online to Xero migration walkthrough',
    video: '/migration-qbo-xero.mp4',
    poster: '/migration-qbo-xero-poster.webp',
    prepare: 'Prepare your QuickBooks company',
    map: 'Map your data to Xero',
    review: 'An accountant reviews discrepancies before your books move to Xero.',
  },
  // Section heading word for word from the live page (Dec 2026).
  processIntro: 'Four Steps to a Perfect QuickBooks Online to Xero Migration',
  steps: [
    { title: 'Prepare your books', lead: 'Clean books migrate cleanly.', body: 'Reconcile bank and card accounts, clear duplicates, save your core reports, and lock the period in QuickBooks Online.', ui: 'prepare' },
    { title: 'Connect and map', lead: 'Secure connection, mapped by AI.', body: 'Connect QuickBooks Online through secure OAuth and choose your company. Accounts, classes, and tax rates are mapped to Xero.', ui: 'upload' },
    { title: 'Validate the figures', lead: 'Checked by AI and a CPA.', body: 'AI compares your trial balance, balance sheet, and P&L. An accountant reviews anomalies and applies correcting entries.', ui: 'validate' },
    { title: 'Go live in Xero', lead: 'Pick up where you left off.', body: 'Log in to your balanced Xero organisation, then reconnect bank feeds and set up payroll and recurring transactions.', ui: 'golive' },
  ],
  screens: {
    prepare: { title: 'QuickBooks Online prep', done: ['Bank accounts reconciled', 'Duplicate customers and vendors merged', 'Trial balance and balance sheet saved', 'support@wowzer.tech invited as a user'], pending: 'Close the books in QuickBooks Online' },
    upload: { kind: 'oauth', title: 'Secure connection', label: 'QuickBooks company', note: 'Authorised with Intuit sign-in', status: 'Connected' },
    map: [['Customers and vendors', 'Contacts'], ['Class: East', 'Tracking: Region'], ['Expenses', 'Spend money']],
    checkTitle: 'QuickBooks vs Xero reports',
    check: 'Class to tracking totals',
    golive: ['Connect bank feeds in Xero', 'Set up Xero payroll', 'Recreate recurring transactions as repeating'],
  },
  securityEyebrow: 'Secure connection',
  securityTitle: 'Your company and login',
  guide: {
    handling: 'the OAuth connection means your QuickBooks password is never stored.',
    dataWord: 'QuickBooks Online',
    groups: [
      { name: 'Master lists', icon: 'm12 3 9 5-9 5-9-5z M3 12l9 5 9-5M3 16l9 5 9-5', items: ['Customers and vendors', 'Chart of accounts', 'Items and products', 'Class lists and tracking', 'Sales tax rates'] },
      { name: 'Transactions and payments', icon: 'M3 8h17m-4-4 4 4-4 4M21 16H4m4-4-4 4 4 4', items: ['Invoices', 'Bills', 'Credit notes', 'Estimates and quotes', 'Purchase orders', 'Spend and receive money', 'Payments', 'Transfers', 'Manual journals', 'Inventory journals', 'Multi-currency transactions'] },
      { name: 'Reports and history', icon: 'M4 20h16 M6 16v-4 M12 16V8 M18 16V4', items: ['Historical data', 'Trial balance', 'Profit and loss', 'Balance sheet'] },
    ],
    // Full live journey (Steps 1 to 5) in three cards; see journey.js.
    stages: journeyStages({ brand: route.brand, connect: { title: 'Step 3 · Connect your account', items: [
        'Click Connect to QuickBooks in the portal.',
        'Select the company file you want to migrate.',
        'Invite support@wowzer.tech as a Standard user or Admin in your QuickBooks Online settings.',
        'You are notified once extraction is complete, so you can disconnect the app and remove our access.',
      ], note: 'The connection uses Intuit’s secure OAuth. Your credentials are never stored.' } }),
    resources: [
      ['Step-by-step migration guide', '/resources/blog/how-to-migrate-from-quickbooks-online-to-xero-step-by-step'],
      ['What transfers and what doesn’t', '/resources/blog/quickbooks-online-to-xero-conversion-what-transfers-and-what-doesnt'],
      ['Free vs paid migration', '/resources/blog/free-vs-paid-quickbooks-to-xero-migration-what-you-get-and-what-you-risk'],
    ],
  },
  challenge: 'QuickBooks Online file',
  chat: {
    walkthrough: ['Want to see how the switch works?', 'The walkthrough shows how to prepare your books, transfer your data, and check them in Xero.', 'Watch the walkthrough'],
    scope: ['What won’t transfer to Xero?', 'A few items need follow-up in Xero, such as bank feeds and payroll history. Attachments and reports do transfer.', 'See what needs follow-up'],
    details: ['What data moves to Xero?', 'The standard migration covers 20 data types, including contacts, transactions, and accounting reports.', 'See what transfers'],
  },
};
