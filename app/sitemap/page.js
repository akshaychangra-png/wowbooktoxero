import SitePage, { Hero, Art3D } from '@/components/site/shell';
import { pageMetadata } from '@/lib/seo';
import { posts, categories } from '@/lib/posts';
import { RouteLogos } from '@/components/site/post-card';

// HTML site directory, laid out like the live wowbookswitch.com/sitemap: three cards that fit one screen,
// with the long list of guides scrolling inside its own card. Every page stays a plain link for crawlers.
export const metadata = pageMetadata({
  path: '/sitemap',
  title: 'Site Directory | WOW BookSwitch Pages, Services and Guides',
  description: 'The WOW BookSwitch site directory: every page, migration service, resource, legal page and blog guide for QuickBooks and Xero in one map. Find what you need.',
});

const services = [
  ['QuickBooks Desktop to Xero', '/quickbooks-desktop-to-xero', 'QuickBooks Desktop → Xero'],
  ['QuickBooks Desktop to QuickBooks Online', '/quickbooks-desktop-to-quickbooks-online', 'QuickBooks Desktop → QuickBooks Online'],
  ['Xero to QuickBooks Online', '/xero-to-quickbooks-online', 'Xero → QuickBooks Online'],
  ['QuickBooks Online to Xero', '/quickbooks-online-to-xero', 'QuickBooks Online → Xero'],
];
const company = [
  ['Platform', [['Home', '/'], ['Services', '/services'], ['Solutions', '/solutions'], ['Get a quote', '/get-quote']]],
  ['Company', [['About', '/about'], ['Contact Us', '/contact']]],
  ['Legal', [['Privacy Policy', '/privacy'], ['Terms of Service', '/terms']]],
];
const media = [['Resource Hub', '/resources'], ['Blog', '/resources/blog'], ['News', '/resources/news']];

const Links = ({ items }) => <ul className="sp-map-list">{items.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>;
const Head = ({ icon, title, note }) => <div className="sp-map-head"><Art3D name={icon} /><div><h2>{title}</h2><p>{note}</p></div></div>;

export default function SiteDirectory() {
  return <SitePage crumbs={[['Home', '/'], ['Sitemap', '/sitemap']]}>
    <Hero eyebrow="Site Directory" title="HTML Sitemap" lead="A complete, interconnected map of all navigation paths, conversion solutions, and resources across the BookSwitch platform." actions={false} floats={['switch', 'custom-reports']} compact />
    <section className="sp-section is-ice sp-map-section">
      <div className="hp-wrap is-wide">
        <div className="sp-map sp-fly" data-reveal>
          <section className="sp-map-card" style={{ '--k': 0 }} aria-labelledby="map-services">
            <Head icon="switch" title={<span id="map-services">Services Directory</span>} note="Four conversion paths" />
            <span className="sp-map-tag">Conversions</span>
            <ul className="sp-map-list is-routes">{services.map(([label, href, category]) => <li key={href}><a href={href}><RouteLogos category={category} /><span>{label}</span></a></li>)}</ul>
          </section>
          <section className="sp-map-card" style={{ '--k': 1 }} aria-labelledby="map-company">
            <Head icon="security-shield" title={<span id="map-company">Platform &amp; Company</span>} note="Product, team and policies" />
            {company.map(([group, items]) => <div key={group} className="sp-map-group"><span className="sp-map-tag">{group}</span><Links items={items} /></div>)}
          </section>
          <section className="sp-map-card is-tall" style={{ '--k': 2 }} aria-labelledby="map-resources">
            <Head icon="custom-reports" title={<span id="map-resources">Resources &amp; Insights</span>} note={`${posts.length} migration guides`} />
            <span className="sp-map-tag">Media</span>
            <Links items={media} />
            <span className="sp-map-tag">Knowledge Base</span>
            <div className="sp-map-scroll" data-lenis-prevent tabIndex={0} role="region" aria-label="All migration guides, scrollable">
              {categories.map(([name, id]) => <div key={id} className="sp-map-cat">
                <h3><RouteLogos category={name} />{name}</h3>
                <Links items={posts.filter(post => post.category === name).map(post => [post.title, '/resources/blog/' + post.slug])} />
              </div>)}
            </div>
          </section>
        </div>
      </div>
    </section>
  </SitePage>;
}
