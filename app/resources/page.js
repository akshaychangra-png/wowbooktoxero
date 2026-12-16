import SitePage, { Hero, Section, Panel, Closing, art } from '@/components/site/shell';
import { pageMetadata } from '@/lib/seo';
import { posts } from '@/lib/posts';
import { PostCard } from '@/components/site/post-card';

// Copy is word for word from wowbookswitch.com/resources (Dec 2026).
export const metadata = pageMetadata({
  path: '/resources',
  title: 'Migration Resources and Guides | WOW BookSwitch Hub',
  description: 'Migration resources from WOW BookSwitch: CPA-backed guides, company news, solution comparisons and expert support for QuickBooks and Xero moves. Explore now.',
});

const hub = [
  ['Migration Blog', 'Expert guides, case studies, and step-by-step tutorials on QuickBooks and Xero migrations.', '/resources/blog', 'custom-reports'],
  ['Company News', 'Product updates, feature releases, and WOWzer Technologies announcements.', '/resources/news', 'bank-feeds'],
  ['Support & Contact', 'Get in touch with our migration experts for custom quotes and technical support.', '/contact', 'recommendation'],
  ['Migration Solutions', 'Compare WOW BookSwitch against DIY scripts and manual offshore data entry.', '/solutions', 'switch'],
];

export default function ResourcesPage() {
  return <SitePage crumbs={[['Home', '/'], ['Resources', '/resources']]}>
    <Hero eyebrow="Resource Hub" lines={['Insights, Guides,', '& Support.']} lead="Everything you need to successfully navigate your accounting software migration, backed by our CPA experts." actions={false} floats={['custom-reports', 'bank-feeds', 'recommendation', 'verified']} compact />
    <Section title="Explore Resources" intro="From in-depth migration tutorials to our latest company news, find all the information you need right here.">
      <div className="sp-tiles sp-fly cols-4" data-reveal>{hub.map(([title, text, href, icon], k) => <a key={href} className="sp-tile" href={href} style={{ '--k': k }}>
        <img className="sp-art" src={art(icon)} alt="" width="120" height="120" loading="lazy" /><h3>{title}</h3><p>{text}</p><span className="sp-go">Explore</span>
      </a>)}</div>
    </Section>
    <Section eyebrow="Latest from the blog" title="New migration guides" tone="white">
      <div className="sp-tiles sp-fly cols-3" data-reveal>{posts.slice(0, 3).map((post, k) => <PostCard key={post.slug} post={post} k={k} />)}</div>
      <div className="sp-actions"><a className="hp-btn hp-btn-dark" href="/resources/blog">See all {posts.length} articles</a></div>
    </Section>
    <Panel title="Speak with a migration expert." text="Our team is standing by to answer your questions and help you map out your conversion." label="Contact us" href="/contact" icons={['recommendation', 'secure-upload', 'verified']} />
    <Closing title="Ready when you are." text="Get an instant estimate, or book a 20-minute walkthrough." />
  </SitePage>;
}
