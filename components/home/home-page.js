import QuickBooksMark from './quickbooks-mark';
import { Fragment } from 'react';
import { organization } from '@/lib/seo';
import SiteHeader from '@/components/layout/site-header';
import SmoothScroll from '@/components/layout/smooth-scroll';
import Footer from '@/components/layout/footer';
import DashStage from '@/components/home/dash-stage';
import BuiltScreen from '@/components/home/built-screen';
import ProcessDeck from '@/components/home/process-deck';
import PlanQuote from '@/components/home/plan-quote';
import HomeMotion from '@/components/motion/home-motion';
import * as c from '@/content/home';
import '@/styles/home.css';

// WOW BookSwitch homepage. Content is the live homepage's, word for word (see content.js).
// Motion language follows the client's reference video: blur-to-sharp headlines, tiles that flip and
// float in 3D, a phone that rises, holds while panels slide in, then dives into its own screen, cards that
// fly in tilted and settle, a rounded panel that grows to full bleed, and a fanned deck.

// Splits a headline into words that sharpen from a blur one after another.
function Blur({ as: Tag = 'h2', text, lines, className = '', id, accent }) {
  let i = 0;
  const words = s => s.split(' ').map((w, n, all) => <Fragment key={n}><span data-brand={Tag === 'h1' && (w === 'QuickBooks' || w === 'Xero') ? w : undefined} className={w === accent ? 'bw is-accent' : 'bw'} style={{ '--i': i++ }}>{w}</span>{n < all.length - 1 && ' '}</Fragment>);
  return <Tag id={id} className={'hp-blur ' + className} data-reveal>
    {lines ? lines.map((line, n) => <span key={n} className={'hp-line hp-line-' + n}>{words(line)}</span>) : words(text)}
  </Tag>;
}

const Logo = ({ brand, product }) => brand === 'qb'
  ? <QuickBooksMark edition={product.endsWith("Desktop") ? "D" : "O"} />
  : <img className="hp-xero" src="/xero-brand.svg" alt="" width="62" height="62" />;

// Organization (with ContactPoint), WebSite and FAQPage structured data, matching the live homepage (Dec 2026).
function HomeSchema() {
  const site = 'https://wowbookswitch.com/';
  const data = { '@context': 'https://schema.org', '@graph': [
    { ...organization, '@id': site + '#org' },
    { '@type': 'WebSite', '@id': site + '#website', url: site, name: 'WOW BookSwitch', description: 'AI-validated, CPA-reviewed accounting software migration, QuickBooks conversion, and Xero migration services.', publisher: { '@id': site + '#org' } },
    { '@type': 'FAQPage', '@id': site + '#faq', mainEntity: c.faq.items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
const Arrow = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
const Check = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
// Comparison rows: a tick for WOW, a cross for "No"/"None", a caution mark for anything in between.
const statusPaths = { yes: 'm5 12.5 4.5 4.5L19 7.5', no: 'M7 7l10 10M17 7 7 17', mixed: 'M12 7v6M12 17h.01' };
const Status = ({ value, wow }) => { const s = wow ? 'yes' : /^(no|none)$/i.test(value) ? 'no' : 'mixed'; return <span className={'hp-status is-' + s}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={statusPaths[s]} /></svg></span>; };

export default function HomePage() {
  return <div className="hp">
    <HomeSchema />
    <SiteHeader />
    <main>
      {/* 1. Hero: tiles flip in and float around the headline, then scatter as you scroll away. */}
      <section className="hp-hero" data-track="exit" data-rest="0">
        <div className="hp-dots" aria-hidden="true" />
        <div className="hp-hero-inner">
          <div className="hp-hero-copy">
            <Blur as="h1" text={c.hero.title} accent={c.hero.accent} />
            <p className="hp-rise" data-reveal>{c.hero.lead}</p>
          </div>
          <ul className="hp-paths">
            {c.paths.map(([from, to, href, a, b], i) => <li key={href} className={'hp-path hp-path-' + i} style={{ '--i': i }}>
              <a href={href}>
                <span className="hp-path-logos"><Logo brand={a} product={from} /><Arrow /><Logo brand={b} product={to} /></span>
                <span className="hp-path-from">Migrate from <span className={'hp-name-' + a}>{from}</span></span>
                <strong>To <span className={'hp-name-' + b}>{to}</span></strong>
                <span className="hp-path-go" aria-hidden="true">→</span>
              </a>
            </li>)}
          </ul>
        </div>
        <div className="hp-marquee" aria-label="Guarantees">
          <ul>{[0, 1, 2, 3].map(k => c.trust.map(t => <li key={k + t} aria-hidden={k > 0 || undefined}><Check />{t}</li>))}</ul>
        </div>
      </section>

      {/* 2. Proof: the app window rises and runs the migration with the four stats on its corners, then zooms in to the testimonial. */}
      <section className="hp-proof" data-track="pin" data-phone-track="pin" data-once data-autoplay="(min-width: 1001px) and (min-height: 601px)" data-autoplay-timeline={c.proof.timeline} data-phone-skip="(max-width: 1000px), (max-height: 600px)" data-rest="0.45" aria-labelledby="proof-title">
        <div className="hp-sticky">
          <div className="hp-dots" aria-hidden="true" />
          <DashStage />
          <div className="hp-proof-head">
            <span className="hp-eyebrow">{c.proof.eyebrow}</span>
            <Blur id="proof-title" text={c.proof.title} />
            <p>{c.proof.lead}</p>
          </div>
          {/* Phones: no phone; the head, these four stats as a sideways strip and the testimonial sit in a plain column. */}
          <dl className="hp-stats">
            {c.proof.stats.map(([n, label, text, icon], i) => <div key={label} className={'hp-stat hp-stat-' + i}>
              <dt><img className="hp-stat-icon" src={icon} alt="" width="120" height="120" loading="lazy" decoding="async" /><strong>{n}</strong><span>{label}</span></dt>
              <dd>{text}</dd>
            </div>)}
          </dl>
          {/* 3. Testimonial: lives inside the phone screen. A light sheet carrying it rises in the screen as
              the phone zooms, the quote sharpens once the screen fills the view, then two cards fly in. */}
          <div className="hp-screen" data-screen>
            <figure className="hp-screen-inner">
              {/* Joni's portrait video on the left; the quote and the card with her name and the CTA on the right. */}
              <video className="hp-quote-video hp-fly" controls playsInline preload="none" poster={c.testimonial.poster} src={c.testimonial.video} aria-label={c.testimonial.videoLabel} />
              <div className="hp-quote-main">
              <span className="hp-quote-mark" aria-hidden="true">“</span>
              <blockquote>{c.testimonial.quote}</blockquote>
              <div className="hp-screen-cards hp-fly">
                <figcaption className="hp-quote-card">
                  <span className="hp-avatar" aria-hidden="true"><img src={c.testimonial.photo} alt="" width="160" height="160" loading="lazy" decoding="async" /></span>
                  <span><strong>{c.testimonial.name}</strong><small>{c.testimonial.role}</small></span>
                  <span className="hp-stars" aria-hidden="true">★★★★★</span>
                </figcaption>
                <aside className="hp-quote-cta">
                  <div><h3>{c.testimonial.ctaTitle}</h3>
                  <p>{c.testimonial.ctaText}</p></div>
                  <a className="hp-btn hp-btn-dark" href={c.testimonial.ctaHref}>{c.testimonial.ctaLabel}<Arrow /></a>
                </aside>
              </div>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* 4. Process: a 3D deck of the four stages. */}
      {/* On desktop the section pins and scrolling steps through the four cards; it releases after step 4. */}
      <section className="hp-process" id="process" data-track="pin" data-once aria-labelledby="process-title">
        <div className="hp-wrap hp-process-pin">
          <div className="hp-section-head">
            <Blur id="process-title" text={c.process.title} />
            <p className="hp-rise" data-reveal>{c.process.lead}</p>
          </div>
          <ProcessDeck steps={c.process.steps} />
        </div>
      </section>

      {/* 5. Challenge: a rounded panel grows to full bleed as it scrolls in. */}
      <section className="hp-challenge" data-track="pass" aria-labelledby="challenge-title">
        <div className="hp-challenge-panel">
          <div className="hp-dots" aria-hidden="true" />
          {/* The kind of files we mean: messy QuickBooks and Xero books, with the parts that usually break. */}
          {c.challenge.files.map(([brand, name, meta], i) => <div key={name} className={'hp-file hp-file-' + i} aria-hidden="true">
            {brand === 'qb' ? <QuickBooksMark edition="D" file />
              : brand === 'xero' ? <img className="hp-file-mark" src="/xero-brand.svg" alt="" width="62" height="62" loading="lazy" />
              : <img className="hp-file-mark hp-file-3d" src={`/icons3d/${brand}.webp`} alt="" width="120" height="120" loading="lazy" />}
            <b>{name}</b><small>{meta}</small><i /><i /><i />
          </div>)}
          {c.challenge.icons.map((icon, i) => <img key={icon} className={'hp-float hp-float-' + i} src={`/icons3d/${icon}.webp`} alt="" aria-hidden="true" width="120" height="120" loading="lazy" />)}
          <div className="hp-challenge-copy">
            <Blur id="challenge-title" text={c.challenge.title} />
            <p className="hp-rise" data-reveal>{c.challenge.text}</p>
            <a className="hp-btn hp-btn-light" href={c.challenge.href}>{c.challenge.label}<Arrow /></a>
          </div>
        </div>
      </section>

      {/* 6. Compare: three straight cards rise in from below, one after another; WOW is the navy card. */}
      <section className="hp-compare" data-track="pass" data-rest="1" aria-labelledby="compare-title">
        <div className="hp-wrap">
          <div className="hp-section-head">
            <Blur id="compare-title" text={c.compare.title} />
            <p className="hp-rise" data-reveal>{c.compare.lead}</p>
          </div>
          <div className="hp-fan" data-reveal>
            {c.compare.columns.map(([name, values], i) => <article key={name} className={'hp-fan-card hp-fan-' + i} style={{ '--k': i }}>
              <h3>{i === 2 ? <img src="/logo.svg" alt="" width="92" height="30" loading="lazy" /> : <img className="hp-fan-icon" src={'/icons3d/' + c.compare.icons[i] + '.webp'} alt="" width="120" height="120" loading="lazy" decoding="async" />}{name}</h3>
              <dl>{c.compare.features.map((f, n) => <div key={f}><dt>{f}</dt><dd><Status value={values[n]} wow={i === 2} />{values[n]}</dd></div>)}</dl>
            </article>)}
          </div>
        </div>
      </section>

      {/* 7. Built by accountants: the copy beside a split screen, a manual conversion whose trial balance is off next
          to WOW BookSwitch's, which matches to the penny. */}
      <section className="hp-built hp-built-bare">
        <div className="hp-built-sticky">
          <div className="hp-dots" aria-hidden="true" />
          <span className="hp-built-glow" aria-hidden="true" />
          <div className="hp-wrap hp-built-grid">
            <div className="hp-built-copy">
              <Blur lines={c.builtBy.title} className="hp-stagger" />
              <p className="hp-rise" data-reveal>{c.builtBy.text}</p>
            </div>
            <BuiltScreen />
          </div>
        </div>
      </section>

      {/* 8. Pricing: the plan card rises tilted and settles over a fanned backing. */}
      <section className="hp-pricing" aria-labelledby="pricing-title">
        <div className="hp-wrap hp-pricing-grid">
          <div>
            <span className="hp-eyebrow">{c.pricing.eyebrow}</span>
            <Blur id="pricing-title" lines={c.pricing.title} />
            <p className="hp-rise" data-reveal>{c.pricing.lead}</p>
            <ul className="hp-routes" aria-label="Migration paths">
              {c.pricing.routes.map(([from, to, label, href]) => <li key={href}><a href={href}>
                <span className="hp-route-marks"><Logo brand={from} product={label.split(' to ')[0]} /><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg><Logo brand={to} product={label.split(' to ')[1]} /></span>
                <span>{label}</span>
              </a></li>)}
            </ul>
          </div>
          <div className="hp-plan-stage" data-reveal>
            <span className="hp-plan-ghost hp-plan-ghost-0" aria-hidden="true" />
            <span className="hp-plan-ghost hp-plan-ghost-1" aria-hidden="true" />
            <article className="hp-plan">
              <h3>{c.pricing.plan}</h3>
              <p>{c.pricing.scope}</p>
              <div className="hp-price"><strong>{c.pricing.price}</strong><span>{c.pricing.unit}</span></div>
              <ul>{c.pricing.features.map(f => <li key={f}><Check />{f}</li>)}</ul>
              <PlanQuote />
            </article>
          </div>
        </div>
      </section>

      {/* 9. Deadline: destinations orbit the retiring desktop product; the timeline draws itself. */}
      <section className="hp-deadline" data-track="pass" data-rest="1" aria-labelledby="deadline-title">
        <div className="hp-dots" aria-hidden="true" />
        <div className="hp-wrap hp-deadline-grid">
          <div>
            <span className="hp-eyebrow hp-eyebrow-alert">{c.deadline.eyebrow}</span>
            <Blur id="deadline-title" text={c.deadline.title} />
            <p className="hp-rise" data-reveal>{c.deadline.text}</p>
            <a className="hp-btn hp-btn-light" href={c.deadline.href}>{c.deadline.label}<Arrow /></a>
          </div>
          <div className="hp-orbit-stage" aria-hidden="true">
            <span className="hp-ring hp-ring-0" /><span className="hp-ring hp-ring-1" />
            <span className="hp-orbit-core"><QuickBooksMark edition="D" /><small>Desktop</small></span>
            <span className="hp-orbiter hp-orbiter-0"><span><img className="hp-xero" src="/xero-brand.svg" alt="" width="62" height="62" loading="lazy" /></span></span>
            <span className="hp-orbiter hp-orbiter-1"><span><QuickBooksMark edition="O" /><b>Online</b></span></span>
          </div>
        </div>
        <ol className="hp-wrap hp-timeline">
          {c.deadline.timeline.map(([date, text], i) => <li key={date} style={{ '--k': i }}><time>{date}</time><span>{text}</span></li>)}
        </ol>
      </section>

      {/* 10. FAQ */}
      <section className="hp-faq" aria-labelledby="faq-title">
        <div className="hp-wrap hp-faq-grid">
          <div className="hp-faq-intro">
            <div className="hp-faq-card" data-reveal>
              <span className="hp-eyebrow">{c.faq.eyebrow}</span>
              <Blur id="faq-title" text={c.faq.title} />
              <p>{c.faq.lead}</p>
              <a className="hp-btn hp-btn-primary" href={c.faq.href}>{c.faq.label}<Arrow /></a>
            </div>
          </div>
          <div className="hp-faq-list">
            {c.faq.items.map(([q, a], i) => <details key={q} data-reveal style={{ '--k': i }}>
              <summary><span>{q}</span><i aria-hidden="true" /></summary>
              <p>{a}</p>
            </details>)}
          </div>
        </div>
      </section>

      {/* 11. Backup CTA */}
      <section className="hp-backup" aria-labelledby="backup-title">
        <div className="hp-wrap hp-backup-card" data-reveal>
          <Blur id="backup-title" text={c.backup.title} />
          <p>{c.backup.text}</p>
          <a className="hp-btn hp-btn-light" href={c.backup.href}>{c.backup.label}<Arrow /></a>
        </div>
      </section>
    </main>

    {/* 12. Footer: the same footer as the service pages. */}
    <Footer />
    <noscript><style>{".bw,.hp-rise,.hp-plan,.hp-plan-ghost,.hp-backup-card,.hp-faq-list details{opacity:1!important;filter:none!important;transform:none!important}"}</style></noscript>
    <HomeMotion />
    <SmoothScroll />
  </div>;
}
