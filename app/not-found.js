import SitePage, { Hero } from '@/components/site/shell';
import { sections } from '@/lib/pages';

// Custom 404 with the site navigation and a search box (the checklist's error-page item).
export const metadata = { title: 'Page not found | WOW BookSwitch', robots: { index: false, follow: false } };

export default function NotFound() {
  return <SitePage crumbs={[['Home', '/'], ['Page not found', '/404']]}>
    <Hero eyebrow="Error 404" title="We couldn’t find that page." lead="The link may be old or mistyped. Search the guides, or pick a page below." actions={false} floats={['concern', 'switch']} compact>
      <form className="sp-search hp-rise" data-reveal action="https://www.google.com/search" method="get" role="search">
        <input type="hidden" name="as_sitesearch" value="wowbookswitch.com" />
        <input name="q" type="search" aria-label="Search WOW BookSwitch" placeholder="Search migration guides" />
        <button className="hp-btn hp-btn-primary" type="submit">Search</button>
      </form>
    </Hero>
    <section className="sp-section is-ice"><div className="hp-wrap sp-dir sp-fly" data-reveal>{sections.map(([title, links], k) => <section key={title} style={{ '--k': k }}><h2>{title}</h2><ul>{links.map(([label, path]) => <li key={path}><a href={path}>{label}</a></li>)}</ul></section>)}</div></section>
  </SitePage>;
}
