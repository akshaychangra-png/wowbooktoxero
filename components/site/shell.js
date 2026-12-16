import { Fragment } from 'react';
import SiteHeader from '@/components/layout/site-header';
import Footer from '@/components/layout/footer';
import SmoothScroll from '@/components/layout/smooth-scroll';
import HomeMotion from '@/components/motion/home-motion';
import { callUrl, quoteUrl } from '@/lib/site';
import { JsonLd, breadcrumbSchema, organization } from '@/lib/seo';
import '@/styles/home.css';
import '@/styles/site.css';

// Page frame for the site pages, built on the homepage's design system (.hp tokens, home.css) and its
// motion driver: blur-to-sharp headlines, rising copy, cards that fly in tilted, navy stages with halftone
// dots, a panel that grows to full bleed, and parallax 3D icons. Reduced motion shows everything at rest.
export default function SitePage({ crumbs, schema = [], children }) {
  return <div className="hp sp">
    <SiteHeader />
    <main>
      <nav className="sp-crumbs" aria-label="Breadcrumb"><ol className="hp-wrap">{crumbs.map(([name, path], index) => <li key={path}>{index === crumbs.length - 1 ? <span aria-current="page">{name}</span> : <a href={path}>{name}</a>}</li>)}</ol></nav>
      {children}
    </main>
    <Footer />
    <JsonLd graph={[organization, breadcrumbSchema(crumbs), ...schema]} />
    <noscript><style>{'.bw,.hp-rise,.sp-fly>*,.sp-in,.hp-backup-card,.hp-faq-list details{opacity:1!important;filter:none!important;transform:none!important}'}</style></noscript>
    <HomeMotion />
    <SmoothScroll />
  </div>;
}

// Headline whose words sharpen from a blur one after another (same markup as the homepage).
export function Blur({ as: Tag = 'h2', text, lines, className = '', id }) {
  let i = 0;
  const words = s => s.split(' ').map((w, n, all) => <Fragment key={n}><span className="bw" style={{ '--i': i++ }}>{w}</span>{n < all.length - 1 && ' '}</Fragment>);
  return <Tag id={id} className={'hp-blur ' + className} data-reveal aria-label={lines ? lines.join(' ') : text}>
    <span aria-hidden="true">{lines ? lines.map((line, n) => <span key={n} className={'hp-line hp-line-' + n}>{words(line)}</span>) : words(text)}</span>
  </Tag>;
}

export const Arrow = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
export const Check = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
const external = href => href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};

// The 3D icon set used on the service pages and homepage.
export const art = name => (['concern', 'recommendation', 'switch', 'verified'].includes(name) ? '/story-icons/' : '/icons3d/') + name + '.webp';
export const Art3D = ({ name, className = '' }) => <img className={'sp-art ' + className} src={art(name)} alt="" width="120" height="120" loading="lazy" decoding="async" />;

// Navy hero: halftone dots, floating 3D icons that drift apart as you scroll away, a blur-in title.
export function Hero({ eyebrow, title, lines, lead, children, actions = true, floats = ['security-shield', 'secure-upload', 'reconciled-status', 'switch'], trust, compact, as = 'h1' }) {
  return <section className={'sp-hero' + (compact ? ' is-compact' : '')} data-track="exit" data-rest="0">
    <div className="hp-dots" aria-hidden="true" />
    {floats.map((name, i) => <img key={name} className={'sp-hero-float sp-hero-float-' + i} src={art(name)} alt="" aria-hidden="true" width="120" height="120" />)}
    <div className="sp-hero-copy">
      {eyebrow && <span className="hp-eyebrow sp-eyebrow-light">{eyebrow}</span>}
      <Blur as={as} text={title} lines={lines} />
      {lead && <p className="hp-rise" data-reveal>{lead}</p>}
      {children}
      {actions && <div className="sp-actions hp-rise" data-reveal>
        <a className="hp-btn hp-btn-primary" href={quoteUrl}>Get quote<Arrow /></a>
        <a className="hp-btn sp-btn-glass" href={callUrl} {...external(callUrl)}>Book a demo</a>
      </div>}
    </div>
    {trust && <div className="hp-marquee" aria-label="Guarantees"><ul>{[0, 1, 2, 3].map(k => trust.map(t => <li key={k + t} aria-hidden={k > 0 || undefined}><Check />{t}</li>))}</ul></div>}
  </section>;
}

// A section with the homepage's centred head. tone: ice (default), white, or dark (navy stage).
export function Section({ eyebrow, title, lines, intro, children, tone = 'ice', id, wide, as }) {
  return <section className={'sp-section is-' + tone} id={id}>
    {tone === 'dark' && <div className="hp-dots" aria-hidden="true" />}
    <div className={'hp-wrap' + (wide ? ' is-wide' : '')}>
      {(eyebrow || title) && <div className="hp-section-head">
        {eyebrow && <span className={'hp-eyebrow' + (tone === 'dark' ? ' sp-eyebrow-light' : '')}>{eyebrow}</span>}
        {title && <Blur as={as} text={title} lines={lines} />}
        {intro && <p className="hp-rise" data-reveal>{intro}</p>}
      </div>}
      {children}
    </div>
  </section>;
}

// Cards that fly in tilted and settle, one after another. items: [title, text, art, extra?]
export function Tiles({ items, cols = 3, glass, numbered }) {
  return <div className={'sp-tiles sp-fly cols-' + cols + (glass ? ' is-glass' : '')} data-reveal>
    {items.map(([title, text, icon, extra], k) => <article key={title} className="sp-tile" style={{ '--k': k }}>
      {numbered ? <span className="sp-num" aria-hidden="true">{String(k + 1).padStart(2, '0')}</span> : icon && <Art3D name={icon} />}
      <h3>{title}</h3>
      {typeof text === 'string' ? <p>{text}</p> : text}
      {extra}
    </article>)}
  </div>;
}

// A rounded navy panel that grows to full bleed as it scrolls in, with 3D icons drifting at different speeds.
export function Panel({ title, text, label, href, icons = ['custom-reports', 'reconciled-status', 'attachments'] }) {
  return <section className="hp-challenge" data-track="pass">
    <div className="hp-challenge-panel">
      <div className="hp-dots" aria-hidden="true" />
      {icons.map((icon, i) => <img key={icon} className={'hp-float hp-float-' + i} src={art(icon)} alt="" aria-hidden="true" width="120" height="120" loading="lazy" />)}
      <div className="hp-challenge-copy">
        <Blur text={title} />
        <p className="hp-rise" data-reveal>{text}</p>
        <a className="hp-btn hp-btn-light" href={href} {...external(href)}>{label}<Arrow /></a>
      </div>
    </div>
  </section>;
}

// FAQ: sticky stacked intro card and questions that rise in, as on the homepage. All answers stay in the page source.
export function Faq({ eyebrow = 'FAQ', title = 'Frequently Asked Questions', lead, items, label = 'Book a demo', href = callUrl }) {
  return <section className="hp-faq" aria-labelledby="faq-title">
    <div className="hp-wrap hp-faq-grid">
      <div className="hp-faq-intro">
        <div className="hp-faq-card" data-reveal>
          <span className="hp-eyebrow">{eyebrow}</span>
          <Blur id="faq-title" text={title} />
          {lead && <p>{lead}</p>}
          <a className="hp-btn hp-btn-primary" href={href} {...external(href)}>{label}<Arrow /></a>
        </div>
      </div>
      <div className="hp-faq-list">{items.map(([q, a], i) => <details key={q} data-reveal style={{ '--k': i }} open={i === 0 || undefined}>
        <summary><span>{q}</span><i aria-hidden="true" /></summary><p>{a}</p>
      </details>)}</div>
    </div>
  </section>;
}

// Closing call to action: the homepage's navy card that rises into place.
export function Closing({ title, text, secondary = ['Book a demo', callUrl], primary = ['Get quote', quoteUrl] }) {
  return <section className="hp-backup sp-closing" aria-label={title}>
    <div className="hp-wrap hp-backup-card" data-reveal>
      <div className="hp-dots" aria-hidden="true" />
      <Blur text={title} />
      {text && <p>{text}</p>}
      <div className="sp-actions">
        <a className="hp-btn hp-btn-light" href={primary[1]} {...external(primary[1])}>{primary[0]}<Arrow /></a>
        <a className="hp-btn sp-btn-glass" href={secondary[1]} {...external(secondary[1])}>{secondary[0]}</a>
      </div>
    </div>
  </section>;
}
