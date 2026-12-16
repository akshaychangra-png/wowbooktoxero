import SitePage, { Hero, Section, Tiles, Panel, Closing, Check } from '@/components/site/shell';
import { pageMetadata } from '@/lib/seo';
import { quoteUrl } from '@/lib/site';

// Copy is word for word from wowbookswitch.com/solutions (Dec 2026).
export const metadata = pageMetadata({
  path: '/solutions',
  title: 'Accounting Migration Solutions Compared | WOW BookSwitch',
  description: 'Compare accounting migration solutions: WOW BookSwitch vs SaaS converters, extraction tools and manual entry. See why CPA review wins. Get a quote today.',
});

const features = ['AI-validated data mapping', 'CPA manual review included', '3 business day turnaround', 'Flat-rate pricing with no hidden fees', 'Full historical transaction data', 'Perfectly balanced chart of accounts', 'No manual data entry'];
const columns = [
  ['WOW BookSwitch', ['Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes']],
  ['Automated SaaS Converters', ['No', 'No', 'Varies', 'Tiered pricing', 'Sometimes limited', 'Error-prone', 'Yes']],
  ['Data Extraction Tools', ['No', 'No', 'Varies', 'Hidden limits', 'Missing journals', 'Messy', 'Partial']],
  ['Manual Data Entry', ['No', '(If you hire one)', 'Weeks', 'Hourly billing', 'Yes', 'Depends on entry', 'No']],
];
const problems = [
  ['Automated SaaS Converters', 'Fully automated tools are fast, but they blindly push data. If your source file has structural issues, they simply copy those issues into the new system. You\'ll spend weeks finding and fixing the imbalances.', 'concern', 'No Human Review'],
  ['Data Extraction Tools', 'Some tools only extract data into raw spreadsheets or basic formats. They often lose journal history, attachments, and complex Chart of Account mappings, leaving you with incomplete records.', 'attachments', 'Messy Data'],
  ['Manual Data Entry', 'Paying staff or contractors to manually type balances and historical data is incredibly slow, highly expensive, and almost guarantees human error in transposition.', 'payroll-history', 'Too Slow & Expensive'],
];
const different = [
  ['AI + Human Expert Review', 'We combine AI processing speed with CPA review to ensure perfection. Your data is first validated algorithmically, then checked manually by an expert before handover.', 'recommendation'],
  ['Turnkey Delivery', 'We don\'t hand you a CSV file and wish you luck. You receive a fully functional, ready-to-use Xero or QuickBooks file with everything perfectly balanced.', 'reconciled-status'],
  ['Bank-Level Data Security', 'Your sensitive financial data is protected with bank-level encryption throughout the entire migration process. We only retain access while actively working on your file.', 'encryption-lock'],
  ['Flat-Rate Transparent Pricing', 'No hidden fees, no hourly billing, and no surprises. You get a firm quote upfront based on your file\'s complexity, and that is exactly what you pay.', 'custom-reports'],
];
const serve = [
  ['For Accountants', 'No more delays on your client advisory services. We handle the dirty work of chart of accounts mapping and historical journals, delivering a CPA-reviewed, perfectly balanced file ready for your expert guidance.', 'verified'],
  ['For Bookkeepers', 'Protect your margins from endless manual data entry. We migrate everything — including attachments — intact. Your team can jump right back into reconciliation without skipping a beat.', 'bank-feeds'],
  ['For Small Businesses', 'Switching accounting systems shouldn\'t disrupt your business. We provide a stress-free transition, ensuring your financial history remains intact and accurate, all for a flat, transparent fee.', 'switch'],
];

export default function SolutionsPage() {
  return <SitePage crumbs={[['Home', '/'], ['Solutions', '/solutions']]}>
    <Hero eyebrow="Solutions" lines={['The only migration solution', 'that guarantees a perfectly balanced file.']} lead="Most 'migration' tools dump your data and leave you to fix the mess. WOW BookSwitch rebuilds your Xero or QuickBooks file with AI validation and CPA review." trust={['CPA reviewed', '3 business day turnaround', 'AI-validated accuracy', 'Flat-rate pricing']} floats={['concern', 'verified', 'reconciled-status', 'switch']} />
    <section className="sp-section is-white" id="comparison-table" data-track="pass" data-rest="1">
      <div className="hp-wrap is-wide">
        <div className="hp-section-head"><span className="hp-eyebrow">Side-by-side comparison</span><h2 className="hp-blur">How WOW compares to every alternative.</h2><p>An honest look at what each solution actually does — and doesn’t do.</p></div>
        <div className="sp-fanwrap"><div className="sp-fan4">{columns.map(([name, values], k) => <article key={name} style={{ '--k': k }}>
          <h3>{k === 0 ? <img src="/logo.svg" alt="WOW BookSwitch" width="120" height="39" loading="lazy" /> : name}</h3>
          <dl>{features.map((feature, n) => <div key={feature}><dt>{feature}</dt><dd>{k === 0 && <Check />}{values[n]}</dd></div>)}</dl>
        </article>)}</div></div>
      </div>
    </section>
    <Panel title="Send us your most complex file." text="We are so confident in our process that we invite you to send us your messiest, most complex file. We will convert it with 95%+ accuracy or give you a full refund." label="Take the challenge" href={quoteUrl} icons={['custom-reports', 'concern', 'attachments']} />
    <Section eyebrow="The problem with alternatives" title="Why other approaches create more work.">
      <Tiles items={problems.map(([title, text, icon, tag]) => [title, text, icon, <p key="r" className="sp-tag" style={{ marginTop: 'auto', background: '#fdecec', color: '#b42318' }}>{tag} · Risky for complex files</p>])} />
    </Section>
    <Section eyebrow="The WOW difference" title="What makes WOW different." tone="dark">
      <Tiles items={different} cols={4} glass />
    </Section>
    <Section eyebrow="Who we serve" title="Built for everyone who depends on accurate books." tone="white">
      <Tiles items={serve} />
      <p className="sp-note">Ready to pick a route? See all <a href="/services">migration services</a>, read our <a href="/resources/blog">migration guides</a>, or <a href="/contact">talk to the team</a>.</p>
    </Section>
    <Closing title="Let's get your books balanced." text="Upload your file securely today and get a firm quote." />
  </SitePage>;
}
