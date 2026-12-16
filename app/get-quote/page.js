import SitePage, { Hero, Section, Tiles, Arrow } from '@/components/site/shell';
import ContactSections, { faqs } from '@/components/site/contact-sections';
import QuoteCalculator from '@/components/site/quote-calculator';
import { pageMetadata } from '@/lib/seo';
import { pricing, callUrl } from '@/lib/site';

// Copy and heading order follow wowbookswitch.com/get-quote (Dec 2026): the calculator (H2) first, then the
// "Talk to the team." H1 and the contact sections, as on the live page. The calculator is the one on the service pages.
export const metadata = pageMetadata({
  path: '/get-quote',
  title: 'Get a Quote | WOW BookSwitch',
  description: 'Request a free quote for your accounting data migration. QuickBooks and Xero conversions with AI validation and CPA review.',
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
  }, { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }]}>
    <Hero as="h2" eyebrow="Migration Calculator" lines={['Estimate your migration', 'cost in seconds']} lead="Transparent, flat-rate pricing. No hidden fees. Every migration includes AI validation, CPA review, and 6 months free WOW Backup." actions={false} compact trust={['95% accuracy guarantee', '1-3 business days', 'CPA-reviewed', 'Flat $399 per file']} floats={['custom-reports', 'verified', 'secure-upload', 'switch']}>
      <div className="sp-actions hp-rise" data-reveal><a className="hp-btn hp-btn-primary" href="#estimate">Estimate my cost<Arrow /></a><a className="hp-btn sp-btn-glass" href={callUrl} target="_blank" rel="noopener noreferrer">Book a demo</a></div>
    </Hero>
    <section className="sp-section is-white" aria-labelledby="path-title">
      <div className="hp-wrap">
        <div className="hp-section-head"><span className="hp-eyebrow">Migration Path</span><p id="path-title" className="hp-blur" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>Pick your route, then build your estimate.</p></div>
        <QuoteCalculator pricing={pricing} />
      </div>
    </section>
    <Section eyebrow="What's included" title="Everything in one flat price." intro="First 3 years included. Additional years: $100/year/file. Over 500 files? Contact us." tone="dark">
      <Tiles items={included} glass />
    </Section>
    <Section as="h1" eyebrow="We reply within a few hours" title="Talk to the team." intro="Whether you want a live demo, have a question about pricing, or just want to understand if WOW is right for you — we're here." tone="white" />
    <ContactSections />
  </SitePage>;
}
