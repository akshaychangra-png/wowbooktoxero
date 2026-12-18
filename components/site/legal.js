import SitePage, { Hero } from '@/components/site/shell';

// Legal documents: text is copied verbatim from the live page (see the matching *-text.json).
function Block([kind, value]) {
  if (kind === 'h3') return <h3 key={value}>{value}</h3>;
  if (kind === 'ul') return <ul key={value[0]}>{value.map(item => <li key={item}>{item}</li>)}</ul>;
  if (kind === 'address') return <address key="address">WOWzer Technologies Inc.<br />45 – 15898 27 Avenue,<br />Surrey, BC  V3Z 0T2<br />Canada<br />Email: <a href="mailto:support@wowzer.tech">support@wowzer.tech</a><br />Phone: <a href="tel:+18662522604">1-866-252-2604</a></address>;
  if (kind === 'caps') return <p key="caps" className="sp-caps">{value}</p>;
  return <p key={value}>{value}</p>;
}

export default function LegalPage({ title, path, sections, related }) {
  return <SitePage crumbs={[['Home', '/'], [title, path]]}>
    <Hero eyebrow="Legal" title={title} actions={false} floats={['security-shield', 'encryption-lock']} compact>
      <p className="sp-meta hp-rise" data-reveal>WOW BookSwitch - A service of WOWzer Technologies Inc. · Effective Date: January 2026</p>
    </Hero>
    <section className="sp-section is-ice">
      <div className="hp-wrap sp-doc">
        <nav className="sp-toc" aria-label="Contents">
          <p>Contents</p>
          <ol>{sections.map(section => <li key={section.id}><a href={'#' + section.id}>{section.title}</a></li>)}</ol>
          <div className="sp-related"><p>Related</p><ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>{related.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></div>
        </nav>
        <div className="sp-prose">{sections.map(section => <section key={section.id} id={section.id} className="sp-in" data-reveal aria-labelledby={section.id + '-title'}>
          <span className="sp-label">{section.num} — {section.label}</span>
          <h2 id={section.id + '-title'}>{section.title}</h2>
          {section.blocks.map(Block)}
        </section>)}</div>
      </div>
    </section>
  </SitePage>;
}
