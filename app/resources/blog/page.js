import SitePage, { Hero, Closing } from '@/components/site/shell';
import { pageMetadata, SITE } from '@/lib/seo';
import { posts, categories } from '@/lib/posts';
import { PostCard } from '@/components/site/post-card';

// Listing copy is word for word from wowbookswitch.com/resources/blog (Dec 2026).
// Every article is in the page source, grouped by migration route; the chips jump to each group.
export const metadata = pageMetadata({
  path: '/resources/blog',
  title: 'QuickBooks to Xero Migration Blog | WOW BookSwitch Guides',
  description: 'The QuickBooks to Xero migration blog: practical guides on conversions, compliance and cutover checks across QuickBooks and Xero. Read the latest articles.',
});

export default function BlogPage() {
  const [lead, ...recent] = posts;
  return <SitePage crumbs={[['Home', '/'], ['Resources', '/resources'], ['Blog', '/resources/blog']]} schema={[{
    '@type': 'Blog', name: 'WOW BookSwitch Migration Blog', url: SITE + '/resources/blog',
    blogPost: posts.map(post => ({ '@type': 'BlogPosting', headline: post.title, url: SITE + '/resources/blog/' + post.slug, datePublished: post.published })),
  }]}>
    <Hero eyebrow="Articles & Guides" lines={['The QuickBooks to Xero', 'migration knowledge base.']} lead="Practical guides on QuickBooks to Xero migrations, compliance obligations, and what actually works when switching your accounting platform." actions={false} floats={['custom-reports', 'reconciled-status', 'attachments', 'switch']} compact />
    <section className="sp-section is-ice">
      <div className="hp-wrap is-wide" id="all">
        <nav className="sp-chips hp-rise" data-reveal aria-label="Blog categories">
          <a href="#all" aria-current="true">All <b>{posts.length}</b></a>
          {categories.map(([name, id]) => <a key={id} href={'#' + id}>{name} <b>{posts.filter(post => post.category === name).length}</b></a>)}
        </nav>
        <div className="sp-feature sp-fly" data-reveal>
          <PostCard post={lead} k={0} tag="Latest" />
          <div className="sp-stack">{recent.slice(0, 2).map((post, k) => <PostCard key={post.slug} post={post} k={k + 1} />)}</div>
        </div>
        {categories.map(([name, id]) => <section key={id} id={id} className="sp-cat" aria-labelledby={id + '-title'}>
          <div className="sp-cat-head"><h2 id={id + '-title'}>{name}</h2></div>
          <div className="sp-tiles sp-fly cols-3" data-reveal>{posts.filter(post => post.category === name).map((post, k) => <PostCard key={post.slug} post={post} k={k} />)}</div>
        </section>)}
      </div>
    </section>
    <Closing title="Ready to migrate?" text="Flawless accounting data migrations between QuickBooks and Xero. AI-validated, CPA-reviewed, and delivered in 3 business days." />
  </SitePage>;
}
