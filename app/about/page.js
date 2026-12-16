import SitePage, { Hero, Section, Tiles, Panel, Closing, Check, Arrow } from '@/components/site/shell';
import { pageMetadata } from '@/lib/seo';
import { quoteUrl } from '@/lib/site';

// Copy is word for word from wowbookswitch.com/about (Dec 2026); team photos are the live site's.
export const metadata = pageMetadata({
  path: '/about',
  title: 'About WOW BookSwitch | Accountant-Built Migration Team',
  description: 'Meet WOWzer Technologies, the accountants behind WOW BookSwitch: AI-validated, CPA-reviewed QuickBooks and Xero migrations. Book a demo with the team today.',
});

const values = [
  ['Backup', 'Automated daily backups of Xero organisations and QuickBooks files, with point-in-time recovery. Operated under WOW Backup and Restore.', 'secure-upload'],
  ['Restore', 'One-click recovery from any backup point. Restore at the organisation level or transaction level, with a full record of what changed and when.', 'reconciled-status'],
  ['Migrate', 'Professional QuickBooks Desktop to Xero conversions with AI validation, accountant review, and a 95% accuracy guarantee. Operated under WOW BookSwitch.', 'switch'],
];
const why = [
  ['Built by Accountants', 'Our team has lived the pain of manual migrations, data errors, and unreliable tools. We understand accounting workflows, compliance requirements, and the critical importance of accuracy because we\'ve been in your shoes.', 'custom-reports'],
  ['Accuracy You Can Verify', 'Every conversion is backed by a 95% accuracy guarantee. AI validation compares the source QuickBooks Desktop file to the converted Xero organisation across three standard reports. If it misses the mark, the full $399 is refunded.', 'verified'],
  ['Data Stays Securely Hosted', 'Client files are processed and stored in secure AWS regions with full encryption. We prioritize data security and ensure it is heavily protected.', 'encryption-lock'],
  ['Real Accounting Expertise', 'When you need support, you talk to people who understand accounting, not just tech support. We speak your language and understand the stakes of getting your data right the first time.', 'recommendation'],
];
const slug = name => name.toLowerCase().replace(/ /g, '-');
const founders = [['Mark Kennedy', 'CEO/CSO'], ['Vincenzo Schembri', 'CFO/CPO'], ['Amit Gupta', 'CTO/CIO'], ['Jeff Felsinger', 'COO/CDO']];
const developers = [['Deepak Vinayak', 'Engineering Manager'], ['Akshay Srivastava', 'Lead Developer'], ['Akshat Gurani', 'AI Engineer'], ['Prakash Chandra', 'DevOps Engineer']];
const Team = ({ people }) => <ul className="sp-team sp-fly" role="list" data-reveal>{people.map(([name, role], k) => <li key={name} className="sp-person" style={{ '--k': k }}>
  <img src={`/team/team-${slug(name)}.webp`} alt={`${name}, ${role} at WOWzer Technologies`} width="280" height="280" loading="lazy" decoding="async" />
  <div><h4>{name}</h4><p>{role}</p></div>
</li>)}</ul>;

export default function AboutPage() {
  return <SitePage crumbs={[['Home', '/'], ['About', '/about']]}>
    <Hero eyebrow="About WOWzer Technologies" lines={['Built by Accountants.', 'Powered by Technology.']} lead="At WOWzer Technologies, we understand the complexities of accounting because we've lived them. Our mission is to provide accountants and bookkeepers with tools that prioritize accuracy, security, and reliability, because your data deserves nothing less." floats={['custom-reports', 'security-shield', 'verified', 'secure-upload']} />
    <Section eyebrow="Our Core Values" title="Our Mission & DNA" intro="Three core strengths define everything we do. They're not just features, they're the foundation of our commitment to accountants & bookkeepers.">
      <Tiles items={values} />
    </Section>
    <Section eyebrow="What We Offer" title="Our Products" intro="Powerful solutions designed specifically for accountants & bookkeepers who demand accuracy, security, and reliability." tone="white">
      <div className="sp-pair sp-fly" data-reveal>
        <article className="sp-tile" style={{ '--k': 0 }}><span className="sp-tag">Migration Solution</span><h3>WOW BookSwitch</h3><p>A highly accurate, AI-validated and CPA-reviewed accounting data migration service. Move from QuickBooks Desktop to Xero with confidence, backed by our 95% accuracy guarantee.</p>
          <ul>{['Fully automated migration process', 'Multi-currency support', '10+ years of historical data migration', 'Secure & reliable'].map(item => <li key={item}><Check />{item}</li>)}</ul>
          <div className="sp-actions"><a className="hp-btn hp-btn-light" href={quoteUrl}>Get quote<Arrow /></a><a className="hp-btn sp-btn-glass" href="/services">See migration services</a></div></article>
        <article className="sp-tile" style={{ '--k': 1 }}><span className="sp-tag">Backup Solution</span><h3>WOW Backup &amp; Restore</h3><p>Enterprise-grade backup and restore for your accounting data. Protect your QuickBooks and Xero organisations with automated daily backups and instant restoration capabilities.</p>
          <ul>{['Automated daily backups', 'One-click restore functionality', 'Secure cloud storage (AWS)', 'Point-in-time recovery'].map(item => <li key={item}><Check />{item}</li>)}</ul>
          <div className="sp-actions"><a className="hp-btn hp-btn-dark" href="https://wowbackupandrestore.com" target="_blank" rel="noopener noreferrer">Explore WOW Backup &amp; Restore<Arrow /></a></div></article>
      </div>
    </Section>
    <Section eyebrow="Why WOWzer Technologies" title="Why Choose WOWzer Technologies?" intro="We're not just another tech company. We're accountants who built the solutions we wished existed." tone="dark">
      <Tiles items={why} cols={4} glass />
    </Section>
    <Section eyebrow="Our Team" title="Meet the Team" intro="The passionate people behind WOWzer Technologies, dedicated to revolutionizing accounting data management.">
      <h3 className="sp-team-title">Our Founders</h3>
      <Team people={founders} />
      <h3 className="sp-team-title">Development Team</h3>
      <Team people={developers} />
    </Section>
    <Panel title="Ready to simplify your accounting migration?" text="Join hundreds of accounting firms who trust WOW BookSwitch for guaranteed accuracy." label="Get quote" href={quoteUrl} icons={['security-shield', 'reconciled-status', 'switch']} />
    <Closing title="Talk to the people who built it." text="Book a 20-minute walkthrough with the team, or send us a message." secondary={['Contact us', '/contact']} primary={['Book a demo', 'https://meetings.hubspot.com/mark1838']} />
  </SitePage>;
}
