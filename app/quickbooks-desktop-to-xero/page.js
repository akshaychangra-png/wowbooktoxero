import MigrationGuide from './migration-guide';
import PlanEntry from './plan-entry';
import Estimate from './estimate';
import { MigrationWalkthrough } from './migration-hero';
import HeroStage, { Icon } from './hero-stage';
import SiteHeader from './site-header';
import BookSwitchChat from './book-switch-chat';
import ScrollReveal from './scroll-reveal';
import SmoothScroll from './smooth-scroll';
import Footer from './footer';
import { route, exclusions, security, faqs, quoteUrl, callUrl, phone } from './content';

const securityIconPaths = {
  'secure-upload': 'M7 18H6a4 4 0 0 1-.5-8A6.5 6.5 0 0 1 18 9a4.5 4.5 0 0 1 0 9h-1 M12 21v-9m-4 4 4-4 4 4',
  'encryption-lock': 'M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5z M12 14v3',
  'credentials-deleted': 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
};
import StructuredData from './structured-data';
import ProcessStory from './process-story';
import Testimonials from './testimonials';
import Guarantee from './guarantee';
import Compare from './compare';
import { RevealText } from './reveal';

export const metadata = {
  title: 'QuickBooks Desktop to Xero Migration | WOW BookSwitch',
  description: 'AI-validated, CPA-reviewed QuickBooks Desktop to Xero conversion from $399 per file, with a 95% accuracy guarantee and 1–3 business day turnaround.',
  alternates: { canonical: route.url },
  openGraph: {
    type: 'website', url: route.url, siteName: 'WOW BookSwitch',
    title: 'QuickBooks Desktop to Xero Migration | WOW BookSwitch',
    description: 'See what transfers, plan your cutover, and estimate your QuickBooks Desktop to Xero migration.',
  },
  twitter: { card: 'summary', title: 'QuickBooks Desktop to Xero Migration | WOW BookSwitch' },
  robots: route.indexable ? { index: true, follow: true } : { index: false, follow: false },
};

const steps = [
  { title: 'Prepare your file', lead: 'A clean file migrates cleanly.', body: 'Reconcile bank and card accounts, clear duplicates, save your core reports, and lock the period.', ui: 'prepare' },
  { title: 'Upload and map', lead: 'Secure upload, mapped by AI.', body: 'Upload your .QBW backup, or share a cloud link for files over 2 GB. Accounts, classes, and tax codes are mapped to Xero.', ui: 'upload' },
  { title: 'Validate the figures', lead: 'Checked by AI and a CPA.', body: 'AI compares your trial balance, balance sheet, and P&L. An accountant reviews anomalies and applies correcting entries.', ui: 'validate' },
  { title: 'Go live in Xero', lead: 'Pick up where you left off.', body: 'Log in to your balanced Xero organisation, then reconnect bank feeds and set up payroll and recurring transactions.', ui: 'golive' },
];

export default function Page() {
  return <>
    <SiteHeader />
    <main>
      <HeroStage>
        <div className="hx-route"><span className="hx-route-qb" aria-hidden="true"><img src="/quickbooks-brand.svg" alt="" /></span><b>QuickBooks Desktop</b><svg className="hx-route-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-5-5 5 5-5 5" /></svg><img className="hx-route-xero" src="/xero-brand.svg" alt="" /><b>Xero</b></div>
        <h1 className="hx-title"><span className="hx-line">QuickBooks to <em>Xero</em></span> <span className="hx-line">Migration</span></h1>
        <p className="hx-lead">QuickBooks Desktop to Xero, done for you. AI-validated and CPA-reviewed, with your accounts and transaction history carried across.</p>
        <PlanEntry callUrl={callUrl} />
        <dl className="hx-stats">
          <div><span className="hx-stat-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3.5 12.6 11.4 4.7a2 2 0 0 1 1.4-.6h5.1a2 2 0 0 1 2 2v5.1a2 2 0 0 1-.6 1.4l-7.9 7.9a2 2 0 0 1-2.8 0l-5.1-5.1a2 2 0 0 1 0-2.8zM15.5 8.5h.01" /></svg></span><dt>From $399</dt><dd>USD per file</dd></div>
          <div><span className="hx-stat-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z" /></svg></span><dt>1–3 days</dt><dd>Typical turnaround*</dd></div>
          <div><span className="hx-stat-icon hx-stat-green" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2.5 19.5 6v6c0 4.6-3.2 8-7.5 9.5C7.7 20 4.5 16.6 4.5 12V6zM8.5 12l2.5 2.5 4.5-5" /></svg></span><dt>95% accuracy</dt><dd>Money-back guarantee*</dd></div>
        </dl>
        <small className="hx-note">*Business days from upload for most files. Accuracy is measured against your trial balance, balance sheet, and P&amp;L.</small>
      </HeroStage>
      <MigrationWalkthrough />
      <Estimate />
      <Compare />
      <ProcessStory steps={steps} />
      <section className="wrap section scope-limits" id="scope">
        <div className="scope-head"><span className="eyebrow">Scope limits</span><RevealText text="What doesn’t transfer" /><p>No migration service can move everything. These six items need a follow-up step in Xero, so you can plan for them before cutover.</p></div>
        <ol className="exclusion-grid mobile-swipe" role="region" aria-label="Data that does not transfer" tabIndex={0}>{exclusions.map(([title, text, icon], index) => <li key={title} className={'ex-tone-' + (index % 6)}><span className="ex-icon ex-icon-3d"><img src={'/icons3d/' + icon + '.webp'} alt="" width="120" height="120" loading="lazy" decoding="async" /></span><span className="ex-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
        <div className="security-panel" id="security">
          <div className="sec-head"><span className="eyebrow">Secure upload</span><h3>Your file and credentials stay <em>protected</em></h3></div>
          <div className="sec-shield" aria-hidden="true"><span className="sec-pedestal"><i /></span><img src="/icons3d/security-shield.webp" alt="" width="300" height="300" loading="lazy" decoding="async" /></div>
          <ul>{security.map(([title, text, icon]) => <li key={title}><span className="sec-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={securityIconPaths[icon]} /></svg></span><strong>{title}</strong><span>{text}</span></li>)}</ul>
        </div>
      </section>
      <MigrationGuide />
      <Testimonials />
      <Guarantee />
      <section className="faq section" id="faq" aria-labelledby="faq-title">
        <div className="wrap faq-layout">
          <div className="faq-intro">
            <span className="eyebrow">FAQ</span>
            <RevealText id="faq-title" text="Common questions" />
            <p>What to expect when you move your QuickBooks Desktop books to Xero.</p>
            <div className="faq-contact">
              <span className="faq-contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.6-3.1a7.5 7.5 0 1 1 13.4-4.4Z"/><path d="M9 10h7m-7 3h4"/></svg>
              </span>
              <div>
                <h3>Still deciding?</h3>
                <a href={callUrl}>Book a strategy call <span aria-hidden="true">↗</span></a>
                <a href={phone.href}>{phone.label}</a>
              </div>
            </div>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer]) => <details key={question}>
              <summary><span>{question}</span><span className="faq-toggle" aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>)}
          </div>
        </div>
      </section>
      <section className="closing"><div className="wrap section"><RevealText className="closing-title" lines={['Ready to move', 'your books to Xero?']} /><div className="actions"><a className="btn light" href="#estimate">Get an estimate</a><a className="btn inverse" href={callUrl}>Book a call ↗</a></div><p className="closing-note">No upload needed to ask about scope or price.</p></div></section>
    </main>
    <Footer />
    <BookSwitchChat />
    <StructuredData />
    <ScrollReveal />
    <SmoothScroll />
  </>;
}
