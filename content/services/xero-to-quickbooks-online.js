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
  ['How long does a Xero to QuickBooks Online migration take?', 'Most conversions complete in 1 to 3 business days once your Xero organisation is connected. File size and complexity affect timing, and multiple files run in parallel.'],
  ['How much accounting history is included?', 'The standard $399 conversion includes the current fiscal year plus three prior years. Additional years are $100 per year, per file, up to 10 years in total.'],
  ['What gets migrated from Xero?', '22 data types, including your chart of accounts, customers, vendors, items, sales tax rates, invoices, bills, bill payments, credit memos, vendor credits, purchase orders, purchases, deposits, payments, transfers, journal entries, and tracking.'],
  ['What doesn’t transfer to QuickBooks Online?', 'Bank feeds, payroll history, repeating transactions, and reconciled status. Each needs a follow-up step in QuickBooks Online, which the checklist on this page covers. Transaction attachments and your reports do transfer.'],
  ['How do you get my Xero data?', 'You connect Xero to the portal through Xero’s secure OAuth and choose the organisation to migrate, then invite support@wowzer.tech as a Standard user or Admin. Once extraction is complete you can disconnect the app and remove our access.'],
  ['Is my data safe during the migration?', 'Data is processed in AWS and encrypted in transit (TLS 1.3) and at rest (AES-256). The Xero connection uses OAuth, so your password is never stored.'],
  ['What if the conversion is not accurate?', 'Every conversion is backed by a 95% accuracy guarantee. If the conversion misses that threshold, it is refunded in full. Accuracy is measured against three reports: trial balance, balance sheet, and profit and loss.'],
  ['Can I keep working in Xero during migration?', 'No. Lock the period before you connect. Transactions entered in Xero after submission are not carried over, so record new activity in QuickBooks Online once your books are handed over.'],
  // REVIEW: the live FAQ says "Classes and location tracking are fully mapped and preserved". Confirm how
  // Xero tracking categories map (to classes, locations, or both).
  ['Do tracking categories and multi-currency transactions transfer?', 'Yes. Xero tracking is mapped to class and location tracking in QuickBooks Online. Multi-currency transactions, exchange rates, and foreign-currency balances are validated against your original trial balance.'],
  ['Is there a volume discount for accounting firms?', 'Orders of 30 or more files receive a 15% discount. For portfolios of 100 or more files, contact the team for a volume agreement.'],
];

export const copy = {
  meta: {
    title: 'Xero to QuickBooks Online Migration | WOW BookSwitch',
    description: 'Xero to QuickBooks Online migration from $399 per file: AI-validated, CPA-reviewed, a 95% accuracy guarantee and 1–3 business day turnaround. Get a quote now.',
    social: 'See what transfers, plan your cutover, and estimate your Xero to QuickBooks Online migration.',
  },
  heroTitle: [[['Xero', 'xero'], [' to '], ['QuickBooks', 'em-qb']], [['Online Migration']]],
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
  processIntro: 'Four steps from your Xero organisation to balanced books in QuickBooks Online.',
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
