import SitePage, { Hero, Section, Tiles, Panel, Closing } from '@/components/site/shell';
import { pageMetadata, SITE } from '@/lib/seo';
import { quoteUrl } from '@/lib/site';

// Copy is word for word from wowbookswitch.com/services (Dec 2026).
export const metadata = pageMetadata({
  path: '/services',
  title: 'QuickBooks and Xero Migration Services | WOW BookSwitch',
  description: 'QuickBooks and Xero migration services: AI-validated, CPA-reviewed conversions in 1-3 business days for a flat $399 per file. Choose your conversion path today.',
});

const paths = [
  ['qb', 'xero', 'QuickBooks Desktop', 'Xero', 'QuickBooks Desktop to Xero', 'The complete, AI-validated migration from legacy desktop software to the Xero cloud ecosystem.', '/quickbooks-desktop-to-xero'],
  ['qb', 'qb', 'QuickBooks Desktop', 'QuickBooks Online', 'QuickBooks Desktop to QuickBooks Online', 'Modernise your practice by shifting from QuickBooks Desktop to QuickBooks Online without losing your historical data or structure.', '/quickbooks-desktop-to-quickbooks-online'],
  ['qb', 'xero', 'QuickBooks Online', 'Xero', 'QuickBooks Online to Xero', 'Seamlessly move your live cloud data from QuickBooks Online to Xero with our 95% accuracy guarantee.', '/quickbooks-online-to-xero'],
  ['xero', 'qb', 'Xero', 'QuickBooks Online', 'Xero to QuickBooks Online', 'Transitioning back to Intuit? We extract and rebuild your Xero file perfectly inside QuickBooks Online.', '/xero-to-quickbooks-online'],
];
const standard = [
  ['95% Accuracy Guarantee', 'Your trial balance, balance sheet, and P&L must match the source file within 95%, or your conversion is fully refunded.', 'verified'],
  ['Human CPA Review', 'Our proprietary AI maps the data, but a certified accountant reviews the output and posts correcting journal entries before handover.', 'recommendation'],
  ['1-3 Day Turnaround', 'We operate multiple conversions in parallel. Your file doesn\'t sit in a queue—it begins processing the moment it is uploaded.', 'secure-upload'],
  ['Flat-Rate Pricing', 'At $399 per file, our pricing is fully transparent. No hidden fees, no hourly surprises, just straightforward value.', 'custom-reports'],
];
const Logo = ({ brand }) => brand === 'qb'
  ? <span className="hp-qb"><img src="/quickbooks-brand.svg" alt="" width="777" height="205" /></span>
  : <img className="hp-xero" src="/xero-brand.svg" alt="" width="62" height="62" />;
const Arrow = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;

export default function ServicesPage() {
  return <SitePage crumbs={[['Home', '/'], ['Services', '/services']]} schema={[{
    '@type': 'ItemList', name: 'Our Conversion Paths',
    itemListElement: paths.map(([, , , , title, , href], index) => ({ '@type': 'ListItem', position: index + 1, name: title, url: SITE + href })),
  }]}>
    <Hero eyebrow="Migration Services" lines={['Expert Accounting', 'Data Migrations.']} lead="AI-validated, CPA-reviewed conversions. We move your historical data flawlessly between industry-leading platforms so your firm never skips a beat." trust={['95% accuracy guarantee', 'CPA-reviewed', '1-3 business days', 'Flat $399 per file', '6 months free WOW Backup']} />
    <Section title="Our Conversion Paths" intro="Select your source and destination software to learn more about exactly what transfers, how it works, and turnaround times.">
      <div className="sp-tiles sp-fly cols-2" data-reveal>{paths.map(([a, b, from, to, title, text, href], k) => <a key={href} className="sp-tile" href={href} style={{ '--k': k }}>
        <span className="sp-route"><Logo brand={a} /><Arrow /><Logo brand={b} /><span>{from} → {to}</span></span>
        <h3>{title}</h3><p>{text}</p><span className="sp-go">View service details</span>
      </a>)}</div>
    </Section>
    <Section eyebrow="The WOW Standard" title="Why firms trust our migrations." tone="dark">
      <Tiles items={standard} cols={4} glass />
    </Section>
    <Panel title="Let's get your books balanced." text="Upload your file securely today and get a firm quote within hours." label="Get quote" href={quoteUrl} />
    <Closing title="Not sure which path fits?" text="See how WOW compares with converters, extraction tools and manual entry, or talk it through with the team." primary={['Compare alternatives', '/solutions']} secondary={['Contact us', '/contact']} />
  </SitePage>;
}
