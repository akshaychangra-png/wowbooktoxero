import { portalUrl } from '@/lib/site';

// Homepage copy. It started word for word from the live wowbookswitch.com homepage (Dec 2026); on 17 Dec 2026
// the client's meeting notes asked for clearer, direction-specific wording (migrate from QuickBooks to Xero and
// back, not "QuickBooks conversion"), fixed grammar, no 24/7 or zero-data-loss claims, and a renamed process.
// Edit wording here, not in the sections.

const live = 'https://wowbookswitch.com';

export const meta = {
  // Title as on the live homepage; the description now names the migration directions (17 Dec 2026 notes).
  title: 'QuickBooks Migration & Xero Migration | WOW BookSwitch',
  description: 'AI-validated, CPA-reviewed migration between QuickBooks and Xero: QuickBooks Desktop or Online to Xero, Xero to QuickBooks Online, and QuickBooks Desktop to Online. $399 flat in 1-3 business days.',
  ogTitle: 'QuickBooks Migration & Xero Migration | WOW BookSwitch',
  ogDescription: 'AI-validated, CPA-reviewed migration between QuickBooks and Xero: QuickBooks Desktop or Online to Xero, Xero to QuickBooks Online, and QuickBooks Desktop to Online. $399 flat in 1-3 business days.',
};

export const hero = {
  // The H1 names both platforms so the four paths below read at once (17 Dec 2026 notes).
  title: 'QuickBooks and Xero migration made easy.',
  accent: 'easy.',   // the word the headline highlights (the promise)
  lead: 'Pick your path below to migrate between QuickBooks and Xero. Every file is AI-validated and reviewed by a CPA, with 95%+ accuracy guaranteed in 1-3 business days.',
};

// [from, to, href, fromBrand, toBrand]
export const paths = [
  ['QuickBooks Desktop', 'Xero', '/quickbooks-desktop-to-xero', 'qb', 'xero'],
  ['QuickBooks Desktop', 'QuickBooks Online', '/quickbooks-desktop-to-quickbooks-online', 'qb', 'qb'],
  ['Xero', 'QuickBooks Online', '/xero-to-quickbooks-online', 'xero', 'qb'],
  ['QuickBooks Online', 'Xero', '/quickbooks-online-to-xero', 'qb', 'xero'],
];

export const trust = ['95% Accuracy Guarantee', 'AI-Validated + CPA-Reviewed', 'Data Stays in Your Jurisdiction', '1–3 Business Days Delivery'];

export const proof = {
  eyebrow: 'TRUSTED WORLDWIDE',
  title: 'Proven Migration Between QuickBooks and Xero',
  // Desktop autoplay pacing, as "ms progress" points (see home-motion.js): the phone rises (0-.25), the stats
  // land while the ring fills (to .38), and the ring reaches 100% with all four stats in place (.445), where it
  // rests. Scrolling on then zooms into the screen for the testimonial.
  timeline: '0 0, 1050 .25, 2100 .38, 3000 .445',
  lead: 'Accounting firms use WOW BookSwitch to move client files between QuickBooks and Xero, with a fully automated process that is AI-validated and checked by a CPA.',
  // [figure, label, line, 3D icon], positioned top left, top right, bottom right, bottom left. Per the 17 Dec 2026
  // notes: 1,000+ files, 95% accuracy, CPA-validated, and the most weight on the automated, AI-validated process;
  // no 24/7 support or zero-data-loss claims.
  stats: [
    ['1,000+', 'Files migrated', 'Moved between QuickBooks and Xero', '/icons3d/secure-upload.webp'],
    ['AI', 'Fully automated', 'AI validates every balance against your source file', '/icons3d/custom-reports.webp'],
    ['CPA', 'CPA-validated', 'A certified accountant reviews every file', '/story-icons/verified.webp'],
    ['95%+', 'Accuracy guarantee', 'Converted with 95%+ accuracy or a full refund', '/icons3d/reconciled-status.webp'],
  ],
};

export const testimonial = {
  quote: 'WOW BookSwitch made our migration effortless. Their team’s speed, patience, and technical precision made the entire transition to Xero completely seamless for our firm and clients.',
  name: 'Joni',
  role: 'Verified Client',
  photo: '/customers/joni.webp',
  ctaTitle: 'Want to experience this exact feeling?',
  ctaText: 'Replace migration headaches with sheer relief. You deserve a transition this smooth.',
  ctaLabel: 'Experience it yourself',
  ctaHref: '/get-quote',
  // Joni's 45-second portrait video (the one on the service pages), beside the quote.
  video: '/testimonial-short.mp4',
  poster: '/testimonial-short-poster.webp',
  videoLabel: 'Watch Joni’s 45-second story',
};

export const process = {
  title: 'How We Migrate Between QuickBooks and Xero',
  lead: 'Every migration follows the same four steps, whether you are moving from QuickBooks to Xero or from Xero to QuickBooks Online. Each step makes sure your data arrives accurate and audit-ready.',
  // Step order and names from the 17 Dec 2026 notes: secure data extraction, AI validation and mapping, migrate
  // data, then CPA review and delivery.
  steps: [
    { tab: 'Secure Data Extraction', title: 'Secure Data Extraction', icon: 'secure-upload',
      text: 'We start by securely connecting to your current software with read-only access and extracting every line of your historical data, ready for the move.',
      points: ['Secure, read-only data extraction', 'Complete historical records', 'Class tracking & formatting preserved'] },
    { tab: 'AI Validation & Mapping', title: 'AI Validation + Mapping', icon: 'custom-reports',
      text: 'Most tools just run scripts and hope for the best. Our proprietary AI maps your chart of accounts and validates your trial balance, balance sheet and P&L against the source data, so discrepancies are caught before anything moves.',
      points: ['Trial balance matched to the penny', 'Chart of accounts mapped', 'Multi-currency transactions validated'] },
    { tab: 'Migrate Data', title: 'Fully Automated Migration', icon: 'switch',
      text: 'With the mapping validated, our fully automated process moves your lists, transactions and history into the new platform. No one re-keys your data by hand.',
      points: ['Fully automated, no manual data entry', 'Lists, transactions and history moved together', 'Formatting and class tracking kept'] },
    { tab: 'CPA Review & Delivery', title: 'CPA Review & Delivery', icon: 'reconciled-status',
      text: 'Our in-house CPAs review your reconciled accounts, investigate any anomalies and post correcting entries. Then we hand over your balanced file, so you and your clients can log in and pick up where you left off.',
      points: ['Manual anomaly investigation', 'Expert correcting journal entries', 'Balanced, audit-ready file delivered'] },
  ],
};

export const challenge = {
  title: 'Send us your most complex file.',
  text: 'We are so confident in our process that we invite you to send us your messiest, most complex file. We will convert it with 95%+ accuracy or give you a full refund.',
  label: 'Take the challenge',
  href: '/get-quote',
  // Decorative file cards around the headline: [logo or 3D icon, file name, what makes it hard].
  files: [
    ['qb', 'Company_2009.QBW', '15 yrs · 3 entities'],
    ['xero', 'Xero_org_export', 'Multi-currency · 6 banks'],
    ['payroll-history', 'Payroll history', '1,240 pay runs'],
  ],
  icons: ['attachments', 'bank-feeds', 'reconciled-status'],
};

export const compare = {
  title: 'Migrating Between QuickBooks and Xero: How WOW BookSwitch Compares',
  lead: 'To migrate from QuickBooks to Xero, or from Xero to QuickBooks Online, accounting firms choose WOW BookSwitch over DIY scripts and manual entry. Here’s why.',
  features: ['Turnaround Time', 'Accuracy Guarantee', 'Data Security', 'Human CPA Review', 'AI Validation'],
  columns: [
    ['DIY / Scripts', ['Weeks (Your time)', 'None', 'Local / Varies', 'No', 'No']],
    ['Manual Offshore', ['1-2 Weeks', 'Varies', 'Uncertain', 'No', 'No']],
    ['WOW BookSwitch', ['1-3 Business Days', '95%+ Guaranteed', 'Bank-level', 'Yes, Standard', 'Yes, Proprietary']],
  ],
  // 3D icons for the DIY and offshore cards (shown on phones).
  icons: ['memorised-transactions', 'payroll-history'],
};

export const builtBy = {
  title: ['Built by accountants — for accountants', '& bookkeepers who’ve felt the pain of migration.'],
  text: 'We lived with the headaches. So we built a migration tool that actually works.',
};

export const pricing = {
  eyebrow: 'TRANSPARENT PRICING',
  title: ['One flat rate.', 'All four paths.'],
  lead: 'One flat rate covers all four migration paths: QuickBooks Desktop to Xero, QuickBooks Online to Xero, Xero to QuickBooks Online, and QuickBooks Desktop to QuickBooks Online. Simple, predictable pricing.',
  plan: 'Standard Migration',
  scope: 'Up to 3 years history + current year',
  price: '$399',
  unit: 'per file (USD)',
  features: ['Class tracking & formatting preserved', 'Multi-currency transaction support', 'AI-validated to the penny', 'Reviewed by a certified accountant', '6 months free WOW Backup included'],
  label: 'Get started',
  href: portalUrl,
  // The four paths the flat rate covers, shown as logo chips under the lead: [from, to, label, link].
  routes: [
    ['qb', 'xero', 'QuickBooks Desktop to Xero', '/quickbooks-desktop-to-xero'],
    ['qb', 'qb', 'QuickBooks Desktop to QuickBooks Online', '/quickbooks-desktop-to-quickbooks-online'],
    ['qb', 'xero', 'QuickBooks Online to Xero', '/quickbooks-online-to-xero'],
    ['xero', 'qb', 'Xero to QuickBooks Online', '/xero-to-quickbooks-online'],
  ],
};

export const deadline = {
  eyebrow: 'CRITICAL DEADLINE',
  title: 'QuickBooks Desktop End of Life: Time for a Clean QuickBooks Migration',
  text: 'Intuit has ended support for legacy QuickBooks Desktop versions (2022 in May 2025 and 2023 on May 31, 2026) and stopped new Pro and Premier US sales. Operating on unsupported software exposes your firm to security risks and failed bank feeds. The cleanest next step is to migrate from QuickBooks Desktop to Xero or to QuickBooks Online, and WOW BookSwitch moves your historical data with it.',
  label: 'Migrate now',
  href: '/quickbooks-desktop-to-quickbooks-online',
  timeline: [
    ['Sep 2024', 'Stop sell for new US QuickBooks Desktop Pro/Premier'],
    ['May 2025', 'QuickBooks Desktop 2022 Support Ended'],
    ['May 2026', 'QuickBooks Desktop 2023 Support Ended'],
  ],
};

export const faq = {
  eyebrow: 'FAQ',
  title: 'Frequently Asked Questions',
  lead: 'Everything you need to know about migrating your accounting software.',
  label: 'Book a demo',
  href: 'https://meetings.hubspot.com/mark1838',
  items: [
    ['How does the migration process work?', 'You upload your source file to our secure portal. Our accounting software migration system extracts the data, maps your chart of accounts with AI validation, and a certified accountant reviews the QuickBooks conversion before completing the transfer to your new platform within 1-3 business days.'],
    ['What data is transferred during the migration?', 'Every QuickBooks migration includes your chart of accounts, customers, vendors, multi-currency transactions, classes, and current fiscal year plus three prior years of historical financial data (up to 10 years available upon request). For a Xero migration, we also map your tax codes and provide post-conversion bank tie-outs (note: live bank feeds must be reconnected in your new platform post-migration). Certain items like payroll history and custom invoice templates do not transfer.'],
    ['How long does a standard migration take?', 'Most migrations are completed within 1 to 3 business days, depending on the complexity and size of your source file.'],
    ['Is my financial data secure?', 'Absolutely. We use bank-level encryption (AES-256) and ensure all data residency requirements (CRA, IRS, ATO, HMRC) are met. We also offer 6 months of free automated backups via WOW Backup to protect your data post-migration.'],
    ['Do you offer a guarantee?', 'Yes. We guarantee 95%+ accuracy and validate your trial balance down to the penny. If we cannot convert your file accurately, you will receive a full refund.'],
    ['What types of QuickBooks migration does WOW BookSwitch support?', 'We handle every QuickBooks migration path: QuickBooks Desktop to Xero, QuickBooks Desktop to QuickBooks Online, and QuickBooks Online migration to Xero. Each QuickBooks conversion includes AI validation, CPA review, and full historical data transfer. All paths are a flat $399 with 1-3 business day delivery.'],
    ['How is WOW BookSwitch different from free Xero migration tools?', 'Free Xero migration tools like Xero Conversion Toolbox handle basic chart of accounts imports, but they skip multi-currency transactions, class tracking, and historical data beyond opening balances. Our accounting software migration service includes AI-validated trial balance matching, full CPA review, and complete multi-year historical data validated to the penny.'],
  ],
};

export const backup = {
  title: 'Secure Your Data with WOW Backup & Restore',
  text: 'Automated daily backups and one-click restore to a brand-new Xero or QuickBooks Online organisation — attachments included, encrypted, and validated to the cent. From our sister service, WOW Backup & Restore.',
  label: 'Explore WOW Backup & Restore',
  href: 'https://wowbackupandrestore.com/',
};

export const footer = {
  blurb: 'The trusted migration partner for conversion between QuickBooks and Xero. AI-validated conversion from QuickBooks Desktop to Xero, QuickBooks Online migration to Xero, QuickBooks Desktop to QuickBooks Online, and Xero to QuickBooks Online. CPA-reviewed, Fully Automated. Delivered in 1-3 business days.',
  phone: ['+1 (866) 252-2604', 'tel:+18662522604'],
  email: 'support@wowzer.tech',
  address: ['45 – 15898 27 Avenue,', 'Surrey, BC  V3Z 0T2', 'Canada'],
  social: [['LinkedIn', 'https://www.linkedin.com/company/wowzer-technologies/'], ['Instagram', 'https://www.instagram.com/wowzertechnologies/'], ['Facebook', 'https://www.facebook.com/BestCloudAccounting/']],
  groups: [
    ['SERVICES', [['QuickBooks Desktop to Xero', '/quickbooks-desktop-to-xero'], ['QuickBooks Desktop to QuickBooks Online', '/quickbooks-desktop-to-quickbooks-online'], ['Xero to QuickBooks Online', '/xero-to-quickbooks-online'], ['QuickBooks Online to Xero', '/quickbooks-online-to-xero']]],
    ['PLATFORM', [['Solutions', '/solutions'], ['How it works', '#process']]],
    ['RESOURCES', [['Blog', '/resources/blog'], ['News', '/resources/news']]],
    ['COMPANY', [['About', '/about'], ['Contact Us', '/contact'], ['Privacy Policy', '/privacy'], ['Terms of Service', '/terms']]],
  ],
  legal: '© 2026 WOWzer Technologies Inc. All rights reserved. WOW BookSwitch is operated by WOWzer Technologies Inc. WOW BookSwitch is not affiliated with Intuit Inc. Intuit and QuickBooks are registered trademarks of Intuit Inc., used with permission. Xero is a trademark of Xero Limited.',
  bottom: [['Privacy Policy', '/privacy'], ['Terms of Service', '/terms'], ['Sitemap', '/sitemap']],
};
