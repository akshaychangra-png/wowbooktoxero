import { Fragment } from 'react';
import MigrationGuide from '@/components/service/migration-guide';
import CalendarIcon from '@/components/service/calendar-icon';
import Estimate from '@/components/service/estimate';
import { MigrationWalkthrough } from '@/components/service/migration-hero';
import HeroStage from '@/components/service/hero-stage';
import SiteHeader from '@/components/layout/site-header';
import BookSwitchChat from '@/components/service/book-switch-chat';
import ScrollReveal from '@/components/motion/scroll-reveal';
import SmoothScroll from '@/components/layout/smooth-scroll';
import Footer from '@/components/layout/footer';
import StructuredData from '@/components/service/structured-data';
import ProcessStory from '@/components/service/process-story';
import Testimonials from '@/components/service/testimonials';
import Guarantee from '@/components/service/guarantee';
import Compare from '@/components/service/compare';
import { RouteGuides, BackupBand } from '@/components/service/route-guides';
import { RevealText } from '@/components/motion/reveal';
import { BrandMark } from '@/components/layout/brand';
import { quoteUrl, callUrl, phone } from '@/lib/site';
import '@/styles/service.css';

// One template for every migration route. Each route passes its own content module
// (route, brand, copy, exclusions, security, faqs, pricing), so the layout and motion stay identical.
const securityIconPaths = {
  'secure-upload': 'M7 18H6a4 4 0 0 1-.5-8A6.5 6.5 0 0 1 18 9a4.5 4.5 0 0 1 0 9h-1 M12 21v-9m-4 4 4-4 4 4',
  'encryption-lock': 'M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5z M12 14v3',
  'credentials-deleted': 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
  'oauth-connect': 'M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2 M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2',
  'access-removed': 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2.5 21c.6-4 3.2-6 6.5-6s5.9 2 6.5 6M16 11h6',
};

// Title segments: [text, tone]. Tones: qb / xero colour a word, em-qb / em-xero underline the destination.
function Title({ lines, sub }) {
  return <h1 className="hx-title">{lines.map((line, index) => <Fragment key={index}>{index > 0 && ' '}<span className="hx-line">{line.map(([text, tone], n) =>
    !tone ? <Fragment key={n}>{text}</Fragment>
      : tone.startsWith('em-') ? <em key={n} className={'is-' + tone.slice(3)}>{text}</em>
      : <span key={n} className={tone === 'qb' ? 'hx-qb-word' : 'hx-xero-name'}>{text}</span>)}</span></Fragment>)}{sub && <> <span className="hx-sub">{sub}</span></>}</h1>;
}

export default function MigrationPage({ c }) {
  const { route, copy, exclusions, security, faqs } = c;
  const { brand } = route;
  return <>
    <SiteHeader />
    <main>
      <HeroStage route={route}>
        <nav className="hx-crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/services">Services</a></li><li><span aria-current="page">{route.source} to {route.target}</span></li></ol></nav>
        <div className="hx-route"><BrandMark brand={brand.source} qbClass="hx-route-qb" xeroClass="hx-route-xero" /><b>{route.source}</b><svg className="hx-route-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-5-5 5 5-5 5" /></svg><BrandMark brand={brand.target} qbClass="hx-route-qb" xeroClass="hx-route-xero" /><b>{route.target}</b></div>
        <Title lines={copy.heroTitle} sub={copy.heroSub} />
        <p className="hx-lead">A <span className="hx-secure"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10.5V8a5 5 0 0 1 10 0v2.5M5.5 10.5h13v10h-13zM12 14.5v2.5" /></svg>secure migration</span> from {route.source} to {route.target}, done for you. Encrypted end to end, AI-validated and CPA-reviewed.</p>
        <div className="hx-actions">
          <a className="hx-btn hx-btn-primary" href={quoteUrl}>Get a quote<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></a>
          <a className="hx-btn hx-btn-ghost" href={callUrl}><CalendarIcon />Book a strategy call</a>
        </div>
        <dl className="hx-stats">
          <div><span className="hx-stat-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3.5 12.6 11.4 4.7a2 2 0 0 1 1.4-.6h5.1a2 2 0 0 1 2 2v5.1a2 2 0 0 1-.6 1.4l-7.9 7.9a2 2 0 0 1-2.8 0l-5.1-5.1a2 2 0 0 1 0-2.8zM15.5 8.5h.01" /></svg></span><dt>From $399</dt><dd>USD per file</dd></div>
          <div><span className="hx-stat-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z" /></svg></span><dt>1–3 days</dt><dd>Typical turnaround*</dd></div>
          <div><span className="hx-stat-icon hx-stat-green" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2.5 19.5 6v6c0 4.6-3.2 8-7.5 9.5C7.7 20 4.5 16.6 4.5 12V6zM8.5 12l2.5 2.5 4.5-5" /></svg></span><dt>95% accuracy</dt><dd>Money-back guarantee*</dd></div>
        </dl>
        <small className="hx-note">*Business days from {copy.turnaroundFrom} for most files. Accuracy is measured against your trial balance, balance sheet, and P&amp;L.</small>
      </HeroStage>
      <MigrationWalkthrough copy={copy.walkthrough} />
      <Estimate route={route} pricing={c.pricing} title={copy.pricingTitle} />
      <Compare />
      <ProcessStory steps={copy.steps} route={route} screens={copy.screens} intro={copy.processIntro} />
      <section className="wrap section scope-limits" id="scope">
        <div className="scope-head"><span className="eyebrow">Scope limits</span><RevealText text="What Doesn’t Transfer" /><p>Your transactions, attachments, and reports move across. These {['no', 'one', 'two', 'three', 'four', 'five', 'six'][exclusions.length] ?? exclusions.length} items need a follow-up step in {route.target}, so you can plan for them before cutover.</p></div>
        <ol className="exclusion-grid mobile-swipe" role="region" aria-label="Data that does not transfer" tabIndex={0}>{exclusions.map(([title, text, icon], index) => <li key={title} className={'ex-tone-' + (index % 6)}><span className="ex-icon ex-icon-3d"><img src={'/icons3d/' + icon + '.webp'} alt="" width="120" height="120" loading="lazy" decoding="async" /></span><span className="ex-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
        <div className="security-panel" id="security">
          <div className="sec-head"><span className="eyebrow">{copy.securityEyebrow}</span><h3>{copy.securityTitle} stay <em>protected</em></h3></div>
          <div className="sec-shield" aria-hidden="true"><span className="sec-pedestal"><i /></span><img src="/icons3d/security-shield.webp" alt="" width="300" height="300" loading="lazy" decoding="async" /></div>
          <ul>{security.map(([title, text, icon]) => <li key={title}><span className="sec-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={securityIconPaths[icon]} /></svg></span><strong>{title}</strong><span>{text}</span></li>)}</ul>
        </div>
      </section>
      <MigrationGuide route={route} guide={copy.guide} />
      <Testimonials />
      <Guarantee route={route} challenge={copy.challenge} />
      <RouteGuides slugs={copy.guides} />
      <section className="faq section" id="faq" aria-labelledby="faq-title">
        <div className="wrap faq-layout">
          <div className="faq-intro">
            <span className="eyebrow">FAQ</span>
            <RevealText id="faq-title" text="Frequently Asked Questions" />
            <p>What to expect when you move your {route.source} books to {route.target}.</p>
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
      <BackupBand />
      <section className="closing"><div className="wrap section"><RevealText className="closing-title" lines={['Ready to move', 'your books to ' + route.target + '?']} /><div className="actions"><a className="btn light" href="#estimate">Get an estimate</a><a className="btn inverse" href={callUrl}>Book a call ↗</a></div><p className="closing-note">No upload needed to ask about scope or price.</p></div></section>
    </main>
    <Footer />
    <BookSwitchChat chat={copy.chat} />
    <StructuredData route={route} faqs={faqs} pricing={c.pricing} />
    <ScrollReveal />
    <SmoothScroll />
  </>;
}
