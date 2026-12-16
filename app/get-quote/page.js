import SitePage, { Hero, Section, Tiles, Closing, Arrow } from '@/components/site/shell';
import QuoteCalculator from '@/components/site/quote-calculator';
import { pageMetadata } from '@/lib/seo';
import { pricing, callUrl } from '@/lib/site';

// Copy follows wowbookswitch.com/get-quote (Dec 2026); the calculator is the one on the service pages.
export const metadata = pageMetadata({
  path: '/get-quote',
  title: 'Get a Migration Quote | QuickBooks and Xero | WOW BookSwitch',
  description: 'Get a migration quote in seconds: $399 per file with AI validation, CPA review and 6 months free WOW Backup. Pick your path and request your formal quote.',
});

const included = [
  ['AI validation', 'Trial balance, P&L and balance sheet checked against your source file.', 'reconciled-status'],
  ['Human CPA review', 'A CPA reviews the output and posts correcting entries.', 'recommendation'],
  ['95% accuracy guarantee', 'Or a full refund.', 'verified'],
  ['1-3 business day turnaround', 'Conversions run in parallel, so your file starts right away.', 'secure-upload'],
  ['6 months free WOW Backup & Restore', '($200 Value)', 'security-shield'],
  ['Post-migration support', '30 days of help after handover.', 'bank-feeds'],
];

export default function QuotePage() {
  return <SitePage crumbs={[['Home', '/'], ['Get a quote', '/get-quote']]} schema={[{
    '@type': 'Service', name: 'Accounting data migration', provider: { '@type': 'Organization', name: 'WOWzer Technologies Inc.' },
    offers: { '@type': 'Offer', price: '399', priceCurrency: 'USD', description: 'Per company file, current fiscal year plus 3 prior years' },
  }]}>
    <Hero eyebrow="Migration Calculator" lines={['Estimate your migration', 'cost in seconds.']} lead="Transparent, flat-rate pricing. No hidden fees. Every migration includes AI validation, CPA review, and 6 months free WOW Backup." actions={false} compact trust={['95% accuracy guarantee', '1-3 business days', 'CPA-reviewed', 'Flat $399 per file']} floats={['custom-reports', 'verified', 'secure-upload', 'switch']}>
      <div className="sp-actions hp-rise" data-reveal><a className="hp-btn hp-btn-primary" href="#estimate">Estimate my cost<Arrow /></a><a className="hp-btn sp-btn-glass" href={callUrl} target="_blank" rel="noopener noreferrer">Book a demo</a></div>
    </Hero>
    <section className="sp-section is-white" aria-labelledby="path-title">
      <div className="hp-wrap">
        <div className="hp-section-head"><span className="hp-eyebrow">Migration Path</span><h2 id="path-title" className="hp-blur" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>Pick your route, then build your estimate.</h2></div>
        <QuoteCalculator pricing={pricing} />
      </div>
    </section>
    <Section eyebrow="What's included" title="Everything in one flat price." intro="First 3 years included. Additional years: $100/year/file. Over 500 files? Contact us." tone="dark">
      <Tiles items={included} glass />
    </Section>
    <Closing title="Questions before you order?" text="Compare routes on our migration services page, or talk it through with the team." primary={['See migration services', '/services']} secondary={['Contact us', '/contact']} />
  </SitePage>;
}
