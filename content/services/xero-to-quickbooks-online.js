// Route content for Xero → QuickBooks Online, on the shared template.
// Facts are from the live page (wowbookswitch.com/xero-to-quickbooks-online, checked 16 Dec 2026).
// Items marked REVIEW need business confirmation before the page is published.
import { journeyStages } from '@/content/services/journey';
import { INDEXABLE, pricing as sharedPricing } from '@/lib/site';

export const route = {
  slug: 'xero-to-quickbooks-online',
  quoteRoute: 'xero-to-quickbooks-online',
  source: 'Xero',
  target: 'QuickBooks Online',
  url: 'https://wowbookswitch.com/xero-to-quickbooks-online',
  brand: { source: 'xero', target: 'qb' },
  // New review page: kept out of search until it replaces the live page.
  indexable: INDEXABLE,
};

export const pricing = sharedPricing;

// The live page lists six items, including Attachments and Custom Reports. Per the client team (Dec 2026),
// attachments and reports DO transfer, so only these four are listed. REVIEW: the live page needs the same update.
export const exclusions = [
  ['Bank feeds', 'Reconnect them in QuickBooks Online after migration.', 'bank-feeds'],
  ['Payroll history', 'QuickBooks Online payroll needs a fresh setup. Historical pay stubs do not transfer.', 'payroll-history'],
  ['Repeating transactions', 'Recreate repeating invoices and bills as recurring transactions in QuickBooks Online.', 'memorised-transactions'],
  ['Reconciled status', 'Reconciliation flags reset, so plan a fresh reconciliation.', 'reconciled-status'],
];

// Connection route: Xero OAuth plus a support user, from the live page's Step 3.
export const security = [
  ['Secure Xero connection', 'Connect through Xero’s secure OAuth in the portal. Your Xero password is never shared or stored.', 'oauth-connect'],
  ['Encrypted end to end', 'Your data is encrypted in transit (TLS 1.3) and at rest (AES-256), processed in AWS.', 'encryption-lock'],
  ['Access removed afterwards', 'You are told when extraction is complete, so you can disconnect the app and remove our access.', 'access-removed'],
];

export const faqs = [
  // Questions and answers 1-11 are word for word from the live page (Dec 2026); the rest are additions.
  ['How long does a Xero to QuickBooks Online migration take?', 'Most Xero to QuickBooks migrations are completed within 1 to 3 business days from upload. File size and complexity affect timing. Multiple files run in parallel — there is no queue.'],
  ['Will my historical data transfer to QuickBooks Online?', 'Yes. The standard $399 conversion includes the current fiscal year plus three prior years of historical data. Additional years are available at $100 per year, up to 10 years total.'],
  ['What exactly gets migrated from Xero?', 'When you convert Xero to QuickBooks Online, we migrate 22 data types including your Chart of Accounts, Customers, Vendors, Item/Product List, Sales Tax Rates, Invoices, Bills, Bill Payments, Credit Memos, Vendor Credits, Purchase Orders, Purchases, Deposits, Payments, Transfers, Journal Entries, Classes, and more. Items that do not transfer include bank feeds, payroll history, attachments, memorised transactions, reconciled status, and custom reports.'],
  ['Is my data safe during the migration?', 'Data is securely processed in AWS regions. It is encrypted in transit (TLS 1.3) and at rest (AES-256), and heavily protected.'],
  ['What if the conversion is not accurate?', 'Every conversion is backed by a 95% accuracy guarantee. If we miss the threshold, the conversion is refunded in full. Accuracy is measured against three reports: trial balance, balance sheet, and P&L.'],
  ['Can I keep working in Xero during migration?', 'No. Once submitted, new transactions should be recorded in QuickBooks Online going forward. We recommend batching files for accounting firms with multiple clients to minimise downtime.'],
  ['Do classes and locations transfer to QuickBooks Online?', 'Yes. Classes and location tracking are fully mapped and preserved during the conversion. QuickBooks Online Advanced supports both features natively.'],
  ['What is the difference between DIY migration tools and WOW BookSwitch?', 'Free DIY tools run automated scripts with no validation. WOW BookSwitch combines AI validation (matching trial balance, balance sheet, and P&L) with a trained accountant who reviews the output and applies correcting entries before delivery.'],
  ['Will my multi-currency transactions migrate correctly?', 'Yes. Multi-currency transactions, exchange rates, and foreign-currency balances are fully supported. Our AI validates each currency against the original trial balance to ensure nothing is lost in translation.'],
  ['Is there a volume discount for firms with many files?', 'Yes. Orders of 30+ files receive a 15% discount. For portfolios of 100+ files, contact us for a volume agreement with confirmed pricing within two business hours.'],
  ['Can I switch from Xero to QuickBooks without losing historical data?', 'Yes. WOW BookSwitch preserves your full transaction history when you switch from Xero to QuickBooks. Our automated process transfers chart of accounts, invoices, bills, payments, journal entries, and bank reconciliation data. Every record is validated before and after the Xero to QuickBooks Online migration so nothing falls through the cracks.'],
  ['How much accounting history is included?', 'The standard $399 conversion includes the current fiscal year plus three prior years. Additional years are $100 per year, per file, up to 10 years in total.'],
  ['What doesn’t transfer to QuickBooks Online?', 'Bank feeds, payroll history, repeating transactions, and reconciled status. Each needs a follow-up step in QuickBooks Online, which the checklist on this page covers. Transaction attachments and your reports do transfer.'],
];

export const copy = {
  meta: {
    title: 'Xero to QuickBooks Migration | WOW BookSwitch',
    description: 'Convert Xero to QuickBooks Online in 1-3 business days. AI-validated Xero to QuickBooks migration with CPA review. $399 per file. 95% accuracy guarantee.',
  },
  // H1 wording matches the live page (Dec 2026).
  heroTitle: [[['Xero', 'xero'], [' to '], ['QuickBooks', 'em-qb']], [['Online Migration.']]],
  pricingTitle: ['One flat rate.', 'Xero to QuickBooks Online.'],
  // The three guides the live page lists under "Guides for this migration" (Dec 2026).
  guides: ['how-to-convert-xero-to-quickbooks-online-without-data-loss', 'what-data-does-not-transfer-xero-to-quickbooks-online', 'how-to-transfer-data-from-xero-to-quickbooks-online'],
  turnaroundFrom: 'connection',
  walkthrough: {
    title: 'See how your books move to QuickBooks Online',
    // REVIEW: the walkthrough video shows the Desktop to Xero route. Replace it when a route video exists.
    lead: 'The video shows a QuickBooks Desktop to Xero switch. Your Xero to QuickBooks Online migration follows the same prepare, map, validate, and review steps.',
    videoLabel: 'WOW BookSwitch migration walkthrough',
    prepare: 'Prepare your Xero organisation',
    map: 'Map your data to QuickBooks Online',
    review: 'An accountant reviews discrepancies before your books move to QuickBooks Online.',
  },
  // Section heading word for word from the live page (Dec 2026).
  processIntro: 'Four Steps to a Perfect Xero to QuickBooks Migration',
  steps: [
    { title: 'Prepare your books', lead: 'Clean books migrate cleanly.', body: 'Reconcile bank and card accounts, clear duplicates, save your core reports, and lock the period in Xero.', ui: 'prepare' },
    { title: 'Connect and map', lead: 'Secure connection, mapped by AI.', body: 'Connect Xero through secure OAuth and choose your organisation. Accounts, tracking, and tax rates are mapped to QuickBooks Online.', ui: 'upload' },
    { title: 'Validate the figures', lead: 'Checked by AI and a CPA.', body: 'AI compares your trial balance, balance sheet, and P&L. An accountant reviews anomalies and applies correcting entries.', ui: 'validate' },
    { title: 'Go live in QuickBooks Online', lead: 'Pick up where you left off.', body: 'Log in to your balanced QuickBooks Online company, then reconnect bank feeds and set up payroll and recurring transactions.', ui: 'golive' },
  ],
  screens: {
    prepare: { title: 'Xero prep', done: ['Bank accounts reconciled in Xero', 'Duplicate contacts archived', 'Trial balance and balance sheet exported', 'support@wowzer.tech invited to Xero'], pending: 'Set a lock date in Xero' },
    upload: { kind: 'oauth', title: 'Secure connection', label: 'Xero organisation', note: 'Authorised with Xero sign-in', status: 'Connected' },
    map: [['Contacts', 'Customers and vendors'], ['Tracking: Region', 'Class: Region'], ['Spend money', 'Expenses']],
    checkTitle: 'Xero vs QuickBooks reports',
    check: 'Tracking to class totals',
    golive: ['Connect bank feeds in QuickBooks Online', 'Set up QuickBooks Online Payroll', 'Recreate repeating invoices as recurring'],
  },
  securityEyebrow: 'Secure connection',
  securityTitle: 'Your organisation and login',
  guide: {
    handling: 'the OAuth connection means your Xero password is never stored.',
    dataWord: 'Xero',
    groups: [
      { name: 'Master lists', icon: 'm12 3 9 5-9 5-9-5z M3 12l9 5 9-5M3 16l9 5 9-5', items: ['Customers', 'Vendors', 'Chart of accounts', 'Items and products', 'Tracking and classes', 'Sales tax rates'] },
      { name: 'Transactions and payments', icon: 'M3 8h17m-4-4 4 4-4 4M21 16H4m4-4-4 4 4 4', items: ['Invoices', 'Bills', 'Bill payments', 'Credit memos', 'Vendor credits', 'Purchase orders', 'Purchases (expenses)', 'Deposits', 'Payments', 'Transfers', 'Journal entries', 'Multi-currency transactions'] },
      { name: 'Reports and history', icon: 'M4 20h16 M6 16v-4 M12 16V8 M18 16V4', items: ['Historical data', 'Trial balance', 'Profit and loss', 'Balance sheet'] },
    ],
    // Full live journey (Steps 1 to 5) in three cards; see journey.js.
    stages: journeyStages({ brand: route.brand, connect: { title: 'Step 3 · Connect your account', items: [
        'Click Connect to Xero in the portal.',
        'Select the organisation you want to migrate.',
        'Invite support@wowzer.tech as a Standard user or Admin in your Xero settings.',
        'You are notified once extraction is complete, so you can disconnect the app and remove our access.',
      ], note: 'The connection uses Xero’s secure OAuth. Your credentials are never stored.' } }),
    resources: [
      ['Convert without data loss', '/resources/blog/how-to-convert-xero-to-quickbooks-online-without-data-loss'],
      ['What doesn’t transfer', '/resources/blog/what-data-does-not-transfer-xero-to-quickbooks-online'],
      ['How to transfer your data', '/resources/blog/how-to-transfer-data-from-xero-to-quickbooks-online'],
    ],
  },
  challenge: 'Xero file',
  chat: {
    walkthrough: ['Want to see how the switch works?', 'The walkthrough shows how to prepare your books, transfer your data, and check the figures.', 'Watch the walkthrough'],
    scope: ['What won’t transfer to QuickBooks Online?', 'A few items need follow-up in QuickBooks Online, such as bank feeds and payroll history. Attachments and reports do transfer.', 'See what needs follow-up'],
    details: ['What data moves to QuickBooks Online?', 'The standard migration covers 22 data types, including contacts, transactions, and accounting reports.', 'See what transfers'],
  },
};
